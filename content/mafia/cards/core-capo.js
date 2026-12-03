// The Capo deck (DESIGN.md 8.2). Running your own crew and sending your own envelope
// up. These are the problems of a man with men under him: who eats, who gets made,
// who is stealing, and what the Deacon hears about it.
Game.pack("mafia").cards([

  {
    id: "capo_who_eats",
    title: "Who Eats",
    tags: ["crew", "money"],
    when: { rank: "capo" },
    speaker: "earner",
    slots: { earner: { person: "wiseguy" } },
    background: "bg.bakery",
    text: "{earner} brought in more than anyone this quarter and wants a bigger end. Give it to him and three other men will want theirs raised. Don't, and he'll find a captain who will.",
    left: {
      label: "Refuse. Same cut for all.",
      meters: { cash: "+m", loyalty: "-s" },
      result: "Everybody eats the same. {earner.first} eats the same, and then eats lunch with a captain from Ferry Street, twice."
    },
    right: {
      label: "Raise his end.",
      meters: { cash: "-s", respect: "+s" },
      result: "{earner.first} gets his raise. By Friday three men are standing at your table with their hats in their hands and numbers in their heads."
    }
  },
  {
    id: "capo_the_proposal",
    title: "A Name Forward",
    tags: ["rituals", "crew"],
    when: { rank: "capo" },
    cooldown: 16,
    speaker: "kid",
    slots: { kid: { person: "kid" } },
    background: "bg.bar",
    text: "The books are open, and you get one name. {kid} has earned it and will be loyal to you for life. A cousin of the Table's hasn't earned anything, and would be loyal to the Table.",
    left: {
      label: "Put up the cousin.",
      meters: { loyalty: "+m", respect: "-m" },
      result: "The cousin is made. He thanks the Table. {kid.first} thanks you anyway, which is somehow worse, and starts saving his money."
    },
    right: {
      label: "Put up {kid.first}.",
      meters: { loyalty: "-m", respect: "+s" },
      result: "{kid.first} is made in a basement and cries a little in the car. The Table's cousin waits another year, and the Table counts it."
    }
  },
  {
    id: "capo_the_skimmer",
    title: "Light Again",
    tags: ["collections", "crew"],
    when: { rank: "capo" },
    speaker: "skimmer",
    slots: { skimmer: { person: "wiseguy" } },
    background: "bg.office",
    text: "{skimmer}'s envelopes have been light for six weeks, a little at a time. He has a sick kid, and a new boat. A quiet word costs you the difference. An example [[brings heat|draws heat|brings the police]].",
    left: {
      label: "Have a quiet word.",
      meters: { cash: "-s", respect: "-s" },
      result: "You have a quiet word. The envelopes are right for a month. The boat gets a new motor. You decide not to know about the motor."
    },
    right: {
      label: "Make him an example.",
      meters: { respect: "+m", heat: "+s" },
      add: { style_violent: 1 },
      result: "You make him an example in the parking lot of the Anchor Room. The crew's envelopes are perfect for a year. So is their silence."
    }
  },
  {
    id: "capo_two_soldiers",
    title: "Two Soldiers",
    tags: ["disputes", "crew"],
    when: { rank: { min: "capo", max: "underboss" } },
    speaker: "narrator",
    slots: { one: { person: "wiseguy" }, two: { person: "wiseguy" } },
    background: "bg.booth",
    text: "{one} and {two} both claim the Kiln Street card game, with stories and witnesses. Giving it to the better earner costs the other. Splitting it costs you face.",
    left: {
      label: "Give it to the better earner.",
      meters: { cash: "+m", loyalty: "-m" },
      result: "{one.first} gets the game, because he earns. {two.first} gets a lesson about earning. You get a soldier who now hates you specifically."
    },
    right: {
      label: "Split the game.",
      meters: { respect: "-m", loyalty: "+s" },
      result: "Mondays to {one.first}, Thursdays to {two.first}. Neither is happy. Both are alive. That's most of what a captain is for."
    }
  },
  {
    id: "capo_the_envelope_up",
    title: "Up the Hill",
    tags: ["money", "orders"],
    when: { rank: "capo" },
    speaker: "deacon",
    background: "bg.linen",
    text: "Your crew had a bad week: [[a raid, a sick bookie, rain|rain, a raid, the flu]]. The envelope goes up to {deacon} on Friday anyway, and he never asks about anyone's week. Sending it light costs trust. Making it whole costs you.",
    left: {
      label: "Send it light.",
      meters: { cash: "+s", loyalty: "-m" },
      set: ["did_light_envelope"],
      result: "You send it light with a note about the rain. {deacon|cap} reads the note twice, folds it, and puts it in his breast pocket."
    },
    right: {
      label: "Make it whole.",
      meters: { cash: "-s", loyalty: "+m" },
      result: "You make it up from your own pocket. {deacon|cap} weighs it in his palm, nods, and asks after your mother."
    }
  },
  {
    id: "capo_the_construction_site",
    title: "Concrete",
    tags: ["money", "vice"],
    when: { rank: { min: "capo", max: "underboss" } },
    speaker: "contractor",
    slots: { contractor: { person: "civilian" } },
    background: "bg.yard",
    text: "{contractor} is pouring the courthouse annex and needs his concrete delivered, his trucks unburned, and his inspectors reasonable. Arranging it [[pays well|pays nicely|pays handsomely]], and [[brings heat|draws heat|brings the police]]. Passing [[costs face|costs you face|costs some face]].",
    left: {
      label: "Arrange all three.",
      meters: { cash: "+l", heat: "+s" },
      add: { style_greedy: 1 },
      result: "The courthouse annex goes up on time. It's very solid, with an extra half inch of everything, billed at two inches."
    },
    right: {
      label: "Refuse the courthouse job.",
      meters: { respect: "-m" },
      result: "You pass. Somebody from out past the airport doesn't. The annex is two years late and every judge in it knows his name."
    }
  },
  {
    id: "capo_crew_wedding",
    title: "The Envelope at the Wedding",
    tags: ["rituals", "crew"],
    when: { rank: { min: "capo" } },
    cooldown: 14,
    speaker: "groom",
    slots: { groom: { person: "wiseguy" } },
    background: "bg.church",
    text: "{groom}, one of yours, is getting married, and his mother reads every envelope aloud to the crew. A proper amount sounds cold in her voice. A fat one costs you, and says what you think of him.",
    left: {
      label: "Give only what's proper.",
      meters: { respect: "-m" },
      result: "His mother reads it out in a neutral voice. It's a correct amount. The crew discusses the word correct for a month."
    },
    right: {
      label: "Give a fat envelope.",
      meters: { cash: "-s", loyalty: "+m" },
      result: "His mother reads it out and has to sit down. {groom.first} names his first son after you, which you didn't ask for, and don't mind."
    }
  },
  {
    id: "capo_the_bail",
    title: "Bail",
    tags: ["law", "crew"],
    when: { rank: { min: "capo", max: "underboss" } },
    speaker: "narrator",
    slots: { soldier: { person: "wiseguy" } },
    background: "bg.precinct",
    text: "{soldier} got picked up for a bar fight and a gun in the glove box. Bail is fifty thousand, out of your pocket. Leaving him a week teaches him, and teaches the crew what you'll do for them.",
    left: {
      label: "Let him sit a week.",
      meters: { cash: "+s", loyalty: "-m", heat: "-s" },
      result: "He sits a week to learn something. He learns something. The crew learns something too, about what you'll do for them."
    },
    right: {
      label: "Post his bail.",
      meters: { cash: "-s", loyalty: "+m" },
      result: "You post it in cash. {soldier.first} walks out and hugs you on the courthouse steps, in front of a photographer, which isn't ideal."
    }
  },
  {
    id: "capo_the_young_wolf",
    title: "The Young Wolf",
    tags: ["crew", "rivals"],
    when: { rank: "capo", turn: { min: 20 } },
    speaker: "wolf",
    slots: { wolf: { person: "kid" } },
    background: "bg.street",
    text: "{wolf}, nineteen, has been doing scores nobody ordered, and brings you the money every time. Reining him in [[costs the money|costs the cash|loses the money]]. Aiming him at your rivals [[brings heat|draws heat|brings the police]].",
    left: {
      label: "Rein him in.",
      meters: { cash: "-s", heat: "-s" },
      result: "You rein him in. {wolf.first} sulks for a month and then becomes the most careful earner you have. You suspect it's an act."
    },
    right: {
      label: "Aim him at your rivals.",
      meters: { cash: "+m", heat: "+s" },
      result: "You point him at a rival's warehouse. He comes back with a truck and a black eye and a grin you haven't seen since your own."
    }
  },
  {
    id: "capo_the_rat_rumor",
    title: "Somebody Is Talking",
    tags: ["law", "crew"],
    when: { rank: { min: "capo", max: "underboss" }, meters: { heat: { min: 45 } } },
    cooldown: 16,
    speaker: "narrator",
    slots: { suspect: { person: "wiseguy" } },
    background: "bg.night",
    text: "The feds knew about a Tuesday meeting only six men knew of. Five are looking at the sixth, {suspect}, who's sweating, but it's August. Waiting for proof leaves a leak open. Acting now may kill the wrong man.",
    left: {
      label: "Wait for proof.",
      meters: { heat: "+s", loyalty: "-s" },
      result: "You wait for proof. The proof arrives three months later, at the arraignment of a different man, who was the one all along."
    },
    right: {
      label: "Get rid of him now.",
      meters: { heat: "-m", respect: "+s", loyalty: "-m" },
      add: { style_violent: 1 },
      result: "{suspect.first} goes on a fishing trip. The leaks stop. Then, a year later, they start again, which is a thing you think about at night."
    }
  },
  {
    id: "capo_the_widow",
    title: "His Widow",
    tags: ["favors", "crew"],
    when: { rank: { min: "capo" } },
    cooldown: 18,
    speaker: "widow",
    slots: { widow: { person: "civilian" } },
    background: "bg.home",
    text: "{widow} was married to one of your soldiers until last spring, and the crew promised to look after {widow.him}. Paying the mortgage costs you every month. A ham and nothing more leaves {widow.him} angry, with a good memory.",
    left: {
      label: "Send a ham. Nothing more.",
      meters: { heat: "+s", loyalty: "-s" },
      result: "You send a nice ham. {widow.first} sends the ham back with a note. Two weeks later a man in a gray suit visits {widow.him} for coffee."
    },
    right: {
      label: "Pay the mortgage.",
      meters: { cash: "-s", loyalty: "+m" },
      add: { style_generous: 1 },
      result: "You pay it every month. {widow.he|cap} never thanks you, and {widow.he} never talks to anybody from the government, which is the same thing."
    }
  },
  {
    id: "capo_the_union_hall",
    title: "The Union Hall",
    tags: ["money", "rivals"],
    when: { rank: { min: "capo", max: "underboss" } },
    speaker: "dunleavy",
    background: "bg.docks",
    text: "{dunleavy} wants your crew off the dock at [[pier six|pier four|the Halyard Street pier]], where your men have taken a little off every [[crate|pallet|shipment]] for ten years. Leaving costs that income. Staying brings the port inspectors.",
    left: {
      label: "Pull your men off.",
      meters: { cash: "-s", respect: "-s" },
      cast: { dunleavy: { bond: 1 } },
      result: "You pull them off. {dunleavy} sends a note thanking you for your courtesy. Courtesy, it turns out, is worth about four thousand a month."
    },
    right: {
      label: "Keep them there.",
      meters: { cash: "+m", heat: "+s" },
      cast: { dunleavy: { bond: -1 } },
      result: "Your men stay. The next shipment to that pier is very carefully inspected by the port authority. So is the next one. And the next."
    }
  },
  {
    id: "capo_the_sitdown",
    title: "A Sit-Down",
    tags: ["rivals", "disputes"],
    when: { rank: { min: "capo" } },
    cooldown: 12,
    speaker: "rival",
    slots: { rival: { person: "wiseguy" }, crew: { pool: "rival.crew" } },
    background: "bg.booth",
    text: "{rival} says one of your soldiers beat his nephew over a parking space, and wants twenty thousand and an apology. Backing your soldier [[brings heat|draws heat|brings the police]]. Paying [[costs money and face|costs cash and face|costs money and pride]].",
    left: {
      label: "Back your soldier.",
      meters: { respect: "+m", heat: "+s" },
      result: "You back your man. {rival.first} says that's a shame. A week later somebody slashes four tires on Kiln Street. They're your tires."
    },
    right: {
      label: "Pay and apologize.",
      meters: { cash: "-s", respect: "-m" },
      result: "You pay and apologize. {rival.first} is gracious. Your soldier isn't, and parks wherever he likes for the rest of his life."
    }
  },
  {
    id: "capo_the_retirement_party",
    title: "Thirty Years",
    tags: ["rituals", "crew"],
    when: { rank: { min: "capo" } },
    cooldown: 20,
    speaker: "oldtimer",
    slots: { oldtimer: { person: "wiseguy" } },
    background: "bg.bar",
    text: "{oldtimer} has been in your crew thirty years and asks, very politely, to retire to his daughter's in Arizona. Nobody retires. Refusing a happy man [[draws heat|brings heat|draws the heat]]. Letting him go [[costs face|costs you face|costs some face]], and loyalty.",
    left: {
      label: "Refuse. Nobody retires.",
      meters: { loyalty: "+s", heat: "+s" },
      result: "He nods. He doesn't go to Arizona. Two years later his daughter visits a federal building in Phoenix, very politely."
    },
    right: {
      label: "Let him go.",
      meters: { loyalty: "-s", respect: "-s" },
      add: { style_generous: 1 },
      result: "You throw him a party at the Anchor Room. He goes to Arizona and sends you a cactus. Every captain in the city hears you let a man walk."
    }
  },
  {
    id: "capo_the_crew_car",
    title: "Your Own Driver",
    tags: ["crew", "home"],
    when: { rank: { min: "capo" } },
    maxPerRun: 1,
    speaker: "driver",
    slots: { driver: { person: "kid" } },
    background: "bg.street",
    text: "Every captain has a driver. {driver}, nephew of a man who did you a favor in 1971, is free, and talks constantly. Driving yourself looks small. Hiring him means years of talk.",
    left: {
      label: "Drive yourself.",
      meters: { respect: "-m", heat: "-s" },
      result: "You drive yourself. The other captains find this eccentric. The FBI finds it inconvenient, which is the point."
    },
    right: {
      label: "Hire {driver.first}.",
      meters: { loyalty: "+m", heat: "+s" },
      result: "{driver.first} drives very well and talks about his girlfriend's mother without stopping. He hears everything. He repeats almost none of it."
    }
  },
  {
    id: "capo_the_chicken_restaurant",
    title: "The Chicken Place",
    tags: ["money", "vice"],
    when: { rank: { min: "capo" } },
    cooldown: 16,
    speaker: "owner",
    slots: { owner: { person: "civilian" }, shop: { pool: "business", tags: ["protected"] } },
    background: "bg.street",
    text: "Your crew has protected {shop} for twenty years, and {owner} wants to sell to a chain and retire. Blessing the sale costs the envelope. Taking a piece [[draws heat|brings heat|draws the heat]].",
    left: {
      label: "Bless the sale.",
      meters: { cash: "-s", loyalty: "+s" },
      result: "{owner.first} sells and moves to Florida. The chain puts up a sign that lights up at night. You lose a Friday envelope and gain a lamp."
    },
    right: {
      label: "Take a piece of the sale.",
      meters: { cash: "+m", heat: "+s" },
      add: { style_greedy: 1 },
      result: "You take a piece. The chain's lawyers find the piece. Then they find a phone number for the U.S. Attorney, which they already had."
    }
  }
]);
