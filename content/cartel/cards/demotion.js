// Demotion (DESIGN.md 14.16). One called-in card per rank above Lookout, named by that
// rank's `demote` rule in pack.js: step down, or refuse and pay in the meters that are
// already low. Then two cards that demote directly, and cards for a life that has gone
// down a rank and is climbing again.
Game.pack("cartel").cards([

  // ---- Called in: one per rank ----
  {
    id: "demote_runner",
    kind: "demotion",
    title: "Back to the Roof",
    tags: ["crew", "orders"],
    speaker: "tavo",
    background: "bg.rooftop",
    text: "{tavo} says your packages come back light and late, and the drivers stopped waiting. He has a roof for you, with a chair. Handing over the keys costs your rank. Keeping them [[costs fear|costs you fear|costs some fear]] and loyalty.",
    left: {
      label: "Hand over the keys.",
      rank: "down",
      meters: { loyalty: "+s" },
      result: "You give {tavo} the keys. He gives you a radio and a bottle of water. The chair on the roof is still warm from the boy who had it."
    },
    right: {
      label: "Keep the keys.",
      meters: { fear: "-m", loyalty: "-m" },
      result: "You keep the keys. Nobody gives you a package to put in the truck, so you drive it around empty, which everybody notices."
    }
  },
  {
    id: "demote_lieutenant",
    kind: "demotion",
    title: "Someone Else's Route",
    tags: ["crew", "orders"],
    speaker: "evaristo",
    background: "bg.ranch",
    text: "{evaristo} says your drivers call him directly now. He has a young man from El Ancla for your route. Driving for him costs your rank. Refusing [[costs fear|costs you fear|costs some fear]] and loyalty, and the route anyway.",
    left: {
      label: "Drive for the young man.",
      rank: "down",
      meters: { loyalty: "+s" },
      result: "You drive for him. He calls you sir, in front of the others, and gives you the worst runs, privately. He's learning fast."
    },
    right: {
      label: "Refuse, keep the route.",
      meters: { fear: "-m", loyalty: "-m" },
      result: "You keep the route on paper. The trucks start going another way, and nobody at the ranch remembers to tell you which way."
    }
  },
  {
    id: "demote_plaza_boss",
    kind: "demotion",
    title: "The Plaza Changes Hands",
    tags: ["orders", "town"],
    speaker: "evaristo",
    background: "bg.ranch",
    text: "{evaristo} says the plaza pays, but not you: the envelopes go to someone else. Stepping down costs your rank. Finding out who [[costs loyalty|costs you loyalty|costs some loyalty]] and [[draws heat|brings heat|draws attention]].",
    left: {
      label: "Step down to a route.",
      rank: "down",
      meters: { fear: "-s" },
      result: "You hand over the plaza at a lunch, with a toast. You get a route and a truck. The new man pays for lunch, which is how you know."
    },
    right: {
      label: "Find out who.",
      meters: { fear: "-m", loyalty: "-m", heat: "+s" },
      result: "You find out who. It's three people, and they all have cousins. You keep the plaza, mostly, and stop going out at night."
    }
  },
  {
    id: "demote_patron",
    kind: "demotion",
    title: "A Dinner for Twelve",
    tags: ["orders", "rivals"],
    speaker: "partners",
    background: "bg.ranch",
    text: "The Partners dined without you. {ines} brings their letter, thanking you for your years and offering the plaza and a pension. Stepping down costs the chair. Staying [[costs fear|costs you fear|costs some fear]] and loyalty.",
    left: {
      label: "Step down to the plaza.",
      rank: "down",
      meters: { loyalty: "+s" },
      result: "You take the plaza and the view. The new patrón sends flowers. {ines} stays at the ranch, with the books, which is her right."
    },
    right: {
      label: "Stay in the chair.",
      meters: { fear: "-m", loyalty: "-m" },
      cast: { partners: { bond: -1 } },
      result: "You stay. The Partners send a second letter, shorter, in worse handwriting. Some of the families stop picking up the phone."
    }
  },

  // ---- Direct demotions ----
  {
    id: "dem_the_lost_truck",
    title: "The Lost Truck",
    tags: ["loads", "crew"],
    when: { rank: { min: "runner", max: "lieutenant" }, meters: { product: { max: 25 } } },
    weight: 8,
    maxPerRun: 1,
    speaker: "tavo",
    slots: { village: { pool: "village" } },
    background: "bg.road",
    text: "A truck you sent north is gone past {village}, driver and all. The Partners want a name: yours, or the driver's, who has [[four kids|a sick mother|a new baby]]. Blaming him [[costs loyalty|costs you loyalty|costs some loyalty]]. Taking it costs your rank.",
    left: {
      label: "Blame the driver.",
      meters: { fear: "+m", loyalty: "-m" },
      result: "{tavo} gives them the driver's name. Nobody ever finds the driver, so there's nobody to ask what he thinks of it."
    },
    right: {
      label: "Take the blame yourself.",
      rank: "down",
      meters: { loyalty: "+m", fear: "-m" },
      cast: { tavo: { bond: 1 } },
      result: "You go down a step for a truck you never saw. The driver's family hears about it. His wife brings you a chicken, every Christmas."
    }
  },
  {
    id: "dem_the_sick_wife",
    title: "Time at Home",
    tags: ["home"],
    when: { rank: { min: "plaza_boss" }, cast: { marisol: { status: "active" } } },
    weight: 8,
    maxPerRun: 1,
    speaker: "marisol",
    background: "bg.clinic",
    text: "{marisol} is sick, the slow kind, with a specialist in the capital [[every month|every other week|Tuesdays and Fridays]] for a year. A driver costs her loyalty. Going yourself costs your rank and product.",
    left: {
      label: "Send her with a driver.",
      meters: { fear: "+s", loyalty: "-s", product: "+m" },
      cast: { marisol: { bond: -1 } },
      result: "The driver is very kind to her. She tells you so, often, in detail, as if you should take notes."
    },
    right: {
      label: "Step down and go with her.",
      rank: "down",
      meters: { loyalty: "+m", product: "-m" },
      cast: { marisol: { bond: 1 } },
      result: "You step down a rank and sit in a lot of waiting rooms. You read every magazine in them. She gets better, slowly, and holds your hand on the bus."
    }
  },

  // ---- After a demotion ----
  {
    id: "dem_after_the_corner",
    title: "The Old Corner",
    tags: ["town", "crew"],
    when: { flags: { has: ["demoted"] } },
    maxPerRun: 1,
    speaker: "kid",
    slots: { kid: { person: "kid" } },
    background: "bg.street",
    text: "{kid}, who used to bring you sodas, has your old job now, and {kid.he} is better at it. {kid.he|cap} asks whether you want a soda. {kid.he|cap} means it kindly, which is worse.",
    left: {
      label: "Send {kid.him} back to work.",
      meters: { fear: "+s", loyalty: "-m" },
      result: "{kid.he|cap} gets back to work, fast, and looks at you the way you used to look at the people above you. You remember that look."
    },
    right: {
      label: "Take the soda.",
      meters: { loyalty: "+m", fear: "-s" },
      result: "You drink it together on the curb. {kid.he|cap} tells you who's moving where. Half of it is new to you, which tells you something."
    }
  },
  {
    id: "dem_after_tavo",
    title: "No Hard Feelings",
    tags: ["crew"],
    when: { flags: { has: ["demoted"] }, cast: { tavo: { status: "active" } } },
    maxPerRun: 1,
    speaker: "tavo",
    background: "bg.cantina",
    text: "{tavo} buys you a beer and says no hard feelings, three times. He wants to know who you're angry with. Blaming yourself [[costs fear|costs you fear|costs some fear]]. Silence [[costs loyalty|costs you loyalty|costs some loyalty]].",
    left: {
      label: "Say you're angry at yourself.",
      meters: { loyalty: "+m", fear: "-s" },
      cast: { tavo: { bond: 1 } },
      result: "He relaxes, and buys a second round. He says you'll be back up by summer. He says it like a man who will help."
    },
    right: {
      label: "Say nothing. Drink the beer.",
      meters: { fear: "+m", loyalty: "-s" },
      result: "You drink it slowly and say nothing. {tavo} pays and leaves a big tip. Next week he puts a man near you, to keep you company."
    }
  },
  {
    id: "dem_after_the_town",
    title: "The Town Notices",
    tags: ["town", "home"],
    when: { flags: { has: ["demoted"] } },
    maxPerRun: 1,
    speaker: "narrator",
    background: "bg.street",
    text: "The man at the [[pharmacy|bakery|gas station]] stopped your discount, and the bus stop talks about you louder. Paying full price [[costs product|costs you product|costs some product]]. Demanding it [[draws heat|brings heat|draws attention]].",
    left: {
      label: "Pay full price, politely.",
      meters: { loyalty: "+s", product: "-m", heat: "-s" },
      result: "You pay full price for a year. The man at the counter starts saying good morning again in about June, quietly, when nobody is in line."
    },
    right: {
      label: "Demand the discount.",
      meters: { fear: "+s", heat: "+s", product: "+m" },
      result: "He remembers the discount. He also remembers to tell his brother-in-law, who's a cop in the next town over, and who writes things down."
    }
  },
  {
    id: "dem_after_ines",
    title: "The Ledger Line",
    tags: ["money", "orders"],
    when: { flags: { has: ["demoted"] }, cast: { ines: { status: "active" } } },
    maxPerRun: 1,
    speaker: "ines",
    background: "bg.office",
    text: "{ines} shows your ledger line, moved down between [[a tire seller|the bus company|a dentist]] and the pool man. Saying you like it [[costs fear|costs you fear|costs some fear]]. Asking how to climb back [[costs product|costs you product|costs some product]].",
    left: {
      label: "Say you like it down here.",
      meters: { fear: "-s", heat: "-s", product: "+m" },
      result: "She laughs, once. “Nobody likes it down there,” she says. “But it's quieter.” It is. You sleep better, for a while."
    },
    right: {
      label: "Ask how to move back up.",
      meters: { loyalty: "+m", product: "-m" },
      cast: { ines: { bond: 1 } },
      result: "She tells you, in three steps, with numbers. The numbers aren't kind. She writes them on a napkin, which you keep."
    }
  },
  {
    id: "dem_after_the_climb",
    title: "The Second Climb",
    tags: ["crew", "orders"],
    when: { flags: { has: ["demoted"] }, turn: { min: 10 } },
    maxPerRun: 1,
    speaker: "narrator",
    background: "bg.night",
    text: "The second climb is slower. The young ones who passed you on the way down wait to see what you'll do. Reminding them [[draws heat|brings heat|draws attention]]. Leaving them be [[costs fear|costs you fear|costs some fear]].",
    left: {
      label: "Remind them who you were.",
      meters: { fear: "+m", heat: "+m" },
      result: "You remind one of them, in public, at the market. The others hear about it by lunch. The climb goes a little faster after that."
    },
    right: {
      label: "Leave the young ones be.",
      meters: { loyalty: "+m", fear: "-s", heat: "-m" },
      result: "You leave them be. Some of them come to you for advice, later, when they're going down. You give it, for free, which surprises them."
    }
  }
]);
