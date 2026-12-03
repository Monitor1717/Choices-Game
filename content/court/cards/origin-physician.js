// The Physician's own cards (DESIGN.md 25.4). Pulses, powders, secrets of the body, and
// what the court asks a doctor for after dark. A powder sold to the wrong lady leads to
// The Wrong Dose; losing your name leads to The Quack.
Game.pack("court").cards([

  {
    id: "phys_the_gout_book",
    title: "The Household Book",
    tags: ["medicine", "rivals"],
    when: { origin: "physician", flags: { has: ["phys_wrote_gout"] }, since: { phys_wrote_gout: { min: 4 } } },
    weight: 50,
    maxPerRun: 1,
    speaker: "steward",
    slots: { steward: { person: "lord" } },
    background: "bg.kitchen",
    text: "{steward}, auditing the Household books, finds that your gout patient bought a remarkable amount of mercury. Correcting the book costs you the lord. Defending it costs the auditor's trust in every entry.",
    left: {
      label: "Correct the book.",
      meters: { repute: "+m", allies: "-m" },
      result: "You write the truth in the margin, small. The lord hears within a day and tells everyone you're a gossip with a lancet."
    },
    right: {
      label: "Defend your entry.",
      meters: { allies: "+s", repute: "-m" },
      result: "You explain mercury's many uses for the feet. {steward.first} writes down everything you say, and reads it back to you, slowly."
    }
  },
  {
    id: "phys_the_morrow_remedy",
    title: "The Morrow Remedy",
    tags: ["medicine", "morrow"],
    when: { origin: "physician", turn: { min: 4 } },
    weight: 30,
    maxPerRun: 1,
    speaker: "narrator",
    slots: { doc: { person: "morrow" } },
    background: "bg.chamber",
    text: "{doc}, a Morrow physician, sends you a new bark for fevers that works, he says, nine times in ten. Using it on the court risks the tenth time. Refusing it costs you a cure, and the next fever patient.",
    left: {
      label: "Try the bark on the court.",
      meters: { repute: "+l", grace: "-m" },
      set: ["phys_bark"],
      result: "The first three fevers break in a night. You're the most fashionable physician in Ardell by spring. Everyone wants bark now."
    },
    right: {
      label: "Stick with bleeding.",
      meters: { grace: "+m", repute: "-l" },
      result: "You bleed the fevers as your master did. Most of them recover anyway. {doc.first}'s bark cures a duke in Morrow instead."
    }
  },
  {
    id: "phys_the_tenth_time",
    title: "The Tenth Time",
    tags: ["medicine", "ansel"],
    when: { origin: "physician", flags: { has: ["phys_bark"] }, since: { phys_bark: { min: 4 } } },
    weight: 80,
    maxPerRun: 1,
    speaker: "narrator",
    background: "bg.chamber",
    text: "{ansel} has a fever and wants the Morrow bark, everyone's had it. This is a bad fever. The bark might fail. Giving it costs you everything if it does. Refusing it costs you the Prince's temper while he burns.",
    left: {
      label: "Give him the bark.",
      meters: { allies: "+l", grace: "-l" },
      cast: { ansel: { bond: 1 } },
      result: "He sweats for two nights and wakes on the third asking for beef. {queen|cap} sends you a ring. You sleep for a day."
    },
    right: {
      label: "Bleed him instead.",
      meters: { grace: "+l", allies: "-l" },
      cast: { ansel: { bond: -1 } },
      result: "He recovers, slowly, and pale. He tells everyone the Morrow bark would have cured him in a night, and that you're old-fashioned."
    }
  },
  {
    id: "phys_the_sleeping_draught",
    title: "Something to Help Him Sleep",
    tags: ["medicine", "poison"],
    when: { origin: "physician", turn: { min: 6 } },
    weight: 30,
    maxPerRun: 1,
    speaker: "lady",
    slots: { lady: { person: "lady" }, sum: { pool: "sum", tags: ["small"] } },
    background: "bg.night",
    text: "{lady} offers {sum} for a powder to help her husband sleep, and doesn't say for how long. Selling it is easy money with your name on it. Refusing costs the money, and a lady who knows what you suspect.",
    left: {
      label: "Sell her a mild powder.",
      meters: { purse: "+m", repute: "-s" },
      set: ["phys_powder"],
      result: "You mix the mildest powder you have, with a sour taste a husband would notice. {lady.first} pays without counting."
    },
    right: {
      label: "Refuse and say nothing.",
      meters: { repute: "+s", allies: "-m" },
      result: "{lady.first} smiles and says she'll find someone less fussy. Her husband dies in the spring, of the fish, they say."
    }
  },
  {
    id: "phys_the_dead_husband",
    title: "The Husband",
    tags: ["medicine", "poison"],
    when: { origin: "physician", flags: { has: ["phys_powder"] }, since: { phys_powder: { min: 4 } } },
    weight: 80,
    maxPerRun: 1,
    speaker: "varga",
    background: "bg.prison",
    text: "The husband is dead, and the lady has told {varga} the powder came from you, which is true. The powder was harmless. Proving it means tasting it, before the Guard. Refusing means the Guard decides what was in it.",
    left: {
      label: "Taste your own powder.",
      meters: { repute: "+m", grace: "-m" },
      result: "You swallow a spoonful in front of {varga} and wait an hour, very still. Nothing happens. She lets you go, and keeps the jar."
    },
    right: {
      label: "Refuse to taste it.",
      meters: { allies: "-m", grace: "+s" },
      end: "the_wrong_dose",
      result: "{varga} writes down that you refused."
    }
  },
  {
    id: "phys_the_apothecary",
    title: "The Apothecary's Share",
    tags: ["medicine", "money"],
    when: { origin: "physician", turn: { min: 3 } },
    weight: 30,
    maxPerRun: 1,
    speaker: "apo",
    slots: { apo: { person: "merchant" }, town: { pool: "town" } },
    background: "bg.town",
    text: "{apo}, an apothecary in {town}, offers you a fifth of every remedy you send to {apo.his} shop. Taking it makes you rich and every prescription suspect. Refusing costs the share, and {apo.first}'s goodwill.",
    left: {
      label: "Take the apothecary's fifth.",
      meters: { purse: "+m", allies: "-s" },
      add: { style_greedy: 1 },
      result: "The court takes a great deal of syrup that year. You buy a carriage. {apo.first} buys two."
    },
    right: {
      label: "Prescribe from any shop.",
      meters: { repute: "+s", allies: "-s" },
      result: "{apo.first} tells the other apothecaries you're difficult. Your remedies take twice as long to arrive."
    }
  },
  {
    id: "phys_the_gallows_body",
    title: "The Body from the Gallows",
    tags: ["medicine", "chapel"],
    when: { origin: "physician", turn: { min: 5 } },
    weight: 30,
    maxPerRun: 1,
    speaker: "hale",
    slots: { dead: { person: "lord" } },
    background: "bg.chapel",
    text: "You've bought the body of {dead}, a hanged [[forger|thief|highwayman]], to study, and {hale} has heard. Burying it costs you what you'd learn. Keeping it costs you the Bishop, who preaches to the Queen every Sunday.",
    left: {
      label: "Give the body to the Church.",
      meters: { grace: "+s", repute: "-m" },
      cast: { hale: { bond: 1 } },
      result: "{hale} buries him with a short prayer. You never learn what you wanted to know about the liver."
    },
    right: {
      label: "Keep it and study.",
      meters: { repute: "+m", grace: "-m" },
      cast: { hale: { bond: -1 } },
      result: "You learn a great deal in a cold cellar over three nights. {hale} preaches about grave robbers, and looks at your pew."
    }
  },
  {
    id: "phys_the_secret_illness",
    title: "What the Queen Has",
    tags: ["medicine", "queen"],
    when: { origin: "physician", turn: { min: 8 } },
    weight: 30,
    maxPerRun: 1,
    speaker: "vell",
    background: "bg.council",
    text: "{vell} asks you, as a friend, how long the Queen has. He means to plan. Telling him costs you her confidence if she finds out. Refusing costs you the Chancellor's friendship, and he can find another doctor.",
    left: {
      label: "Tell Vell what you know.",
      meters: { allies: "+m", grace: "-m" },
      cast: { vell: { bond: 1 } },
      result: "You tell him: years, with care. He thanks you and begins visiting {ansel} on Tuesdays. The Queen notices the Tuesdays."
    },
    right: {
      label: "Say it's the Queen's secret.",
      meters: { grace: "+m", allies: "-m" },
      cast: { vell: { bond: -1 } },
      result: "{vell} thanks you the way a man thanks a tooth-drawer. He starts consulting a younger doctor about his own gout."
    }
  }
]);
