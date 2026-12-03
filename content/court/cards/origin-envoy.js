// The Envoy's own cards (DESIGN.md 25.4). Morrow's former ambassador, who stayed when
// recalled. Every kindness from either side is a test. Passing one paper to Morrow leads
// to Two Masters; losing the Queen's favor leads to The Recall.
Game.pack("court").cards([

  {
    id: "env_the_old_cipher",
    title: "The Old Cipher",
    tags: ["morrow", "secrets"],
    when: { origin: "envoy", turn: { min: 3 } },
    weight: 40,
    maxPerRun: 1,
    speaker: "narrator",
    slots: { maid: { person: "servant" } },
    background: "bg.chamber",
    text: "{maid}, cleaning your old desk, finds the Morrow cipher book you swore you burned. Burning it now, in front of {maid.him}, costs you the only key to your old letters. Keeping it costs you, if Captain Varga ever looks.",
    left: {
      label: "Burn it in front of {maid.first}.",
      meters: { grace: "+s", purse: "-s" },
      result: "{maid.first} watches the pages curl and tells the whole kitchen by supper. The kitchen decides you're loyal, or clever."
    },
    right: {
      label: "Hide it in the wainscot.",
      meters: { purse: "+s", allies: "-s" },
      set: ["env_kept_cipher"],
      result: "You tip {maid.first} a crown for {maid.his} discretion. {maid.he|cap} takes it with a look that says the price may go up."
    }
  },
  {
    id: "env_the_successors_offer",
    title: "Your Successor",
    tags: ["morrow", "ambassador"],
    when: { origin: "envoy", flags: { has: ["env_kept_cipher"] }, since: { env_kept_cipher: { min: 4 } } },
    weight: 60,
    maxPerRun: 1,
    speaker: "ambassador",
    background: "bg.river",
    text: "{ambassador|cap}, who has your old house in Morrow, says your desertion could be forgotten for one paper: the council's minute on the river tolls. Passing it buys your mother's pension back. Refusing costs her the pension.",
    left: {
      label: "Refuse him.",
      meters: { grace: "+s", allies: "-m" },
      cast: { ambassador: { bond: -1 } },
      result: "He says your mother will understand, and that he'll tell her you were asked. Her next letter is short and cold."
    },
    right: {
      label: "Copy him the toll minute.",
      meters: { purse: "+m", repute: "-s" },
      set: ["env_passed_paper"],
      result: "You copy it in the old cipher, from memory. Your mother writes that her pension came with a basket of oranges."
    }
  },
  {
    id: "env_the_paper_traced",
    title: "The Toll Minute",
    tags: ["morrow", "varga"],
    when: { origin: "envoy", flags: { has: ["env_passed_paper"] }, since: { env_passed_paper: { min: 4 } } },
    weight: 90,
    maxPerRun: 1,
    speaker: "varga",
    background: "bg.council",
    text: "Morrow knew the river tolls before the council voted them, and {varga} is asking who saw the minute. Your name is on her list of six. Giving her another name costs that man his post. Waiting it out costs you, if she reads ciphers.",
    left: {
      label: "Give Varga another name.",
      meters: { allies: "-m", grace: "+s" },
      result: "A clerk you barely know is dismissed. {varga} crosses your name off her list, slowly, while looking at you."
    },
    right: {
      label: "Say nothing and wait.",
      meters: { grace: "-s", repute: "+s" },
      end: "two_masters",
      result: "She reads ciphers. She finds yours in the wainscot on a Tuesday, and you're arrested before supper."
    }
  },
  {
    id: "env_the_translation",
    title: "The Fair Copy",
    tags: ["morrow", "queen"],
    when: { origin: "envoy", rank: { min: "steward" } },
    weight: 30,
    maxPerRun: 1,
    speaker: "queen",
    background: "bg.council",
    text: "{queen|cap} gives you Morrow's treaty draft to put into Ardellish. The clause on [[fishing rights|the river islands|the dowry]] says less than it seems to, and only you see it. Pointing it out shows how well you still read Morrow. Keeping quiet costs Ardell the clause.",
    left: {
      label: "Point out the clause.",
      meters: { grace: "+l", allies: "-m" },
      cast: { ambassador: { bond: -1 } },
      result: "The clause is struck. {queen|cap} thanks you, and asks, lightly, what else you still read so well."
    },
    right: {
      label: "Translate it word for word.",
      meters: { allies: "+m", grace: "-l" },
      result: "The treaty is signed as written. In a year the clause costs Ardell dearly, and someone remembers who translated it."
    }
  },
  {
    id: "env_the_embassy_supper",
    title: "Your Old Chair",
    tags: ["morrow", "supper"],
    when: { origin: "envoy", turn: { min: 6 } },
    weight: 30,
    maxPerRun: 1,
    speaker: "ambassador",
    slots: { dish: { pool: "dish" } },
    background: "bg.river",
    text: "The Morrow embassy asks you to supper, at your old table, served {dish} by your old cook. Going makes the court wonder whose side you dine on. Refusing tells Morrow you've forgotten them, and they keep accounts.",
    left: {
      label: "Send your regrets.",
      meters: { grace: "+s", allies: "-s" },
      result: "Your regrets are read aloud at the supper, to laughter. The cook sends you a pie anyway, which Captain Varga has tasted."
    },
    right: {
      label: "Go to the supper.",
      meters: { allies: "+s", grace: "-s" },
      result: "Your old cook weeps. Your old chair is too low now, on purpose. Three courtiers ask you next day how the {dish} was."
    }
  },
  {
    id: "env_the_deserter_warrant",
    title: "Wanted in Morrow",
    tags: ["morrow", "queen"],
    when: { origin: "envoy", turn: { min: 10 } },
    weight: 30,
    maxPerRun: 1,
    speaker: "queen",
    background: "bg.throne",
    text: "Morrow asks Ardell to hand you over as a deserter, in return for [[two fishing grounds|a ransomed lord|the river toll]]. {queen|cap} asks what you're worth to her. Making your case costs a favor. Offering to go costs your nerve, if she accepts.",
    left: {
      label: "Make your case.",
      meters: { grace: "-m", repute: "+s" },
      result: "You list what you know about Morrow, which is a great deal. She keeps you, and from then on asks you for more of it."
    },
    right: {
      label: "Offer to go quietly.",
      meters: { grace: "+m", purse: "-s" },
      result: "She refuses, moved, and pays the ransom herself. The bill comes to you, in small installments, with her thanks."
    }
  },
  {
    id: "env_the_accent",
    title: "The Accent",
    tags: ["assembly", "morrow"],
    when: { origin: "envoy", turn: { min: 5 } },
    weight: 25,
    maxPerRun: 1,
    speaker: "assembly",
    slots: { lord: { person: "lord" } },
    background: "bg.council",
    text: "{lord}, in the Assembly, imitates your Morrow vowels while you're speaking, and the benches laugh. Answering in perfect Ardellish costs you the speech you came to give. Finishing the speech costs your dignity.",
    left: {
      label: "Answer him in Ardellish.",
      meters: { repute: "+m", allies: "-m" },
      result: "Your Ardellish is better than his, and you prove it in one long sentence. The bill is forgotten. The sentence is not."
    },
    right: {
      label: "Finish your speech.",
      meters: { allies: "+s", repute: "-s" },
      result: "You finish, vowels and all. The bill passes. {lord.first} does the voice at suppers for a month."
    }
  },
  {
    id: "env_the_captain_friend",
    title: "Safe Conduct",
    tags: ["morrow", "varga"],
    when: { origin: "envoy", turn: { min: 8 } },
    weight: 25,
    maxPerRun: 1,
    speaker: "narrator",
    slots: { captain: { person: "morrow" } },
    background: "bg.river",
    text: "{captain}, a Morrow sea captain who once hid you from a mob, is in an Ardell cell for smuggling and asks for your seal on a safe conduct. Signing costs you Varga's patience. Refusing costs you the last friend you have in Morrow.",
    left: {
      label: "Refuse the seal.",
      meters: { grace: "+s", allies: "-m" },
      result: "{captain.first} is fined and shipped home. {captain.he|cap} sends no word, and you learn later that {captain.he} drank to you anyway."
    },
    right: {
      label: "Seal the safe conduct.",
      meters: { allies: "+s", grace: "-s" },
      cast: { varga: { bond: -1 } },
      result: "{captain.first} sails on the morning tide. {varga} adds the safe conduct to a folder with your name on the spine."
    }
  }
]);
