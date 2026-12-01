// The Widow's own cards (DESIGN.md 19.5). Captains who talk past you, a crew that
// tests you, and what Vic never told you. Three of them form the arc that can end
// in The Second Funeral. Nico Bellanca is in cast.js.
Game.pack("mafia").cards([

  // ---- Arc: who ordered Vic ----
  {
    id: "widow_the_second_ledger",
    title: "The Second Ledger",
    arc: "widow_vic",
    tags: ["money", "home"],
    when: { origin: "widow", turn: { min: 2 } },
    weight: 30,
    maxPerRun: 1,
    speaker: "narrator",
    background: "bg.home",
    text: "Clearing out Vic's [[closet|side of the closet|dresser]], you find a second ledger in [[a shoebox|a hatbox|a cigar box]], in his handwriting, which was always [[terrible|a scrawl|impossible]]. [[Twelve|Eleven|Nine]] payments to somebody called only “the Saint,” stopping the week he died.",
    left: {
      label: "Burn the ledger.",
      meters: { heat: "-s", respect: "-s" },
      set: ["arc_widow_ledger"],
      result: "You burn it in the kitchen sink. Some things a widow is better off not reading. You keep telling yourself that [[for a week|all month|until spring]]."
    },
    right: {
      label: "Read every page.",
      meters: { heat: "+s", respect: "+s" },
      set: ["arc_widow_ledger"],
      result: "You read every page twice. You've kept books for twenty years. These are the first ones that ever made you afraid."
    }
  },
  {
    id: "widow_the_attendant",
    title: "The Parking Lot",
    arc: "widow_vic",
    tags: ["law", "home"],
    when: { origin: "widow", flags: { has: ["arc_widow_ledger"] }, since: { arc_widow_ledger: { min: 3 } } },
    weight: 32,
    maxPerRun: 1,
    speaker: "narrator",
    slots: { attendant: { person: "townsman" } },
    background: "bg.street",
    text: "{attendant} worked the parking lot where Vic's heart stopped. He says there was a man in the passenger seat that night, in a good coat, who got out and walked away before anyone called it in.",
    left: {
      label: "Ask about the coat.",
      meters: { heat: "+s", respect: "+s" },
      set: ["arc_widow_coat"],
      result: "Camel hair, he says, with a velvet collar. There are only two men in Port Calder who wear a coat like that to a parking lot."
    },
    right: {
      label: "Pay him to forget.",
      meters: { cash: "-m", heat: "-s" },
      set: ["arc_widow_coat"],
      result: "You pay him to forget, and he does, expensively. You don't. That's the trouble with paying other people to forget things."
    }
  },
  {
    id: "widow_the_saint",
    title: "The Saint",
    arc: "widow_vic",
    tags: ["orders", "rivals"],
    when: { origin: "widow", flags: { has: ["arc_widow_coat"] }, since: { arc_widow_coat: { min: 2 } } },
    weight: 60,
    maxPerRun: 1,
    speaker: "nico",
    background: "bg.church",
    text: "{nico} admits it at the eleven o'clock Mass, under his breath, during the sign of peace. Vic was skimming. {deacon|cap} gave the order. {nico} wore the coat. “He didn't feel a thing,” he says. “Peace be with you.”",
    left: {
      label: "Let it go. Finish Mass.",
      meters: { loyalty: "+m", respect: "-m" },
      cast: { nico: { bond: 1 } },
      result: "You shake his hand and say the words. You go home and sit in Vic's chair until it gets dark. You're very good at books. You balance this one."
    },
    right: {
      label: "Take revenge for Vic.",
      meters: { respect: "+l", heat: "+l" },
      end: "the_second_funeral",
      result: "You do something about it, the way Vic would have, if Vic had been half as careful as you."
    }
  },

  // ---- The seat ----
  {
    id: "widow_talks_past_you",
    title: "Over Your Head",
    tags: ["crew", "rivals"],
    when: { origin: "widow" },
    weight: 18,
    cooldown: 10,
    speaker: "capo",
    slots: { capo: { person: "wiseguy" } },
    background: "bg.booth",
    text: "At the captains' table, {capo} answers every question you ask by talking to {nico}, who's sitting behind you. He has done it three times now. The table is waiting to see if you've noticed.",
    left: {
      label: "Ignore the snub.",
      meters: { respect: "-m", loyalty: "+s" },
      result: "You let it go. {nico} answers for you, very politely. By dessert the table has stopped asking you anything at all."
    },
    right: {
      label: "Make him look at you.",
      meters: { respect: "+m", loyalty: "-s" },
      result: "You put your hand flat on the table and say his name, quietly, until he turns around. He turns around. Everybody remembers that he did."
    }
  },
  {
    id: "widow_the_trucks",
    title: "Vic's Trucks",
    tags: ["money", "scores"],
    when: { origin: "widow" },
    weight: 16,
    cooldown: 12,
    speaker: "nico",
    slots: { swag: { pool: "swag" } },
    background: "bg.yard",
    text: "{nico} has {swag} lined up on the turnpike, the way Vic used to do it. He didn't ask you. He's telling you, the way Vic used to tell you, at the kitchen table, after.",
    left: {
      label: "Call it off.",
      meters: { cash: "-m", respect: "+s" },
      cast: { nico: { bond: -1 } },
      result: "You call it off. The driver gets a phone call at a rest stop and goes home. {nico} gets a lesson he'll be thinking about."
    },
    right: {
      label: "Let him run it.",
      meters: { cash: "+m", respect: "-s" },
      result: "{nico} runs it. It goes perfectly. He hands you the envelope at the kitchen table, after, the way he used to hand it to Vic."
    }
  },
  {
    id: "widow_the_crew_test",
    title: "The Count",
    tags: ["collections", "crew"],
    when: { origin: "widow" },
    weight: 16,
    cooldown: 12,
    speaker: "soldier",
    slots: { soldier: { person: "wiseguy" } },
    background: "bg.office",
    text: "{soldier}'s envelope is light, and he says it with a smile, because he thinks a widow can't count. You have counted Vic's envelopes since before this boy could ride a bicycle.",
    left: {
      label: "Recount it in front of him.",
      meters: { respect: "+m", loyalty: "-s" },
      result: "You recount it, out loud, to the dollar, and name the number he kept. He goes very pale and comes back by dinner with the rest."
    },
    right: {
      label: "Let him think he won.",
      meters: { cash: "-s", respect: "-s" },
      add: { style_quiet: 1 },
      result: "You let him think it. You write the number in Vic's old ledger, with a date. It will be useful later, which is what ledgers are for."
    }
  },
  {
    id: "widow_one_widow_to_another",
    title: "Tea on the Waterfront",
    tags: ["favors", "rivals"],
    when: { origin: "widow", cast: { dunleavy: { status: "active", bond: { min: 1 } } } },
    weight: 16,
    maxPerRun: 1,
    speaker: "dunleavy",
    background: "bg.docks",
    text: "{dunleavy} invites you for [[tea|coffee|a sherry]] at [[the union hall|her kitchen table|the union office]]. One widow to another, she says. She [[knows|has heard]] what the captains say about you, and she'd like to offer her piers, at a widow's rate.",
    left: {
      label: "Decline politely.",
      meters: { cash: "-s", loyalty: "+s" },
      result: "You decline, with great politeness, over a second cup. {dunleavy} says she understands. She says she'd have done the same, once."
    },
    right: {
      label: "Accept her rate.",
      meters: { cash: "+m", loyalty: "-s" },
      cast: { dunleavy: { bond: 1 } },
      result: "You accept. The captains are furious that a woman made a deal with a woman without asking them. The trucks run on time."
    }
  },
  {
    id: "widow_the_suitor",
    title: "A Suitor",
    tags: ["home", "crew"],
    when: { origin: "widow", turn: { min: 6 } },
    weight: 14,
    maxPerRun: 1,
    speaker: "suitor",
    slots: { suitor: { person: "wiseguy" } },
    background: "bg.bar",
    text: "{suitor}, a captain from Ferry Street, is taking you to dinner. He's charming. He's also, the bartender mentions, very interested in what happens to Vic's trucks when you remarry.",
    left: {
      label: "Finish dinner. Play along.",
      meters: { respect: "-s", cash: "+s" },
      result: "You finish the dinner, and the dessert, and let him pay. You never see him again. The trucks stay where they are."
    },
    right: {
      label: "Walk out on him.",
      meters: { respect: "+s", loyalty: "-s" },
      result: "You leave at the soup, which is the rudest thing that has happened on Ferry Street in a decade. Every captain hears about it by morning."
    }
  },
  {
    id: "widow_vics_friends",
    title: "Vic's Friends",
    tags: ["crew", "rituals"],
    when: { origin: "widow" },
    weight: 14,
    cooldown: 16,
    speaker: "narrator",
    background: "bg.church",
    text: "[[Vic's old friends|Vic's old crew|The men Vic came up with]] still come by on Sundays, with [[pastry|cannoli|a box from the bakery]], to tell you how much they miss him. Lately they have also been telling you what Vic would have done, about [[everything|the trucks, the books, the captains|you]].",
    left: {
      label: "Stop the Sunday visits.",
      meters: { respect: "+m", loyalty: "-m" },
      result: "You stop the visits. The pastry stops too. Vic's friends start meeting on Sundays somewhere else, with {nico}."
    },
    right: {
      label: "Listen to them.",
      meters: { loyalty: "+m", respect: "-m" },
      result: "You listen. Some of it is good advice. Most of it is about Vic. They leave the pastry, and take a little of your authority home with them."
    }
  },
  {
    id: "widow_nico_moves",
    title: "Nico's Crew",
    tags: ["crew", "disputes"],
    when: { origin: "widow", cast: { nico: { status: "active", bond: { max: -1 } } }, turn: { min: 10 } },
    weight: 18,
    cooldown: 12,
    speaker: "nico",
    background: "bg.yard",
    text: "{nico} has started calling Vic's crew “my guys” when he thinks you're out of earshot, and “your guys” when he knows you aren't. [[Four|Three|Five]] of them now [[eat lunch at his table|sit at his table at lunch|drink at his end of the bar]].",
    left: {
      label: "Give him a crew of his own.",
      meters: { cash: "-m", respect: "-s" },
      cast: { nico: { bond: 1 } },
      result: "You give him the men and the turnpike. He thanks you. For a while, the lunch table is just a lunch table."
    },
    right: {
      label: "Exile him to Florida.",
      meters: { respect: "+m", heat: "+s", cash: "-s" },
      cast: { nico: { status: "away", bond: -1 } },
      add: { style_violent: 1 },
      result: "{nico} takes a long vacation to Florida, at your suggestion, which he understands perfectly. Vic's crew is yours again, for now."
    }
  },

// ---- More of the deck (Milestone 5: 20 cards per origin) ----
  {
    id: "widow_the_envelope",
    title: "The Widow's Envelope",
    tags: ["money", "orders"],
    when: { origin: "widow" },
    weight: { base: 12, mods: [{ when: { turn: { min: 40 } }, mul: 1.5 }] },
    maxPerRun: 1,
    speaker: "narrator",
    background: "bg.home",
    text: "An envelope comes to the house [[on the first of the month|on the first, as always|by hand, on the first]], [[the one the family sends every widow|the one every widow in the family gets|the same one Vic's mother got]]. You're running Vic's crew. The family is still sending you [[the widow's envelope|a widow's envelope|the widow's money]].",
    left: {
      label: "Send it back.",
      meters: { respect: "+m", cash: "-s" },
      result: "You send it back with a note: return to sender, the sender is mistaken. The captains laugh about it. Then they stop laughing about it."
    },
    right: {
      label: "Cash it.",
      meters: { cash: "+s", respect: "-m" },
      result: "You cash it. [[The money is the money.|Money spends.|Rent is rent.]] The captains hear, and decide that's what you are, and you'll have to show them otherwise."
    }
  },
  {
    id: "widow_vics_chair",
    title: "Vic's Chair",
    tags: ["crew", "rivals"],
    when: { origin: "widow", cast: { nico: { status: "active" } } },
    weight: { base: 12, mods: [{ when: { turn: { min: 40 } }, mul: 1.5 }] },
    maxPerRun: 1,
    speaker: "nico",
    background: "bg.bar",
    text: "You walk into the social club and {nico} is sitting in Vic's chair, the one by the window, with his feet on [[Vic's stool|the card table|Vic's ashtray stand]]. He doesn't get up. Nobody in the room breathes.",
    left: {
      label: "Sit somewhere else.",
      meters: { respect: "-m", heat: "-s" },
      result: "You sit at the bar and order [[a coffee|an anisette|a club soda]]. {nico} keeps the chair. Within a week, everybody calls it Nico's chair."
    },
    right: {
      label: "Take the chair back.",
      meters: { respect: "+m", loyalty: "-s" },
      cast: { nico: { bond: -1 } },
      result: "You stand next to the chair until he gets up. It takes him a full minute. It's the longest minute anybody in that room can remember."
    }
  },
  {
    id: "widow_the_drivers_wife",
    title: "The Driver's Wife",
    tags: ["favors", "home"],
    when: { origin: "widow" },
    weight: { base: 12, mods: [{ when: { turn: { min: 40 } }, mul: 1.5 }] },
    cooldown: 18,
    speaker: "wife",
    slots: { wife: { person: "townie" } },
    background: "bg.home",
    text: "{wife}'s husband drove for Vic for fifteen years and broke his back unloading a truck that wasn't on any manifest. {wife.he|cap} calls you, not the family. {wife.he|cap} says you'd understand.",
    left: {
      label: "Send it upstairs.",
      meters: { loyalty: "-m", respect: "-s" },
      result: "You send the request up to the family, properly. The family sends a fruit basket. The drivers notice what you sent, and what you didn't."
    },
    right: {
      label: "Pay the hospital.",
      meters: { cash: "-m", loyalty: "+s" },
      result: "You pay the hospital from Vic's crew money and don't ask the family. The drivers hear about it before the bill is even stamped."
    }
  },
  {
    id: "widow_the_wives_table",
    title: "The Wives' Table",
    tags: ["rituals", "rivals"],
    when: { origin: "widow" },
    weight: { base: 12, mods: [{ when: { turn: { min: 40 } }, mul: 1.5 }] },
    cooldown: 20,
    speaker: "narrator",
    background: "bg.church",
    text: "At a captain's [[daughter's wedding|son's wedding|anniversary party]], the place card puts you at the wives' table, between two women who ask after your health. The captains' table is across the room, and has an empty chair.",
    left: {
      label: "Stay with the wives.",
      meters: { respect: "-m", cash: "-s" },
      result: "You stay, and learn more in [[two hours|one evening|an hour]] than the captains learn in a year: who's skimming, who's drinking, who's about to leave town."
    },
    right: {
      label: "Take the empty chair.",
      meters: { respect: "+m", loyalty: "-m" },
      result: "You walk across the room and sit in it. A captain gets the waiter to bring a place setting. The [[host|captain who threw it|man who paid for it]] never forgives you."
    }
  },
  {
    id: "widow_the_teamster",
    title: "The Raise",
    tags: ["money", "rivals"],
    when: { origin: "widow" },
    weight: { base: 12, mods: [{ when: { turn: { min: 40 } }, mul: 1.5 }] },
    maxPerRun: 1,
    speaker: "steward",
    slots: { steward: { person: "townsman" } },
    background: "bg.yard",
    text: "{steward}, the union steward at the truck yard, wants his envelope doubled now that Vic is gone. He says it's the cost of doing business with a new management. He means a woman.",
    left: {
      label: "Double it.",
      meters: { cash: "-m", respect: "-s" },
      result: "You double it. {steward.first} is very polite to you after that. The other yards hear what the new rate is, and ask for it."
    },
    right: {
      label: "Refuse. Pay the old rate.",
      meters: { respect: "+m", heat: "+s" },
      result: "You pay the old rate, to the dollar, and tell him the next man who calls you new management will be driving a cab."
    }
  },
  {
    id: "widow_a_year_of_mourning",
    title: "A Year in Black",
    tags: ["orders", "rituals"],
    when: { origin: "widow", cast: { deacon: { status: "active" } }, turn: { min: 6 } },
    weight: { base: 12, mods: [{ when: { turn: { min: 40 } }, mul: 1.5 }] },
    maxPerRun: 1,
    speaker: "deacon",
    background: "bg.linen",
    text: "{deacon|cap} suggests, gently, that a widow should have a full year of mourning, [[away from the table and the trucks|away from the club and the books|at home, in black]]. He says it's [[out of respect|what Vic would want|tradition]]. He says {nico} could mind things for a year.",
    left: {
      label: "Step back. Keep the books.",
      meters: { loyalty: "+s", respect: "-m" },
      result: "You wear black, go to Mass, and keep the books from your kitchen. Nobody watches the books. That turns out to be very useful."
    },
    right: {
      label: "Refuse. Keep working.",
      meters: { respect: "+m", loyalty: "-m" },
      cast: { deacon: { bond: -1 } },
      result: "You tell him Vic would want you working. {deacon|cap} smiles and says Vic always did like to make a point. The seat stays yours."
    }
  },
  {
    id: "widow_the_hijacking",
    title: "The Test",
    tags: ["scores", "rivals"],
    when: { origin: "widow" },
    weight: { base: 12, mods: [{ when: { turn: { min: 40 } }, mul: 1.5 }] },
    cooldown: 20,
    speaker: "narrator",
    slots: { rival: { pool: "rival.crew" }, swag: { pool: "swag" } },
    background: "bg.yard",
    text: "{rival|cap} hijacked one of Vic's trucks on the turnpike, {swag}, and they didn't even bother to hide it. They want to see what a widow does. So does everybody else.",
    left: {
      label: "Take it back, tonight.",
      meters: { respect: "+m", heat: "+m" },
      add: { style_violent: 1 },
      result: "You send six men and get the truck back before dawn, with two of theirs tied up in the trailer. Nobody tests you on the turnpike again."
    },
    right: {
      label: "Demand payment. No force.",
      meters: { respect: "-m", cash: "-s" },
      result: "You send them an itemized bill, on Vic's letterhead. They laugh, and then, a month later, they pay it. Nobody is quite sure why."
    }
  },
  {
    id: "widow_vics_gun",
    title: "The Nightstand",
    tags: ["crew", "home"],
    when: { origin: "widow", cast: { nico: { status: "active" } } },
    weight: { base: 10, mods: [{ when: { turn: { min: 40 } }, mul: 1.5 }] },
    maxPerRun: 1,
    speaker: "nico",
    background: "bg.home",
    text: "{nico} comes by to collect Vic's gun from the nightstand. He says it's crew property, and it should be with somebody who might need it. He's [[very polite|very polite about it|polite, and patient]]. He's looking at [[the stairs|the bedroom door|your hands]].",
    left: {
      label: "Give it to him.",
      meters: { heat: "-s", respect: "-m" },
      result: "You hand it over in [[a shoebox|a dish towel|a paper bag]]. {nico} thanks you and tucks it in his coat. The crew hears that Vic's gun went to Nico, and draws a conclusion."
    },
    right: {
      label: "Keep the gun.",
      meters: { respect: "+m", heat: "+s" },
      cast: { nico: { bond: -1 } },
      result: "You tell him you might need it, and keep your hand on the drawer. He laughs, and leaves. The gun stays loaded, in the nightstand."
    }
  }
]);
