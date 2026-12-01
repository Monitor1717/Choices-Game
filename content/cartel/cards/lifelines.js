// Lifelines (DESIGN.md 7.5 and 14.7). Each cancels one meter ending, once per run,
// at most 2 per run. Both choices pull the meter back by at least l, and both cost
// something. The engine shows the first one in pack order whose when passes.
Game.pack("cartel").cards([

  {
    id: "life_chemist_second_lab",
    kind: "lifeline",
    title: "The Other Shed",
    intercepts: { meter: "heat", edge: "max" },
    when: { origin: "chemist", flags: { has: ["chemist_second_lab"] } },
    speaker: "narrator",
    background: "bg.night",
    text: "A friend at the clinic calls at midnight: the federal police have a warrant for the back room and they're coming at dawn. They don't know about the chicken farm inland. Nobody knows about the chicken farm.",
    left: {
      label: "Burn the back room tonight.",
      meters: { heat: "-l", product: "-xl" },
      result: "You pour out a year's work and light it. At dawn the police photograph a burned shed and a very surprised landlord."
    },
    right: {
      label: "Leave them a rival's lab.",
      meters: { heat: "-l", loyalty: "-l", fear: "+s" },
      result: "An anonymous call sends the police to someone else's shed. It's a fine raid. The Company wonders, quietly, how you knew."
    }
  },
  {
    id: "life_the_lawyer",
    kind: "lifeline",
    title: "Three in the Morning",
    intercepts: { meter: "heat", edge: "max" },
    when: { flags: { has: ["cartel_has_lawyer"] } },
    speaker: "narrator",
    background: "bg.office",
    text: "The extradition papers are signed and the helicopter is fueled. Your lawyer has known since [[Tuesday|midnight|yesterday]], because you pay [[to know things early|a retainer|every month]]. There's a judge in the capital who owes [[a favor|money|a lot]].",
    left: {
      label: "Pay the judge.",
      meters: { heat: "-l", product: "-xl" },
      result: "A judge in the capital finds a typing error in the request. The helicopter flies over the ranch, and keeps going."
    },
    right: {
      label: "Plead to a small charge.",
      meters: { heat: "-l", fear: "-m", product: "-s" },
      result: "You plead to carrying an unlicensed pistol in 1987. Six months, served at home. Everybody on the coast hears you pleaded."
    }
  },
  {
    id: "life_ines_loan",
    kind: "lifeline",
    title: "Family Rate",
    intercepts: { meter: "product", edge: "min" },
    when: { cast: { ines: { status: "active", bond: { min: 1 } } } },
    speaker: "ines",
    background: "bg.office",
    text: "The load is gone and the Company wants to know where. {ines} finds you first. She has [[already moved some numbers|a ledger open|a pencil behind her ear]]. “I can make this look like weather,” she says. “Weather is expensive.”",
    left: {
      label: "Let her move the numbers.",
      meters: { product: "+l", loyalty: "-m" },
      cast: { ines: { bond: -1 } },
      result: "The missing load becomes a storm off Barra Chica. You owe {ines} now, and she doesn't write that down anywhere, which is worse."
    },
    right: {
      label: "Sell the house to cover it.",
      meters: { product: "+l", fear: "-m", heat: "+s" },
      result: "You sell your house to a man from the capital for cash, and pay the Company in full. You sleep at your mother's for a year."
    }
  },
  {
    id: "life_tavo_vouches",
    kind: "lifeline",
    title: "Tavo Vouches",
    intercepts: { meter: "loyalty", edge: "min" },
    when: { cast: { tavo: { status: "active", bond: { min: 2 } } } },
    speaker: "tavo",
    background: "bg.ranch",
    text: "The Company has decided about you, and {tavo} has heard. He drives up to the ranch [[in his good shirt|with a bottle|without calling first]] and says your name to people who didn't want to hear it again.",
    left: {
      label: "Let him vouch.",
      meters: { loyalty: "+l", fear: "-m" },
      cast: { tavo: { bond: -1 } },
      result: "It works. {tavo} has spent everything he had upstairs on you. He tells you so, once, and never mentions it again."
    },
    right: {
      label: "Go up there yourself.",
      meters: { loyalty: "+l", product: "-m", heat: "+s" },
      result: "You go up with {tavo}, and an envelope, and an apology. They accept the envelope. They'll think about the apology."
    }
  },
  {
    id: "life_anselmo_sanctuary",
    kind: "lifeline",
    title: "Sanctuary",
    intercepts: { meter: "fear", edge: "min" },
    when: { cast: { anselmo: { status: "active", bond: { min: 1 } } } },
    speaker: "anselmo",
    background: "bg.church",
    text: "The men who think you're soft are coming tonight. {anselmo} [[opens the sacristy|unlocks the bell tower|lights every candle in the church]] and says you can stay as long as you like. “Even they still come to Mass,” he says.",
    left: {
      label: "Hide in the church.",
      meters: { fear: "+l", loyalty: "-m" },
      result: "You spend three days in the bell tower. The men come to Mass on Sunday, see you in the front pew, and decide you aren't worth the sin."
    },
    right: {
      label: "Stand on the church steps.",
      meters: { fear: "+l", heat: "+m" },
      add: { style_violent: 1 },
      result: "You meet them on the steps, armed, in daylight, with the whole plaza watching. Nobody fires. Everybody remembers who didn't."
    }
  }
]);
