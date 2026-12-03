// Arc: the agent (DESIGN.md 22.5 and 7.3). Special Agent Dana Whitcomb of the American
// agency is patient, funny, and the cooperation route. First contact, a photograph, the
// offer; then either a war with her, or a life of feeding her that ends in one of three ways:
// Burned on the Coast, Protected Witness, or Left at the Border.
// Counters: whit_trust (what she has from you), wire_risk (how close the Company is),
// whit_stalls (how long you have been giving her nothing).
Game.pack("cartel").cards([

  // ---- First contact ----
  {
    id: "whit_the_card",
    title: "A Business Card",
    arc: "whitcomb",
    tags: ["law"],
    when: { rank: { min: "runner" }, turn: { min: 6 }, cast: { whitcomb: { status: "absent" } } },
    weight: 30,
    maxPerRun: 1,
    speaker: "whitcomb",
    background: "bg.cantina",
    text: "A tall American woman [[orders in perfect Spanish|steals one of your fries]] at your table and slides over a card: {whitcomb}, of the American agency. Tearing it up [[draws heat|brings heat|draws attention]]. Keeping it [[costs loyalty|costs you loyalty|costs some loyalty]], if anyone sees.",
    left: {
      label: "Tear it up in front of her.",
      meters: { fear: "+s", heat: "+s" },
      set: ["arc_whit_cold"],
      cast: { whitcomb: { status: "active", bond: -1 } },
      result: "She watches you tear it into eight pieces, then hands you another. “I have a box of them,” she says. “It's a government box.”"
    },
    right: {
      label: "Keep the card.",
      meters: { heat: "+s", loyalty: "-s" },
      set: ["whit_card"],
      cast: { whitcomb: { status: "active" } },
      result: "You fold it into your boot, under the insole. She pays for your lunch on the way out, [[which is worse|loudly|with a large tip]]."
    }
  },
  {
    id: "whit_the_photo",
    title: "Tuesdays",
    arc: "whitcomb",
    tags: ["law", "rivals"],
    when: { any: [ { flags: { has: ["whit_card"] } }, { flags: { has: ["arc_whit_cold"] } } ],
            flags: { lacks: ["arc_whit_photo"] } },
    weight: 50,
    maxPerRun: 1,
    speaker: "whitcomb",
    background: "bg.street",
    text: "{whitcomb} gets into your truck at a light [[on Calle Real|by the fish market|outside the church]] with a photo of you and {ruelas}. “He sells you to us too.” Driving her to the navy [[draws heat|brings heat|draws attention]]. Asking what she wants [[costs loyalty|costs you loyalty|costs some loyalty]].",
    left: {
      label: "Drive her to the navy base.",
      meters: { fear: "+s", heat: "+m" },
      set: ["arc_whit_photo"],
      result: "You drive her straight to the base gate. She thanks you for the ride, gets out, and walks in. The sentry salutes her. That's worse than anything she said."
    },
    right: {
      label: "Ask what she wants.",
      meters: { heat: "+s", loyalty: "-m" },
      set: ["arc_whit_photo"],
      result: "“Everything,” she says, “eventually. Today, coffee.” She gets out at the next light and waves at you through the window like an aunt."
    }
  },
  {
    id: "whit_the_squeeze",
    title: "The Squeeze",
    arc: "whitcomb",
    tags: ["law"],
    when: { flags: { has: ["arc_whit_photo"], lacks: ["arc_whit_gave", "whit_contact", "arc_whit_war"] } },
    weight: 50,
    maxPerRun: 1,
    speaker: "whitcomb",
    background: "bg.office",
    text: "{whitcomb} has [[your cousin|your driver|your brother-in-law]] at the federal building on [[a gun charge|a currency charge|a charge that could go either way]]. It could go away, for a [[favor|small favor|very small favor]]. A favor [[costs loyalty|costs you loyalty|costs some loyalty]]. A lawyer [[costs product|costs you product|costs some product]].",
    left: {
      label: "Give her something small.",
      meters: { heat: "-m", loyalty: "-m", product: "+m" },
      set: ["arc_whit_gave"],
      add: { style_quiet: 1 },
      result: "You give her the location of a boat that was going to be seized anyway. The room is empty by dark. {whitcomb} sends a thank-you card, unsigned."
    },
    right: {
      label: "Pay a lawyer instead.",
      meters: { product: "-m", heat: "+s" },
      set: ["arc_whit_gave"],
      result: "The lawyer gets the charge reduced. {whitcomb} congratulates you on your lawyer. She says she'll see you soon, as if it were good news."
    }
  },
  {
    id: "whit_the_offer",
    title: "The Offer",
    arc: "whitcomb",
    tags: ["law", "orders"],
    when: { flags: { has: ["arc_whit_gave"], lacks: ["whit_contact", "arc_whit_war"] } },
    weight: 60,
    maxPerRun: 1,
    speaker: "whitcomb",
    background: "bg.beach",
    text: "{whitcomb} walks the beach with you at [[dawn|low tide|sunset]]. Work for her, and get a new name up north and [[a lawn|a dog|snow]]. Saying no draws a case and heat. Yes [[costs loyalty|costs you loyalty|costs some loyalty]] to everyone you know.",
    left: {
      label: "Tell her no.",
      meters: { fear: "+s", heat: "+m" },
      set: ["arc_whit_war"],
      result: "“Okay,” she says, and means it, which is the frightening part. She puts her shoes back on to walk away."
    },
    right: {
      label: "Say yes.",
      meters: { heat: "-l", loyalty: "-m" },
      set: ["whit_contact"],
      add: { whit_trust: 1 },
      result: "She shakes your hand and gives you a pager number that only she knows. “Welcome to the worst job you'll ever have,” she says. She's right."
    }
  },

  // ---- War ----
  {
    id: "whit_the_seizure",
    title: "Two Tons",
    arc: "whitcomb",
    tags: ["law", "loads"],
    when: { flags: { has: ["arc_whit_war"] } },
    weight: 30,
    maxPerRun: 1,
    speaker: "narrator",
    background: "bg.docks",
    text: "The navy seizes [[two tons|a whole freighter|three boats]] of yours, with {whitcomb} on the dock in [[a windbreaker with three letters|sunglasses]]. Taking the loss [[costs product|costs you product|costs some product]]. Hunting the leak [[draws heat|brings heat|draws attention]].",
    left: {
      label: "Take the loss quietly.",
      meters: { product: "-l", fear: "-s", heat: "-m" },
      result: "You eat the loss. The Partners ask about it at dinner, politely. {whitcomb} sends you a postcard of the dock."
    },
    right: {
      label: "Find out who talked.",
      meters: { fear: "+m", heat: "+m", loyalty: "-s" },
      add: { style_violent: 1 },
      result: "You find a deckhand who talked. You deal with him. {whitcomb} adds him to a file she keeps, which is getting long."
    }
  },
  {
    id: "whit_personal",
    title: "Her Day Off",
    arc: "whitcomb",
    tags: ["law", "home"],
    when: { flags: { has: ["arc_whit_war"] }, turn: { min: 16 } },
    weight: 30,
    maxPerRun: 1,
    speaker: "whitcomb",
    background: "bg.beach",
    text: "You see {whitcomb} on the beach on [[a Sunday|a holiday]] with [[a little boy|two kids|her husband]], in a terrible hat. Your men in the truck see too. Waving at the kids [[draws heat|brings heat|draws attention]]. Driving on [[costs fear|costs you fear|costs some fear]].",
    left: {
      label: "Wave at the kids.",
      meters: { fear: "+m", heat: "+s" },
      result: "You wave. The kids wave back. {whitcomb} doesn't. By Wednesday her family is on a plane north, and she has three more agents."
    },
    right: {
      label: "Drive on. Leave her be.",
      meters: { fear: "-m", loyalty: "+s", heat: "-s" },
      result: "You drive on. On Monday a card arrives at your mother's house: “Thank you for the drive.” Nothing else."
    }
  },

  // ---- Cooperation ----
  {
    id: "coop_the_books",
    title: "Copies",
    arc: "whitcomb",
    tags: ["law", "money"],
    when: { flags: { has: ["whit_contact"] } },
    weight: 30,
    maxPerRun: 1,
    speaker: "whitcomb",
    background: "bg.office",
    text: "{whitcomb} wants copies of {ines}'s ledgers, [[one month|the bank pages|the navy pages]] to start. {ines} keeps them in [[a safe|her car|a shoebox]], and knows how they sit. Copying [[costs loyalty|costs you loyalty|costs some loyalty]] if she notices. Stalling [[draws heat|brings heat|draws attention]].",
    left: {
      label: "Stall Whitcomb.",
      meters: { loyalty: "+s", heat: "+m" },
      add: { whit_stalls: 1 },
      result: "You tell {whitcomb} the ledgers aren't where you thought. She says that's fine, in a voice that writes it down."
    },
    right: {
      label: "Copy the pages.",
      meters: { heat: "-m", loyalty: "-m" },
      add: { whit_trust: 1, wire_risk: 1 },
      result: "You copy twelve pages at a stationery shop [[in another town|at closing time|while the owner is at lunch]]. Every page is put back exactly. {ines} looks at the shoebox a long time on Monday."
    }
  },
  {
    id: "coop_feed_the_tailor",
    title: "Feed Her the Tailor",
    arc: "whitcomb",
    tags: ["law", "rivals"],
    when: { flags: { has: ["whit_contact"] } },
    weight: 30,
    maxPerRun: 1,
    speaker: "whitcomb",
    background: "bg.cantina",
    text: "You could give {whitcomb} the Tailor instead of your own people: [[a warehouse|a boat schedule|a cash house]] on his side of the river. She'd be grateful for [[a week|a month|ten days]]. Giving her the Tailor [[costs loyalty|costs you loyalty|costs some loyalty]]. Giving nothing [[draws heat|brings heat|draws the heat]].",
    left: {
      label: "Give her the Tailor's boat.",
      meters: { heat: "-m", fear: "+s", loyalty: "-m" },
      add: { whit_trust: 1, wire_risk: 1 },
      result: "The navy takes the Tailor's boat at sea. Both your bosses are pleased. One of them knows why."
    },
    right: {
      label: "Give her nothing this month.",
      meters: { loyalty: "+m", heat: "+m" },
      add: { whit_stalls: 1 },
      result: "{whitcomb} pages you four times, then stops. The silence is louder than the pager."
    }
  },
  {
    id: "coop_the_wire",
    title: "The Wire",
    arc: "whitcomb",
    tags: ["law", "orders"],
    when: { flags: { has: ["whit_contact"] }, count: { whit_trust: { min: 2 } } },
    weight: 40,
    maxPerRun: 1,
    speaker: "whitcomb",
    background: "bg.office",
    text: "{whitcomb} wants you wired at the ranch meeting [[on Sunday|after the feast day|next week]], the mic sewn into [[a belt|a collar|a rosary]]. Wearing it [[costs fear|costs you fear|costs some fear]], and could cost your life. Refusing [[draws heat|brings heat|draws attention]].",
    left: {
      label: "Wear it.",
      meters: { heat: "-l", fear: "-m" },
      add: { whit_trust: 1, wire_risk: 1 },
      result: "You sweat through the whole meeting. {evaristo} talks about the weather, and his grandchildren, and a boat that will leave on Friday."
    },
    right: {
      label: "Refuse the wire.",
      meters: { loyalty: "+m", heat: "+m" },
      add: { whit_stalls: 1 },
      result: "She doesn't argue. She just writes the date of the meeting on her hand, which is how you know she'll find another way in."
    }
  },
  {
    id: "coop_the_hug",
    title: "The Hug",
    arc: "whitcomb",
    tags: ["crew", "law"],
    when: { flags: { has: ["whit_contact"] }, count: { wire_risk: { min: 2 } } },
    weight: 50,
    maxPerRun: 1,
    speaker: "tavo",
    background: "bg.cantina",
    text: "{tavo} hugs you at [[a wedding|a christening|the cantina]] and holds on too long, his hands flat on your back, [[like a tailor measuring|like a man patting for a wallet]]. Hugging back hard [[costs fear|costs you fear|costs some fear]]. Pulling away [[costs loyalty|costs you loyalty|costs some loyalty]].",
    left: {
      label: "Hug him back. Hard.",
      meters: { loyalty: "+m", fear: "-m" },
      result: "You hug him back until he lets go. He laughs and says you've gotten soft. He orders you a drink. He watches you drink it."
    },
    right: {
      label: "Pull away from the hug.",
      meters: { loyalty: "-m", fear: "+m" },
      add: { wire_risk: 1 },
      result: "You step back and straighten your shirt. {tavo} smiles, and says nothing, and pays for nothing all night."
    }
  },
  {
    id: "coop_the_frisk",
    title: "Arms Up",
    arc: "whitcomb",
    tags: ["crew", "law"],
    when: { flags: { has: ["whit_contact"] }, count: { wire_risk: { min: 3 } } },
    weight: 60,
    maxPerRun: 1,
    speaker: "narrator",
    background: "bg.ranch",
    text: "At the ranch gate a stranger frisks everyone, [[even the priest|even the Partners]]. You're [[sixth|fourth|eighth]] in line, wired. Raising your arms risks everything. Faking a heart attack [[costs fear|costs you fear|costs some fear]].",
    left: {
      label: "Raise your arms.",
      meters: { fear: "+m", heat: "+m" },
      add: { wire_risk: 1 },
      result: "He pats your ribs, your back, your legs, and stops just above the belt, because the man behind you sneezes. He moves on."
    },
    right: {
      label: "Fake a heart attack.",
      meters: { fear: "-l", heat: "+s" },
      result: "You go down in the dust holding your chest. They put you in the back of a truck and drive you to the clinic. Nobody frisks a man having a heart attack. Yet."
    }
  },
  {
    id: "coop_pull_me_out",
    title: "Pull Me Out",
    arc: "whitcomb",
    tags: ["law"],
    when: { flags: { has: ["whit_contact"] }, count: { wire_risk: { min: 2 } } },
    weight: 50,
    maxPerRun: 1,
    speaker: "whitcomb",
    background: "bg.night",
    text: "Your mother's house has been watched [[three nights|since Sunday]], not by {whitcomb}'s people. She calls: “Say the word and you're out tonight.” Leaving costs every loyalty you have. Staying [[draws heat|brings heat|draws attention]].",
    left: {
      label: "Get out tonight.",
      meters: { loyalty: "-l", heat: "-l" },
      set: ["whit_pulled"],
      result: "A van, a plane, a room with no windows in a country with snow. {whitcomb} brings you a coffee and a stack of paper. “Now,” she says, “we start.”"
    },
    right: {
      label: "Stay one more week.",
      meters: { fear: "+s", heat: "+m" },
      end: "burned_on_the_coast",
      result: "One more week."
    }
  },
  {
    id: "coop_the_stand",
    title: "The Stand",
    arc: "whitcomb",
    tags: ["law", "orders"],
    when: { flags: { has: ["whit_pulled"] } },
    weight: 90,
    maxPerRun: 1,
    speaker: "whitcomb",
    background: "bg.office",
    text: "A courtroom up north: {evaristo}'s lawyers, {ines}'s, and [[eleven|nine|twelve]] more, in good suits. {whitcomb} sits behind you. Testifying costs every loyalty. Forgetting brings all the heat.",
    left: {
      label: "Testify.",
      meters: { loyalty: "-xl", heat: "-l" },
      end: "protected_witness",
      result: "You tell them everything, in order, for a week and a half."
    },
    right: {
      label: "Say you remember nothing.",
      meters: { loyalty: "+m", heat: "+xl" },
      end: "left_at_the_border",
      result: "You say you remember nothing. {whitcomb} gets up and leaves the courtroom before the judge has finished asking."
    }
  },
  {
    id: "coop_she_is_done",
    title: "She Is Done",
    arc: "whitcomb",
    tags: ["law"],
    when: { flags: { has: ["whit_contact"], lacks: ["whit_pulled"] }, count: { whit_stalls: { min: 2 } } },
    weight: 70,
    maxPerRun: 1,
    speaker: "whitcomb",
    background: "bg.road",
    text: "{whitcomb} pulls you over [[in a borrowed police car|in a rental car]]. Three months of nothing. “I liked you. That's not how this works.” A real name [[costs loyalty|costs you loyalty|costs some loyalty]]. Asking what's next brings all the heat.",
    left: {
      label: "Give her a real name.",
      meters: { loyalty: "-l", heat: "-m" },
      add: { whit_trust: 2 },
      result: "You give her a name that matters. She closes her notebook and says, “Okay. Okay.” Then she lets you drive home first."
    },
    right: {
      label: "Ask her what she'll do.",
      meters: { fear: "+s", heat: "+xl" },
      end: "left_at_the_border",
      result: "She tells you."
    }
  }
]);
