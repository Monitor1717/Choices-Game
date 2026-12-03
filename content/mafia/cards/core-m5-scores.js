// Milestone 5 shared core cards: scores. Hijackings, burglaries, anything with a
// truck. Restraint on the left, force on the right, as in core-street.js.
Game.pack("mafia").cards([

  // ---- Street ranks ----
  {
    id: "score_the_tip",
    title: "The Tip",
    tags: ["scores", "crew"],
    when: { rank: { max: "soldier" } },
    speaker: "tipster",
    slots: { tipster: { person: "townsman" }, swag: { pool: "swag" } },
    background: "bg.bar",
    text: "{tipster} says {swag} goes out Thursday with one driver, for ten percent. He owes money to people who aren't you. Taking the truck risks a setup. Checking him first costs time.",
    left: {
      label: "Take the truck.",
      meters: { cash: "+m", heat: "+m" },
      result: "You take the truck. It's exactly what he said. {tipster.first} gets his ten percent and spends it on the people who aren't you."
    },
    right: {
      label: "Check him out first.",
      meters: { cash: "-s", loyalty: "-s" },
      result: "You check him out. He owes a crew across the river, who wanted you on that truck when the police were. You thank him, in your way."
    }
  },
  {
    id: "score_the_jewelry_store",
    title: "Saturday Night",
    tags: ["scores", "law"],
    when: { rank: { max: "soldier" } },
    speaker: "narrator",
    slots: { business: { pool: "business" } },
    background: "bg.street",
    text: "The crew wants to go through the wall of {business} into the jeweler's next door. The jeweler pays the family. Going through costs you upstairs. Calling it off costs the score.",
    left: {
      label: "Call it off.",
      meters: { loyalty: "+s", cash: "-s" },
      result: "You tell them who the jeweler pays. The job is called off. The crew is disappointed, and then very grateful, and then disappointed again."
    },
    right: {
      label: "Go through the wall.",
      meters: { cash: "+m", loyalty: "-m" },
      result: "You go through the wall and clean out the cases. On Monday the jeweler calls the family. On Tuesday the family calls you."
    }
  },
  {
    id: "score_the_furs",
    title: "Cold Storage",
    tags: ["scores", "money"],
    when: { rank: { max: "soldier" }, season: "summer" },
    speaker: "narrator",
    background: "bg.yard",
    text: "Summer furs sit in cold storage on Quarry Road, and the night watchman is [[seventy-one|seventy-three|sixty-nine]] and sleeps at [[midnight|eleven|half past twelve]]. A few coats go unnoticed for months. The whole vault makes the papers.",
    left: {
      label: "Take a few.",
      meters: { cash: "+s", heat: "+s" },
      result: "You take six coats from the back of the vault, where nobody looks until November. In November, six ladies are very upset."
    },
    right: {
      label: "Take the vault.",
      meters: { cash: "+l", heat: "+l" },
      result: "You take everything. It's in the newspaper for a week. Every fence in the city knows whose furs they are, and wants a discount."
    }
  },
  {
    id: "score_the_wrong_truck",
    title: "Wrong Truck",
    tags: ["scores", "rivals"],
    when: { rank: { max: "soldier" } },
    speaker: "narrator",
    slots: { rival: { pool: "rival.crew" } },
    background: "bg.yard",
    text: "The truck you hijacked last night was supposed to be [[televisions|stereos|microwaves|VCRs]]. It is, and also a man tied up in back who works for {rival} and would like to go home. Keeping him [[draws heat|brings heat|draws the heat]]. Driving him home [[costs face|costs you face|costs some face]].",
    left: {
      label: "Keep him a while.",
      meters: { cash: "+m", heat: "+m" },
      result: "You keep him for three days and sell {rival} his location for more than the load was worth. Nobody likes that you did it."
    },
    right: {
      label: "Drive him home.",
      meters: { cash: "-s", respect: "-s" },
      result: "You untie him and drive him home and keep the load. He thanks you. {rival|cap} sends a bill for the load."
    }
  },
  {
    id: "score_the_church_raffle",
    title: "The Raffle Car",
    tags: ["scores", "rituals"],
    when: { rank: { max: "soldier" } },
    speaker: "narrator",
    background: "bg.church",
    text: "The parish is raffling a [[Buick|Cadillac|convertible]] for the roof fund, parked [[on the church steps|by the church steps|in front of the church]]. [[A soldier on the crew|One of the crew]] has a buyer. Stealing it costs you with [[every grandmother|the grandmothers|the parish]]. Talking him out of it [[costs him|costs him money|costs his sale]].",
    left: {
      label: "Buy a raffle ticket.",
      meters: { cash: "-s", loyalty: "-s" },
      result: "You buy twenty tickets and talk the soldier out of it. You don't win. The roof gets fixed. The soldier tells everyone you went soft."
    },
    right: {
      label: "Drive it away.",
      meters: { cash: "+m", respect: "-m" },
      result: "You drive it away at three in the morning. The priest reads about it from the pulpit. Every grandmother in the parish looks at your mother."
    }
  },
  {
    id: "score_the_safecracker",
    title: "The Safecracker",
    tags: ["scores", "crew"],
    when: { rank: { max: "soldier" } },
    speaker: "cracker",
    slots: { cracker: { person: "townsman" } },
    background: "bg.yard",
    text: "{cracker}, the city's best safecracker, is sober and wants in on a job. His wife asked you to say no. Bringing him in pays and may end his sobriety. Turning him down costs a score.",
    left: {
      label: "Turn him down.",
      meters: { cash: "-s", respect: "-s" },
      result: "You say no. He goes home and stays sober for a while longer. His wife sends you a card at Christmas with no return address."
    },
    right: {
      label: "Bring him in.",
      meters: { cash: "+m", heat: "+s" },
      result: "You bring him in. He opens the safe in four minutes and buys the whole crew a round with his cut. He isn't sober again."
    }
  },
  {
    id: "score_the_airport_freight",
    title: "Terminal C",
    tags: ["scores", "money"],
    when: { rank: { max: "soldier" } },
    speaker: "narrator",
    slots: { swag: { pool: "swag" } },
    background: "bg.yard",
    text: "A friend left a Terminal C door unlocked until five, with {swag} behind it. Taking it all makes airport history and real heat. Taking one pallet is safe and disappoints him.",
    left: {
      label: "Take the plane's worth.",
      meters: { cash: "+l", heat: "+l" },
      result: "You bring three trucks and take everything. It's the biggest theft in the airport's history. Your friend in freight is fired, and talks."
    },
    right: {
      label: "Take one pallet.",
      meters: { cash: "+s", loyalty: "-s" },
      result: "You take one pallet and leave the rest. Nobody notices until Wednesday. Your friend in freight is disappointed in your ambition."
    }
  },

  // ---- Capo and Underboss ----
  {
    id: "score_the_armored_car",
    title: "The Armored Car",
    tags: ["scores", "orders"],
    when: { rank: { min: "capo", max: "underboss" } },
    speaker: "planner",
    slots: { planner: { person: "wiseguy" } },
    background: "bg.office",
    text: "{planner} has spent a year planning an armored car job and wants your blessing and best men, though he's never done anything this size. Backing him risks witnesses. A smaller job [[costs face|costs you face|costs some face]].",
    left: {
      label: "Give him the men.",
      meters: { cash: "+l", heat: "+m" },
      result: "You give him your best men. The job goes perfectly, except for one guard who gets a good look at the getaway car's plate."
    },
    right: {
      label: "Make it smaller.",
      meters: { cash: "+s", respect: "-s" },
      result: "You talk him down to a smaller job, a payroll truck. It goes smoothly. He's grateful and disappointed, in that order."
    }
  },
  {
    id: "score_the_tribute",
    title: "Upstairs' Share",
    tags: ["scores", "money"],
    when: { rank: { min: "capo", max: "underboss" } },
    speaker: "narrator",
    slots: { swag: { pool: "swag" } },
    background: "bg.office",
    text: "Your crew took {swag}, and upstairs doesn't know how big it was. Your soldiers do. Sending up less teaches them to skim you. Sending the full share [[costs real money|costs serious money|costs plenty]].",
    left: {
      label: "Send a smaller number.",
      meters: { cash: "+m", loyalty: "-m" },
      add: { style_greedy: 1 },
      result: "You send a smaller number. Upstairs takes it. Your soldiers learn that the number can be smaller, and start sending you smaller numbers."
    },
    right: {
      label: "Send the full share.",
      meters: { cash: "-m", loyalty: "+m" },
      result: "You send the full share, honest to the dollar. Upstairs is impressed. Your soldiers think you're either a saint or an idiot."
    }
  },
  {
    id: "score_the_warehouse_fire",
    title: "Electrical",
    tags: ["scores", "favors"],
    when: { rank: { min: "capo", max: "underboss" } },
    speaker: "owner",
    slots: { owner: { person: "civilian" } },
    background: "bg.yard",
    text: "{owner} would like a failing warehouse on Quarry Road to burn on a night nobody is inside, and will split the insurance. The policy is already raised. The match [[draws heat|brings heat|draws the heat]]. Turning {owner.him} down [[costs money|costs you money|costs cash]] and face.",
    left: {
      label: "Turn it down.",
      meters: { cash: "-s", respect: "-s" },
      result: "You turn it down. {owner.first} finds somebody else, who does a bad job. The insurance company refuses to pay, and asks who did it."
    },
    right: {
      label: "Strike the match.",
      meters: { cash: "+l", heat: "+s" },
      result: "It burns beautifully on a Tuesday. The insurance pays. The fire marshal writes “electrical” and buys a new boat."
    }
  },
  {
    id: "score_the_bonds",
    title: "Bearer Bonds",
    tags: ["scores", "money"],
    when: { rank: { min: "capo", max: "underboss" } },
    speaker: "narrator",
    slots: { sum: { pool: "sum", tags: ["big"] } },
    background: "bg.office",
    text: "A [[messenger|bank messenger|courier]] from a brokerage on [[Halyard Street|Mercer Street|Pell Street]] was robbed of bearer bonds by your crew, by accident. A buyer pays {sum}, and [[draws heat|brings heat|draws the heat]]. Burning them costs the money.",
    left: {
      label: "Burn them.",
      meters: { cash: "-s", heat: "-m" },
      result: "You burn them in a steel drum behind the linen plant. A fortune goes up the chimney. Nobody ever traces them to anyone."
    },
    right: {
      label: "Find a buyer.",
      meters: { cash: "+l", heat: "+m" },
      result: "You find a buyer in Zurich through a man in Montreal. The money arrives. So does a letter from the Securities and Exchange Commission."
    }
  },
  {
    id: "score_the_cigarettes",
    title: "The Tax Stamps",
    tags: ["scores", "money"],
    when: { rank: { min: "capo", max: "underboss" } },
    speaker: "narrator",
    background: "bg.yard",
    text: "Cigarettes are cheap [[down south|in Carolina|in Virginia]] and taxed hard up here. A [[tractor trailer|moving van|box truck]] could run every week, with stamps from a man at the tax office. Every week [[draws heat|brings heat|draws the heat]]. One test run [[costs face|costs you face|costs some face]].",
    left: {
      label: "Run it every week.",
      meters: { cash: "+l", heat: "+m" },
      result: "You run it every week. The money is steady. So is the attention of the Alcohol, Tobacco and Firearms people, who love this kind of thing."
    },
    right: {
      label: "One run, as a test.",
      meters: { cash: "+s", respect: "-s" },
      result: "You make one run. It works. The man at the tax office wants his weekly money anyway, since he took the risk once already."
    }
  },

  // ---- Boss ----
  {
    id: "score_the_big_one",
    title: "The Big One",
    tags: ["scores", "orders"],
    when: { rank: "boss" },
    speaker: "narrator",
    background: "bg.office",
    text: "Your best crew brings the biggest score the family has ever seen: an airline's cash room, millions, one night. If it works, it's legend, and [[draws heat|brings heat|draws the heat]] for years. A veto [[costs face|costs you face|costs some face]] with your best crew.",
    left: {
      label: "Approve the job.",
      meters: { cash: "+xl", heat: "+l" },
      result: "You bless it. It works. It's in every newspaper in the country. Within a month, half of the men who did it are dead, one by one."
    },
    right: {
      label: "Veto the job.",
      meters: { respect: "-m", cash: "-s" },
      result: "You say no. The crew is crushed. Somebody else's crew does it two years later, gets every dollar, and gets every man arrested."
    }
  },
  {
    id: "score_the_share_upstairs",
    title: "From Below",
    tags: ["scores", "crew"],
    when: { rank: "boss" },
    speaker: "narrator",
    slots: { capo: { person: "wiseguy" } },
    background: "bg.office",
    text: "{capo}'s crew sent you a share that doesn't add up, and the table knows it. Counting it out loud [[costs his goodwill|loses his goodwill|sours him on you]]. [[Letting it go|Letting it slide|Letting it pass]] tells every captain they can skim.",
    left: {
      label: "Count it out loud.",
      meters: { respect: "+m", loyalty: "-s" },
      result: "You count it out loud at the table, every dollar, and name the difference. {capo.first} pays it by morning. Nobody short-counts you again."
    },
    right: {
      label: "Say nothing, this time.",
      meters: { respect: "-m", loyalty: "+s" },
      result: "You let it go. {capo.first} is grateful. The other captains start to wonder how small their own envelopes could get."
    }
  }
]);
