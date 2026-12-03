// The Nephew's own cards. Favors he did not earn, people checking whether the name
// is all he has, and his mother. Three of them form the arc that can end in The Prince.
Game.pack("mafia").cards([

  // ---- Arc: The Prince ----
  {
    id: "nephew_prince_lunch",
    title: "Lunch Across the Bridge",
    arc: "nephew_prince",
    tags: ["rivals", "favors"],
    when: { origin: "nephew", turn: { min: 4 } },
    weight: 50,
    maxPerRun: 1,
    speaker: "tramontana",
    background: "bg.booth",
    text: "{tramontana} takes you to [[lunch|dinner|a long lunch]] across the bridge, and [[the owner|the old owner|the owner's father]] says your grandfather would be sick to see {crumbs} make you fetch [[coffee|cigarettes|his shirts]]. Listening costs loyalty. Defending {crumbs} [[costs face|costs you face|costs some face]].",
    left: {
      label: "Let him keep talking.",
      meters: { respect: "+m", loyalty: "-s" },
      set: ["arc_prince_listened"],
      result: "He talks for an hour about what the family could be. Your name is in most of the sentences."
    },
    right: {
      label: "Defend {crumbs}.",
      meters: { loyalty: "+m", respect: "-s" },
      result: "“Of course he is,” he says, and pays the check. He seems pleased with you, and you can't work out why."
    }
  },
  {
    id: "nephew_prince_wine",
    title: "A Case of Wine",
    arc: "nephew_prince",
    tags: ["rivals", "favors"],
    when: { origin: "nephew", flags: { has: ["arc_prince_listened"] }, since: { arc_prince_listened: { min: 2 } } },
    weight: 70,
    maxPerRun: 1,
    speaker: "tramontana",
    background: "bg.home",
    text: "A case of [[wine|Barolo|Chianti]] arrives at your mother's, no card. Then {tramontana} calls[[| at dinner| on Sunday]]: your uncle is tired, and people ask [[who's next|who's after him]]. Asking who's asking costs your uncle's trust. Sending it back [[costs face|costs you face|costs some face]].",
    left: {
      label: "Send the wine back.",
      meters: { loyalty: "+m", respect: "-s" },
      clear: ["arc_prince_listened"],
      cast: { tramontana: { bond: -1 } },
      result: "The case goes back across the bridge. He sends a note: no hard feelings. He has never sent a note in his life."
    },
    right: {
      label: "Ask who's asking.",
      meters: { respect: "+l", loyalty: "-m" },
      set: ["arc_prince_tempted"],
      clear: ["arc_prince_listened"],
      result: "“Serious people,” he says. “Patient people. But not forever.” Your mother opens the wine that night and says it's very good."
    }
  },
  {
    id: "nephew_prince_offer",
    title: "Four Captains",
    arc: "nephew_prince",
    tags: ["rivals"],
    when: { origin: "nephew", flags: { has: ["arc_prince_tempted"] }, since: { arc_prince_tempted: { min: 2 } } },
    weight: 80,
    maxPerRun: 1,
    speaker: "tramontana",
    slots: { bar: { pool: "bar" } },
    background: "bg.bar",
    text: "{tramontana} meets you in the back of {bar}, no handshake. “[[Four|Three|Five]] captains will stand up for you. But it has to be now.” Saying yes betrays your uncle. Refusing [[costs face|costs you face|costs some face]] with men who wanted you.",
    left: {
      label: "Refuse. Stay loyal.",
      meters: { loyalty: "+l", respect: "-m" },
      clear: ["arc_prince_tempted"],
      cast: { deacon: { bond: 1 } },
      result: "He nods slowly, like a man ticking a box. Sunday your uncle carves the roast and gives you the first slice. Nobody explains."
    },
    right: {
      label: "Say yes. Move on your uncle.",
      meters: { respect: "+xl", loyalty: "-l" },
      end: "the_prince",
      result: "You say yes. He shakes your hand then, for a long time, and doesn't let go when he stands up."
    }
  },

  // ---- The rest of the life ----
  {
    id: "nephew_mother_calls",
    title: "She Wants to Know If You Ate",
    tags: ["home"],
    when: { origin: "nephew" },
    weight: 16,
    speaker: "crumbs",
    background: "bg.bakery",
    text: "The phone [[behind the counter|on the wall|by the register]] rings mid sit-down. {crumbs} holds it out: “It's your mother. [[She wants to know if you ate|She says you looked thin on Sunday]].” Taking it costs face in front of everyone. Ignoring it costs your allowance.",
    left: {
      label: "Take the call.",
      meters: { respect: "-l", loyalty: "+s" },
      result: "“Yes. Yes. [[Veal|Lasagna|Soup, Ma]].” You hang up. The men from across the bridge are studying the tablecloth with great discipline."
    },
    right: {
      label: "Ignore the call.",
      meters: { respect: "+s", cash: "-m" },
      cast: { rosalba: { bond: -1 } },
      result: "{crumbs} relays it. You can hear her from where you sit. So can everyone. Your allowance is late this month."
    }
  },
  {
    id: "nephew_on_the_house",
    title: "On the House",
    tags: ["favors"],
    when: { origin: "nephew" },
    weight: 16,
    speaker: "owner",
    slots: {
      owner: { person: "civilian" },
      shop:  { pool: "business", tags: ["protected"] }
    },
    text: "{owner} at {shop} won't take your money, “for the family,” and adds a bag you didn't order. The line watches. Taking it [[costs face|costs you face|costs some face]]. Paying anyway [[costs money|costs cash|costs you money]].",
    left: {
      label: "Take the bag.",
      meters: { cash: "+s", respect: "-m" },
      result: "You take both bags. Somebody in the line says, quietly, “Must be nice.” It is. That's the problem."
    },
    right: {
      label: "Pay anyway. Leave a tip.",
      meters: { cash: "-s", respect: "+m" },
      result: "You put the money on the counter and leave it there. {owner.first} looks at it like it might be a test. Everything is, with you."
    }
  },
  {
    id: "nephew_sunday_dinner",
    title: "Between the Soup and the Roast",
    tags: ["home", "orders"],
    when: { origin: "nephew" },
    weight: 16,
    speaker: "deacon",
    background: "bg.home",
    text: "Between the [[soup and the roast|pasta and the roast|soup and the fish]], {deacon} asks [[gently|very gently]] how {crumbs} runs things, whether the envelopes seem right. Telling him costs face with the crew. Covering for {crumbs} costs your uncle's trust.",
    left: {
      label: "Cover for {crumbs}.",
      meters: { respect: "+m", loyalty: "-s" },
      cast: { crumbs: { bond: 1 } },
      result: "Your uncle nods and asks for [[the salt|the pepper|more wine]]. [[By Tuesday|By Wednesday|By the weekend]] {crumbs} knows what you didn't say. He lets you carry something."
    },
    right: {
      label: "Tell him what you've seen.",
      meters: { loyalty: "+l", respect: "-m" },
      set: ["did_inform_uncle"],
      cast: { crumbs: { bond: -1 } },
      result: "You tell him about the light weeks. He listens, thanks you, and changes the subject to your [[posture|haircut|shoes]]."
    }
  },
  {
    id: "nephew_not_on_the_list",
    title: "Not on the List",
    tags: ["scores", "crew"],
    when: { origin: "nephew" },
    weight: 16,
    speaker: "crumbs",
    background: "bg.bakery",
    text: [
      { when: { flags: { has: ["did_inform_uncle"] } },
        say: "{crumbs} is sending {renzo} and two others to take a truck tonight. You aren't on the list. Since you talked to your uncle, he doesn't explain it. Going anyway defies {crumbs}. Staying behind tells the crew you're the uncle's boy." },
      "{crumbs} is sending {renzo} and [[two|three]] others to take a [[truck|fur truck|liquor truck]] tonight. You are not on the list. [[You are never on the list.|You are never on any list.|You never are.]] Going anyway defies {crumbs}. Staying makes you the uncle's boy."
    ],
    left: {
      label: "Get in the car anyway.",
      meters: { respect: "+l", heat: "+s", loyalty: "-s" },
      result: "You carry boxes like everyone else. {renzo} doesn't thank you, but he hands you the heavy end, and that's something."
    },
    right: {
      label: "Stay behind.",
      meters: { loyalty: "+s", respect: "-l" },
      result: "You play solitaire in the bakery until they come back smelling like diesel and laughing at something you weren't there for."
    }
  },
  {
    id: "nephew_the_car",
    title: "The Bow",
    tags: ["home", "money"],
    when: { origin: "nephew" },
    weight: 16,
    maxPerRun: 1,
    speaker: "mazzeo",
    background: "bg.street",
    text: "Your mother bought you a [[car|new Buick|convertible]], parked outside [[the bakery|the club|the church]] with a bow on it. {mazzeo} circles it [[slowly|very slowly|twice]]. Keeping it [[costs face|costs you face|costs some face]]. Giving it back [[costs money|costs cash|costs you money]].",
    left: {
      label: "Give it back.",
      meters: { respect: "+m", cash: "-m" },
      cast: { rosalba: { bond: -1 } },
      result: "You buy a nine-year-old sedan with a door that sticks. Your mother doesn't speak to you until the feast."
    },
    right: {
      label: "Keep the car.",
      meters: { cash: "+l", respect: "-m" },
      schedule: [{ card: "csq_the_car_noticed", in: [5, 12], chance: 0.5 }],
      result: "“Beautiful,” {mazzeo} says. “Does it come with a driver, or does she do that too?” The crew uses the bow for a week."
    }
  },
  {
    id: "nephew_the_contract",
    title: "Mentioned as Weather",
    tags: ["money", "favors"],
    when: { origin: "nephew" },
    weight: 16,
    maxPerRun: 2,
    speaker: "deacon",
    background: "bg.linen",
    text: "The city is repaving [[Dock Road|Ferry Street|Gantry Street]], and the contract went to a company that needs a partner. {deacon|cap} mentions it over [[coffee|espresso|breakfast]]. {crumbs} was hoping for it. Taking it [[costs loyalty|costs you loyalty|costs some loyalty]]. Giving it [[costs face|costs you face|costs some face]].",
    left: {
      label: "Give it to {crumbs}.",
      meters: { cash: "+s", loyalty: "+m", respect: "-s" },
      cast: { crumbs: { bond: 1 } },
      result: "{crumbs} takes it and slips you a piece of his piece. He tells the crew whose nephew you are, and this time it sounds like praise."
    },
    right: {
      label: "Take the partnership.",
      meters: { cash: "+l", loyalty: "-m" },
      cast: { crumbs: { bond: -1 } },
      result: "You own a piece of a paving company and a hard hat you never wear. {crumbs} congratulates you in a voice like gravel."
    }
  },
  {
    id: "nephew_the_patrolman",
    title: "License and Registration",
    tags: ["law", "favors"],
    when: { origin: "nephew" },
    weight: 16,
    speaker: "cop",
    slots: { cop: { person: "cop" } },
    background: "bg.night",
    text: "{cop} pulls you over on Dock Road, reads your license, and goes pale. “Please tell your uncle I didn't know.” Taking the pass puts your name around the precinct. Making {cop.him} write the ticket [[costs money|costs cash|costs you money]].",
    left: {
      label: "Take the pass.",
      meters: { respect: "+s", heat: "+s" },
      schedule: [{ card: "csq_the_patrolman_talks", in: [4, 10], chance: 0.5, carry: ["cop"], note: "{cop.first} let you go. Now {cop.he} has a story to tell." }],
      result: "You drive off. By end of shift the whole precinct has the story, with your name in it, and a detective writes the name down."
    },
    right: {
      label: "Make {cop.him} write the ticket.",
      meters: { cash: "-s", heat: "-m" },
      result: "{cop.he|cap} writes the ticket with a shaking pen. You pay it by mail, like a citizen. It's oddly refreshing."
    }
  },
  {
    id: "nephew_prince_nickname",
    title: "“Prince”",
    tags: ["crew", "disputes"],
    when: { origin: "nephew" },
    weight: 16,
    speaker: "renzo",
    background: "bg.bar",
    text: "{renzo} calls you “[[Prince|the Prince|Little Prince]],” behind your back. Tonight he says it to your face, [[at the bar|at the bakery|in front of {crumbs}]]. Hitting him costs loyalty. Laughing along [[costs face|costs you face|costs some face]].",
    left: {
      label: "Hit him.",
      meters: { respect: "+l", loyalty: "-s" },
      add: { style_violent: 1 },
      cast: { renzo: { bond: -1 } },
      result: "It isn't a good punch, but it's a punch. {renzo} spits blood into a napkin and looks at you like you finally said something."
    },
    right: {
      label: "Laugh with them.",
      meters: { loyalty: "+s", respect: "-l" },
      cast: { renzo: { bond: 1 } },
      result: "You bow. It gets a real laugh. {renzo} buys you a drink, which he has never done, and the name sticks for good."
    }
  },
  {
    id: "nephew_mothers_friend",
    title: "A Coffee Cake",
    tags: ["favors", "home"],
    when: { origin: "nephew" },
    weight: 16,
    speaker: "rosalba",
    slots: { sum: { pool: "sum", tags: ["mid"] } },
    background: "bg.home",
    text: [
      { when: { flags: { has: ["did_return_envelope"] } },
        say: "Since you sent her envelope back, your mother offers you [[errands|errands instead|chores]], not money. Now a church friend's son owes the sports book {sum}. Paying it costs you. Asking {decimal} to forget it puts a favor in his book." },
      "Your mother promised a church friend you'd “speak to someone” about her son's {sum} debt to the sports book, and took [[a coffee cake|a pound cake|a ricotta pie]] for it. Paying costs you. Asking {decimal} puts a favor in his book."
    ],
    left: {
      label: "Pay it yourself, quietly.",
      meters: { cash: "-m", loyalty: "+m" },
      result: "You square it with the book in cash. Your mother tells the whole parish her son fixed it. In a way that's true."
    },
    right: {
      label: "Have {decimal} cancel the debt.",
      meters: { respect: "+s", loyalty: "-s" },
      cast: { decimal: { bond: -1 } },
      result: "{decimal} forgets it. He also writes down that he forgot it, and who asked, and the date."
    }
  },

// ---- More of the deck (Milestone 5: 20 cards per origin) ----
  {
    id: "nephew_law_school",
    title: "The Catalog",
    tags: ["home", "orders"],
    when: { origin: "nephew", rank: "associate", cast: { rosalba: { status: "active" } } },
    weight: 12,
    maxPerRun: 1,
    speaker: "rosalba",
    background: "bg.home",
    text: "{rosalba} has left a law school catalog on your bed, open to [[the page with the tuition|the page with the tuition, circled|the tuition page, dog-eared]]. She says your uncle would pay. She says a lawyer in the family would be [[a blessing, and safer|a blessing|safer, and a blessing]].",
    left: {
      label: "Apply to law school.",
      meters: { loyalty: "-m", cash: "-s" },
      cast: { rosalba: { bond: 1 } },
      result: "You apply, and get in, and go to two classes. {crumbs} asks you about torts, loudly, at the club, every day for a month."
    },
    right: {
      label: "Throw the catalog out.",
      meters: { loyalty: "+m", respect: "-s" },
      cast: { rosalba: { bond: -1 } },
      result: "You throw it out. Your mother takes it out of the trash, wipes it off, and leaves it on your bed again, open to the same page."
    }
  },
  {
    id: "nephew_the_hand",
    title: "The Hand",
    tags: ["rituals", "crew"],
    when: { origin: "nephew" },
    weight: 12,
    cooldown: 20,
    speaker: "narrator",
    background: "bg.church",
    text: "At a [[christening|wake|wedding]], an old man from the [[neighborhood|parish|old block]] kisses your hand like you're the uncle. [[The whole crew|{crumbs}]] watches. Letting him costs the crew's loyalty. Pulling away [[costs face|costs you face|costs some face]].",
    left: {
      label: "Pull your hand away.",
      meters: { respect: "-m", loyalty: "+s" },
      result: "You pull it away and laugh and hug him instead. The old man is embarrassed. The crew decides you have at least a little sense."
    },
    right: {
      label: "Let him kiss it.",
      meters: { respect: "+s", loyalty: "-m" },
      result: "You let him finish. Nobody laughs. Two soldiers look at each other across the room, and {renzo} leaves before the cake."
    }
  },
  {
    id: "nephew_the_cousin",
    title: "The Cousin from Palermo",
    tags: ["rivals", "home"],
    when: { origin: "nephew", turn: { min: 8 }, cast: { deacon: { status: "active" } } },
    weight: 12,
    maxPerRun: 1,
    speaker: "cousin",
    slots: { cousin: { person: "wiseguy" } },
    background: "bg.linen",
    text: "{cousin}, a cousin from Palermo, arrives with very good manners. {deacon|cap} gives him the room over the plant and the seat at his right hand. Welcoming him [[costs face|costs you face|costs some face]]. Keeping your distance costs loyalty.",
    left: {
      label: "Make him welcome.",
      meters: { loyalty: "+m", respect: "-s" },
      result: "You show {cousin.first} the city, every corner of it. He takes careful notes. By spring he knows the family better than you do."
    },
    right: {
      label: "Keep him at arm's length.",
      meters: { respect: "+m", loyalty: "-s" },
      result: "You're polite and distant. {cousin.first} is polite and patient. Your mother says he has lovely manners, every Sunday, at length."
    }
  },
  {
    id: "nephew_mothers_friend_owes",
    title: "An Easy One",
    tags: ["collections", "home"],
    when: { origin: "nephew", rank: "associate", cast: { rosalba: { status: "active" } } },
    weight: 12,
    maxPerRun: 1,
    speaker: "crumbs",
    slots: { mark: { person: "townsman" } },
    background: "bg.street",
    text: "{crumbs} gives you an easy collection: {mark}, who's late. {mark.first} plays cards with your mother on Thursdays and brings her lemons. Paying it yourself [[costs money|costs cash|costs you money]]. Collecting costs your mother's friend.",
    left: {
      label: "Pay it yourself.",
      meters: { cash: "-m", respect: "-s" },
      result: "You pay it out of your own pocket and tell {crumbs} it's handled. {crumbs} knows exactly what you did. He thinks less of you, and more of your mother."
    },
    right: {
      label: "Collect it.",
      meters: { loyalty: "+m", respect: "+s" },
      cast: { rosalba: { bond: -1 } },
      result: "You collect it, politely, at his door. On Thursday he doesn't come to cards. Your mother asks you why, and you say you have no idea."
    }
  },
  {
    id: "nephew_the_match",
    title: "The Match",
    tags: ["home", "rituals"],
    when: { origin: "nephew", turn: { min: 10 }, cast: { rosalba: { status: "active" } } },
    weight: 12,
    maxPerRun: 1,
    speaker: "rosalba",
    slots: { daughter: { pool: "name.first.f" } },
    background: "bg.home",
    text: "{rosalba} has set up a dinner with a captain's daughter, {daughter}, studying to be a pharmacist, who's coming only because her father asked. Going [[costs money|costs cash|costs you money]]. Cancelling insults the captain.",
    left: {
      label: "Go to dinner.",
      meters: { loyalty: "+m", cash: "-s" },
      cast: { rosalba: { bond: 1 } },
      result: "You go. {daughter} is funny and sharp and leaves before dessert. Her father calls your uncle the next morning to say it went very well."
    },
    right: {
      label: "Cancel the dinner.",
      meters: { loyalty: "-m", respect: "+s" },
      cast: { rosalba: { bond: -1 } },
      result: "You cancel. The captain is insulted on his daughter's behalf. His daughter sends you a note that just says thank you."
    }
  },
  {
    id: "nephew_the_bodyguard",
    title: "The Bodyguard",
    tags: ["crew", "orders"],
    when: { origin: "nephew", rank: { max: "soldier" }, cast: { deacon: { status: "active" } } },
    weight: 12,
    maxPerRun: 1,
    speaker: "guard",
    slots: { guard: { person: "wiseguy" } },
    background: "bg.street",
    text: "After a shooting across the bridge, {deacon} gives you {guard}, an enormous bodyguard, everywhere you go. The crew applauds you in. Keeping him [[costs face|costs you face|costs some face]]. Sending him back costs your uncle's goodwill.",
    left: {
      label: "Keep the bodyguard.",
      meters: { heat: "-s", respect: "-m" },
      result: "You keep {guard.first}. You're very safe and very ridiculous. He turns out to be a good cook, which helps a little."
    },
    right: {
      label: "Send the bodyguard back.",
      meters: { respect: "+m", loyalty: "-s" },
      result: "You send him back to your uncle with a note. {deacon|cap} is hurt, then proud, then hurt again. The applause stops."
    }
  },
  {
    id: "nephew_the_report",
    title: "The Report",
    tags: ["crew", "orders"],
    when: { origin: "nephew", cast: { crumbs: { status: "active" }, deacon: { status: "active" } }, turn: { min: 6 } },
    weight: 12,
    maxPerRun: 1,
    speaker: "crumbs",
    background: "bg.booth",
    text: "{crumbs} reports on you to your uncle every month, and asks, [[tiredly|wearily]], over [[coffee|espresso|a beer]], what you'd like him to say. Praise [[costs face|costs you face|costs some face]] if anyone checks. The truth costs your uncle's warmth.",
    left: {
      label: "Ask him to praise you.",
      meters: { loyalty: "+m", respect: "-s" },
      result: "{crumbs} tells your uncle you're great. Your uncle believes him, completely. Nobody in the crew ever believes either of you again."
    },
    right: {
      label: "Ask him to tell the truth.",
      meters: { respect: "+m", loyalty: "-s" },
      cast: { crumbs: { bond: 1 } },
      result: "{crumbs} tells your uncle the truth, all of it. Your uncle is surprised, and then interested. {crumbs} buys you a coffee, for once."
    }
  }
]);
