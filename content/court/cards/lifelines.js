// Lifelines (DESIGN.md 7.5 and 14.7). Each cancels one meter ending, once per run,
// at most 2 per run. Both choices pull the meter back by at least l, and both cost
// something. The engine shows the first one in pack order whose when passes. Every
// one needs a bond of 2 with someone, so each is earned.
Game.pack("court").cards([

  {
    id: "life_corrow_audience",
    kind: "lifeline",
    title: "Five Minutes",
    intercepts: { meter: "grace", edge: "min" },
    when: { cast: { corrow: { status: "active", bond: { min: 2 } } } },
    speaker: "corrow",
    background: "bg.throne",
    text: "The letter sending you to the country waits for the Queen's seal. {corrow} can get you five minutes alone with her first. It costs Lady Sabine a favor she's saved for years. Going over her head costs you every friend who sees it.",
    left: {
      label: "Take Lady Sabine's five minutes.",
      meters: { grace: "+l", allies: "-m" },
      cast: { corrow: { bond: -1 } },
      result: "Five minutes is enough. The letter goes in the fire. {corrow} says you owe her now, and doesn't say what."
    },
    right: {
      label: "Throw yourself at her feet.",
      meters: { grace: "+l", repute: "-m" },
      result: "You kneel in the gallery as the Queen passes, in front of everyone. She lets you stay. The gallery never forgets the kneeling."
    }
  },
  {
    id: "life_fenn_extends",
    kind: "lifeline",
    title: "Master Fenn Extends the Term",
    intercepts: { meter: "purse", edge: "min" },
    when: { cast: { fenn: { status: "active", bond: { min: 2 } } } },
    speaker: "fenn",
    background: "bg.town",
    text: "Your creditors meet tonight to send for the bailiffs. {fenn} offers to buy every debt and extend the term, for a lien on everything you'll ever own. Selling your rank's offices instead costs you the offices and your friends' faces.",
    left: {
      label: "Give Fenn the lien.",
      meters: { purse: "+l", allies: "-m" },
      cast: { fenn: { bond: -1 } },
      result: "The creditors are paid by midnight. {fenn} owns you now, in a ledger with a red cover, and smiles exactly as before."
    },
    right: {
      label: "Sell your offices.",
      meters: { purse: "+l", grace: "-m" },
      result: "You sell three small offices to three young men in a week. The Queen hears, and asks who sold her offices."
    }
  },
  {
    id: "life_varga_second",
    kind: "lifeline",
    title: "The Captain's Coat",
    intercepts: { meter: "allies", edge: "min" },
    when: { cast: { varga: { status: "active", bond: { min: 2 } } } },
    speaker: "varga",
    background: "bg.garden",
    text: "You're challenged at dawn and nobody will be your second. {varga} says she'll hold your coat, which the Queen will hear about. Letting her costs the Captain her standing. Apologizing in public instead costs you your name.",
    left: {
      label: "Let Varga be your second.",
      meters: { allies: "+l", grace: "-m" },
      cast: { varga: { bond: -1 } },
      result: "Your challenger sees who holds your coat and finds he has urgent business abroad. {varga} hands the coat back without a word."
    },
    right: {
      label: "Apologize in the gallery.",
      meters: { allies: "+l", repute: "-m" },
      result: "You apologize, very well, for something you didn't say. The challenger accepts, and tells the story for a year."
    }
  },
  {
    id: "life_pell_turns_the_song",
    kind: "lifeline",
    title: "The Fool's Verse",
    intercepts: { meter: "repute", edge: "min" },
    when: { cast: { pell: { status: "active", bond: { min: 2 } } } },
    speaker: "pell",
    background: "bg.town",
    text: "The ballad about you is in every tavern. {pell} offers to write a new verse that makes the joke on the singer. It costs the fool his welcome in the city. Paying a printer to bury it instead costs a fortune and buys an angrier song.",
    left: {
      label: "Let Pell write the verse.",
      meters: { repute: "+l", grace: "-m" },
      cast: { pell: { bond: -1 } },
      result: "Pell's verse is better than the ballad. The taverns sing it instead, and laugh at the man who wrote the first one."
    },
    right: {
      label: "Pay the printers.",
      meters: { repute: "+l", purse: "-m" },
      result: "Every copy is bought and burned by Friday. A new song starts by Sunday, about a fire, and a fool who paid for it."
    }
  }
]);
