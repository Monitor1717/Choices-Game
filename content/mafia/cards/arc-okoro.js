// Agent Okoro's arc, "The File" (DESIGN.md 11.3), and the cooperation route (7.3).
// Flags: fed_card (you kept her card), arc_okoro_cold (you threw it away),
// arc_okoro_photo, arc_okoro_gave, arc_okoro_war (the long war), fed_contact (you
// signed). Counters: fed_trust (what you have given her), wire_risk (what the family
// could find), fed_stalls (how often you gave her nothing).
Game.pack("mafia").cards([

  // ---- The File ----
  {
    id: "okoro_her_card",
    title: "Her Card",
    arc: "okoro",
    tags: ["law"],
    when: { turn: { min: 4 }, cast: { okoro: { status: "active" } },
            flags: { lacks: ["fed_card", "arc_okoro_cold", "fed_contact", "arc_okoro_war"] } },
    weight: 42,
    maxPerRun: 1,
    speaker: "okoro",
    background: "bg.booth",
    slots: { nm: { pool: "name.town.last" } },
    text: "A woman in a [[raincoat|camel coat|navy coat]] slides into your booth at {nm}'s and orders [[pie|rice pudding|cheesecake]]. {okoro}, FBI. She knows how you take your coffee, and leaves her card by your cup. Keeping it is a secret from the crew. Sinking it makes her patient.",
    left: {
      label: "Keep the card.",
      meters: { heat: "-s", loyalty: "-s" },
      set: ["fed_card"],
      result: "You put it in your wallet behind a picture. You tell yourself it's so nobody else finds it."
    },
    right: {
      label: "Drop it in the coffee.",
      meters: { loyalty: "+m", heat: "+s" },
      set: ["arc_okoro_cold"],
      cast: { okoro: { bond: -1 } },
      result: "She watches it sink. “I have more,” she says, and pays for your coffee, which is worse."
    }
  },
  {
    id: "okoro_the_photograph",
    title: "The Photograph",
    arc: "okoro",
    tags: ["law"],
    when: { any: [ { flags: { has: ["fed_card"] } }, { flags: { has: ["arc_okoro_cold"] } } ],
            flags: { lacks: ["arc_okoro_photo", "fed_contact", "arc_okoro_war"] }, turn: { min: 8 } },
    weight: 51,
    maxPerRun: 1,
    speaker: "okoro",
    background: "bg.street",
    slots: { day: { pool: "day" } },
    text: "{okoro} falls into step beside you on [[Mercer Street|Gantry Street|Ferry Street]] and hands you a photograph: you and {crumbs} outside [[the bakery|the club|the funeral home]], last {day}. “[[Just so you know|Thought you'd want it|Keep it]],” she says. Joking along shows you aren't scared. Walking off tells her nothing.",
    left: {
      label: "Ask for a copy.",
      meters: { respect: "+s", heat: "+s" },
      set: ["arc_okoro_photo"],
      cast: { okoro: { bond: 1 } },
      result: "She laughs, really laughs, and gives you the photograph. You keep it in a drawer. It's the best picture anybody has taken of you."
    },
    right: {
      label: "Keep walking.",
      meters: { loyalty: "+s", heat: "+m" },
      set: ["arc_okoro_photo"],
      result: "You keep walking. She keeps pace for a block and then peels off. The next photograph comes in the mail."
    }
  },
  {
    id: "okoro_the_squeeze",
    title: "The Squeeze",
    arc: "okoro",
    tags: ["law", "rivals"],
    when: { flags: { has: ["arc_okoro_photo"], lacks: ["arc_okoro_gave", "fed_contact", "arc_okoro_war"] },
            meters: { heat: { min: 45 } } },
    weight: 58,
    maxPerRun: 1,
    speaker: "okoro",
    slots: { rival: { pool: "rival.crew" } },
    background: "bg.precinct",
    text: "{okoro} has you in an interview room with the door [[open|open, on purpose|wide open|ajar]], and lets you see how thick your file is. A name on {rival} makes it thinner and makes you a rat. A lawyer keeps you clean, and her on you.",
    left: {
      label: "Give her a name.",
      meters: { heat: "-l", loyalty: "-m" },
      set: ["arc_okoro_gave"],
      add: { fed_trust: 1 },
      schedule: [{ card: "csq_somebody_saw", in: [3, 8], chance: 0.4 }],
      result: "You give her a name and an address. She writes neither down. Your file gets thinner. A man on the steps outside lights a cigarette."
    },
    right: {
      label: "Ask for a lawyer.",
      meters: { heat: "+m", loyalty: "+m" },
      set: ["arc_okoro_gave"],
      cast: { okoro: { bond: -1 } },
      add: { style_quiet: 1 },
      result: "{lindqvist} arrives in forty minutes and bills from the moment his phone rang. {okoro} lets you go, and lets you see her smile about it."
    }
  },
  {
    id: "okoro_the_offer",
    title: "The Offer",
    arc: "okoro",
    tags: ["law"],
    when: { flags: { has: ["arc_okoro_gave"], lacks: ["fed_contact", "arc_okoro_war"] },
            since: { arc_okoro_gave: { min: 3 } } },
    weight: 44,
    maxPerRun: 1,
    speaker: "okoro",
    background: "bg.office",
    text: "A motel room [[by the airport|off the turnpike|by the airport, second floor]]: {okoro}, a man from the U.S. Attorney's office, and a form[[| for your name|, and a pen]]. Signing keeps you out of the room with the others, for good. Walking out makes it personal.",
    left: {
      label: "Walk out. Refuse the deal.",
      meters: { loyalty: "+m", heat: "+l" },
      set: ["arc_okoro_war"],
      clear: ["fed_card", "arc_okoro_cold", "arc_okoro_photo", "arc_okoro_gave"],
      cast: { okoro: { bond: -2 } },
      result: "You walk out past the ice machine. Behind you she says, quite kindly, “Then it's personal.” You believe her."
    },
    right: {
      label: "Sign. Become an informant.",
      meters: { heat: "-l", loyalty: "-m" },
      set: ["fed_contact"],
      clear: ["fed_card", "arc_okoro_cold", "arc_okoro_photo", "arc_okoro_gave"],
      cast: { okoro: { bond: 1 } },
      result: "You sign it with the motel's pen. She gives you a pager number and a code. “Welcome to the rest of your life,” she says. She doesn't say how long."
    }
  },

  // ---- The long war ----
  {
    id: "okoro_personal",
    title: "Personal",
    tags: ["law"],
    when: { flags: { has: ["arc_okoro_war"] } },
    weight: 14,
    cooldown: 10,
    speaker: "okoro",
    background: "bg.street",
    text: "{okoro} is parked outside your mother's house again, eating a sandwich, with the engine running. She waves. Letting her watch puts your mother in a file. Sending a lawyer [[costs money|costs cash|costs you money]] and buys a week.",
    left: {
      label: "Wave back. Let her watch.",
      meters: { heat: "+m", respect: "+s" },
      result: "You wave back. She writes down the time you waved. Everything you do is in a file now, including the waving."
    },
    right: {
      label: "Send {lindqvist} to complain.",
      meters: { cash: "-m", heat: "-s" },
      result: "{lindqvist} writes a strong letter about harassment. It buys you a quiet week. The car comes back on Monday, with a new sandwich."
    }
  },
  {
    id: "okoro_the_audit",
    title: "Every Receipt",
    tags: ["law", "money"],
    when: { flags: { has: ["arc_okoro_war"] }, turn: { min: 20 } },
    weight: 12,
    cooldown: 14,
    speaker: "narrator",
    background: "bg.office",
    text: "Since you walked out on {okoro}, the government has taken an interest in your finances. Every receipt. Every car. Stonewalling invites a deeper dig. A real accountant [[costs real money|costs serious money|costs plenty]].",
    left: {
      label: "Stonewall the tax man.",
      meters: { heat: "+m", loyalty: "+s" },
      result: "You give him nothing. He finds a boat registered to your cousin. Your cousin has never seen the ocean."
    },
    right: {
      label: "Pay a real accountant.",
      meters: { cash: "-m", heat: "-m" },
      result: "The accountant earns his fee. The young man finds nothing and looks heartbroken. He asks for a transfer and doesn't get it."
    }
  },

  // ---- The cooperation route: deliveries ----
  {
    id: "coop_the_tape",
    title: "A Tape of Crumbs",
    tags: ["law", "crew"],
    when: { flags: { has: ["fed_contact"] }, cast: { crumbs: { status: "active" } } },
    weight: 20,
    cooldown: 10,
    speaker: "okoro",
    background: "bg.night",
    text: "{okoro} pages you a code that means [[the parking garage|the laundromat|the bus station]]. She wants {crumbs} on tape, talking about [[the envelopes|the envelopes upstairs|where the envelopes go]]. Wearing it [[costs loyalty|costs you loyalty|costs some loyalty]]. Refusing draws her heat.",
    left: {
      label: "Get the tape.",
      meters: { heat: "-m", loyalty: "-m" },
      add: { fed_trust: 1, wire_risk: 1 },
      result: "Forty minutes of {crumbs} on envelopes, cannoli, and his sister-in-law. {okoro} listens to all of it twice and says it's perfect."
    },
    right: {
      label: "Give her nothing yet.",
      meters: { heat: "+s", loyalty: "+s" },
      add: { fed_stalls: 1 },
      result: "You tell her {crumbs} has been quiet. She knows he hasn't been quiet. She writes it down."
    }
  },
  {
    id: "coop_the_books",
    title: "One Page",
    tags: ["law", "money"],
    when: { flags: { has: ["fed_contact"] } },
    weight: 18,
    cooldown: 12,
    speaker: "okoro",
    background: "bg.office",
    text: "{okoro} wants one page of the [[linen company's|linen company's|trucking company's]] books. Just [[one|one|the one]], the one with [[the trucks|the delivery trucks|the truck routes]] on it. Photographing it betrays the family. Saying you can't get near it tells her you're stalling.",
    left: {
      label: "Photograph the page.",
      meters: { heat: "-m", loyalty: "-m" },
      add: { fed_trust: 1, wire_risk: 1 },
      result: "You use a camera from a drugstore in the linen office bathroom. It's the most frightened you've been in your life, and it takes eleven seconds."
    },
    right: {
      label: "Claim you can't get near it.",
      meters: { heat: "+s", respect: "-s" },
      add: { fed_stalls: 1 },
      result: "She nods as if that's a reasonable answer and writes down the date you gave it."
    }
  },
  {
    id: "coop_feed_a_rival",
    title: "Somebody Else's Name",
    tags: ["law", "rivals"],
    when: { flags: { has: ["fed_contact"] } },
    weight: 18,
    cooldown: 10,
    speaker: "okoro",
    slots: { rival: { person: "wiseguy" } },
    background: "bg.booth",
    text: "{okoro} wants a name this month. You know a name she'd like: {rival}, who eats off your route and laughs about it. Giving her {rival.him} clears your route and makes you a rat. Protecting {rival.him} keeps her waiting.",
    left: {
      label: "Keep him off her desk.",
      meters: { loyalty: "+s", heat: "+s" },
      add: { fed_stalls: 1 },
      result: "You give her nothing. {rival.first} keeps eating off your route. You know exactly what you're protecting, and it isn't him."
    },
    right: {
      label: "Give her {rival.first}.",
      meters: { respect: "+m", heat: "-m", loyalty: "-s" },
      add: { fed_trust: 1, wire_risk: 1 },
      result: "{rival.first} is picked up on a Tuesday for something old. Your route is yours again. People wonder how it happened."
    }
  },
  {
    id: "coop_the_debt",
    title: "The Man You Owe",
    tags: ["law", "money"],
    when: { flags: { has: ["fed_contact"] }, meters: { cash: { max: 45 } } },
    weight: 16,
    cooldown: 14,
    speaker: "okoro",
    background: "bg.booth",
    text: "You owe a shylock in [[the Flats|the Heights|Quarry Hill]] more than you can pay. {okoro} mentions, over [[pie|her pie|a slice of pie]], that he has been on her list for a while, and lists are flexible. Paying him costs you for years. Putting him on her list makes you hers.",
    left: {
      label: "Pay him like anyone.",
      meters: { cash: "-m", loyalty: "+s" },
      add: { fed_stalls: 1 },
      result: "You pay him, slowly and expensively. {okoro} finishes her pie and says nothing, which is how she disapproves."
    },
    right: {
      label: "Put him on her list.",
      meters: { cash: "+m", heat: "-s", loyalty: "-s" },
      add: { fed_trust: 1, wire_risk: 1 },
      result: "The shylock goes away for six years. Your debt goes with him. His nephew collects the rest of his book and is very curious about you."
    }
  },
  {
    id: "coop_the_wire",
    title: "The Wire",
    tags: ["law", "disputes"],
    when: { flags: { has: ["fed_contact"] }, count: { fed_trust: { min: 2 } } },
    weight: 20,
    cooldown: 16,
    speaker: "okoro",
    slots: { day: { pool: "day" } },
    background: "bg.night",
    text: "There's a sit-down on {day} at [[the linen plant|the bakery|the social club]], and {okoro} wants you to wear a wire to it. Tape, a battery, a microphone like [[a shirt button|a cufflink|a coat button|a tie pin|a collar stud]]. Wearing it betrays everyone at the table. [[Refusing|Saying no|Turning it down]] brings her heat back.",
    left: {
      label: "Refuse the wire.",
      meters: { heat: "+m", loyalty: "+s" },
      add: { fed_stalls: 1 },
      cast: { okoro: { bond: -1 } },
      result: "She packs it away without a word. She's good at not saying words. You hear all of them anyway."
    },
    right: {
      label: "Wear it.",
      meters: { heat: "-l", loyalty: "-m" },
      add: { fed_trust: 2, wire_risk: 2 },
      result: "You sweat through two undershirts. Everyone at the sit-down is very friendly. You'll hear their voices on a tape for the rest of your life."
    }
  },

  // ---- The cooperation route: risk ----
  {
    id: "coop_the_hug",
    title: "A Long Hug",
    tags: ["crew", "law"],
    when: { flags: { has: ["fed_contact"] }, count: { wire_risk: { min: 2 } } },
    weight: 29,
    maxPerRun: 1,
    speaker: "narrator",
    background: "bg.bakery",
    text: "{mazzeo} greets you at the bakery with a hug that lasts a second too long, and his hands move down your back like he is looking for [[his keys|a wallet|a wire]]. Shoving him off looks guilty. Laughing it off [[looks weak|looks soft|reads as weak]].",
    left: {
      label: "Shove him off.",
      meters: { respect: "+m", loyalty: "-s" },
      add: { wire_risk: 1 },
      result: "You shove him into a rack of rolls. That's what an innocent man would do. It's also exactly what a guilty one would do."
    },
    right: {
      label: "Laugh it off.",
      meters: { respect: "-m", loyalty: "+s" },
      result: "You laugh and ask if he wants to dance. The bakery laughs. {mazzeo} laughs last, and longest."
    }
  },
  {
    id: "coop_the_frisk",
    title: "Arms Up",
    tags: ["crew", "law"],
    when: { flags: { has: ["fed_contact"] }, count: { wire_risk: { min: 3 } } },
    weight: 32,
    maxPerRun: 1,
    speaker: "crumbs",
    slots: { day: { pool: "day" } },
    background: "bg.bakery",
    text: "{crumbs} has started frisking everyone who comes into the back room. Everyone. He frisked his own [[brother|nephew|brother-in-law]] on {day}. Now he holds up his hands to you. Lifting your arms [[costs face|costs you face|costs some face]]. Refusing tells [[the room|everyone|them all]] you have a reason.",
    left: {
      label: "Lift your arms.",
      meters: { loyalty: "+s", respect: "-m" },
      result: "You're clean today. You know which days you're clean. He pats you down slowly and says, “Okay,” like a man who wanted to be wrong."
    },
    right: {
      label: "Refuse to be frisked.",
      meters: { respect: "+m", loyalty: "-m" },
      add: { wire_risk: 1 },
      result: "He looks at you for a long time and puts his hands down. The back room goes quiet. Nobody else refuses, ever again."
    }
  },
  {
    id: "coop_cases_go_away",
    title: "Lucky",
    tags: ["crew", "law"],
    when: { flags: { has: ["fed_contact"] }, count: { wire_risk: { min: 4 } } },
    weight: 35,
    maxPerRun: 1,
    speaker: "crumbs",
    background: "bg.bakery",
    text: "{crumbs} has noticed that your cases keep going away. Two arrests, no charges, both times. “You got lucky,” he says. “Twice.” Blaming a lawyer [[costs money|costs cash|costs you money]]. Blaming {renzo} costs {renzo}.",
    left: {
      label: "Blame a good lawyer.",
      meters: { cash: "-m", loyalty: "-s" },
      result: "You pay {lindqvist} to say he did it, which costs more than if he had. {crumbs} nods. He goes on noticing."
    },
    right: {
      label: "Blame {renzo}.",
      meters: { loyalty: "+s", heat: "-s" },
      add: { wire_risk: -1 },
      cast: { renzo: { bond: -1, remember: "blamed_for_luck" } },
      result: "You say {renzo} has a friend downtown. {crumbs} believes it, because it's easier. {renzo} hears about it by Friday."
    }
  },

  // ---- The cooperation route: the ends ----
  {
    id: "coop_the_christening",
    title: "The Christening",
    tags: ["rituals", "law"],
    when: { flags: { has: ["fed_contact"] }, count: { wire_risk: { min: 5 } } },
    weight: 40,
    maxPerRun: 1,
    speaker: "narrator",
    background: "bg.church",
    text: "A christening, and a cake. Somebody behind you pats you on the back, and their hand stops, and stays. Walking out to call {okoro} ends your cover. Staying means hoping the hand found nothing.",
    left: {
      label: "Excuse yourself. Call {okoro}.",
      meters: { loyalty: "-xl", heat: "-m" },
      set: ["fed_pulled"],
      clear: ["fed_contact"],
      result: "You walk to the payphone in the vestibule without running. She has a car there in nine minutes. You've never been so grateful to see a Ford."
    },
    right: {
      label: "Stay and act normal.",
      meters: { loyalty: "+m", heat: "+s" },
      end: "burned",
      result: "You finish your cake. It's a very good cake. Nobody says anything. That's how you know."
    }
  },
  {
    id: "coop_the_stand",
    title: "The Stand",
    tags: ["law"],
    when: { any: [ { flags: { has: ["fed_pulled"] } },
                   { flags: { has: ["fed_contact"] }, count: { fed_trust: { min: 5 } } } ] },
    weight: 40,
    cooldown: 6,
    speaker: "okoro",
    background: "bg.precinct",
    text: "{okoro} has what she needs, nearly. The rest is you, in a courtroom, in a borrowed suit, saying it out loud with the people you said it about sitting twenty feet away. Testifying ends your old life. Stalling costs another season of heat.",
    left: {
      label: "Ask for more time.",
      meters: { heat: "+m", loyalty: "+s" },
      add: { fed_stalls: 1 },
      result: "She gives you another season. She says it's the last one, and she said that last season too."
    },
    right: {
      label: "Take the stand.",
      meters: { heat: "-xl", loyalty: "-xl" },
      end: "cooperating_witness",
      result: "You put your hand on the Bible. Across the room {crumbs} looks at you the whole time, as if he's memorizing you."
    }
  },
  {
    id: "coop_she_is_done",
    title: "Patience",
    tags: ["law"],
    when: { flags: { has: ["fed_contact"] }, count: { fed_stalls: { min: 4 } } },
    weight: 40,
    maxPerRun: 1,
    speaker: "okoro",
    background: "bg.office",
    text: "{okoro} has counted how many times you gave her nothing. She has the number written on an index card. She shows you the card, then your signature. Giving her everything ends your loyalty. Lying again ends her patience.",
    left: {
      label: "Give her everything now.",
      meters: { heat: "-m", loyalty: "-l" },
      add: { fed_trust: 2, wire_risk: 2, fed_stalls: -4 },
      result: "You talk for six hours in a motel room. She changes the tape four times. At the end she tears up the index card, and keeps the tapes."
    },
    right: {
      label: "Lie to her again.",
      meters: { heat: "+m", loyalty: "+s" },
      end: "dropped",
      result: "You lie to her, well. She listens to all of it and then says, gently, “Okay.” It's the last thing she ever says to you."
    }
  }
]);
