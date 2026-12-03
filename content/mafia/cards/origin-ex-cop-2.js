// More of the Ex-Cop (DESIGN.md 19.5). A path to trust: the things a former
// cop knows that keep the crew out of jail. Each one earns loyalty, and each
// costs something the family can see.
Game.pack("mafia").cards([

  {
    id: "excop_the_sweep",
    title: "The Sweep",
    tags: ["crew", "law"],
    when: { origin: "ex_cop", turn: { min: 6 } },
    weight: { base: 14, mods: [{ when: { turn: { min: 40 } }, mul: 2 }] },
    cooldown: 16,
    speaker: "narrator",
    slots: { soldier: { person: "wiseguy" } },
    background: "bg.bar",
    text: "You know a police bug on sight; you used to plant them. {soldier}'s social club has three. Nobody asked you to look. Showing the crew costs money and wins them. Keeping quiet costs loyalty later.",
    left: {
      label: "Keep it to yourself.",
      meters: { loyalty: "-s", respect: "-s" },
      result: "You start meeting people somewhere else and never say why. {soldier.first} notices. He thinks you're hiding something, which you are."
    },
    right: {
      label: "Show the crew.",
      meters: { loyalty: "+l", cash: "-m" },
      add: { style_quiet: 1 },
      cast: { crumbs: { bond: 1 } },
      result: "You pull all three from behind the espresso machine and lay them on the bar. Nobody says thank you. Everybody buys you a drink."
    }
  },
  {
    id: "excop_the_lineup",
    title: "The Lineup",
    tags: ["crew", "law"],
    when: { origin: "ex_cop", turn: { min: 6 } },
    weight: { base: 14, mods: [{ when: { turn: { min: 40 } }, mul: 2 }] },
    cooldown: 16,
    speaker: "narrator",
    slots: { soldier: { person: "wiseguy" } },
    background: "bg.office",
    text: "{soldier} stands in a lineup at the Fourth tomorrow. You know the detective, the witness, and which number they'll steer her to. Coaching him [[draws heat|brings heat|draws attention]] and costs money. Staying out costs loyalty.",
    left: {
      label: "Coach him through it.",
      meters: { loyalty: "+l", heat: "+s", cash: "-s" },
      result: "You tell him where to stand and how to hold his hands. The witness picks number four, a detective from Narcotics. The crew calls you the professor."
    },
    right: {
      label: "Stay out of it.",
      meters: { loyalty: "-m", heat: "-s" },
      result: "You stay home. The witness picks {soldier.first}, and the crew wonders aloud what an ex-cop is for."
    }
  },
  {
    id: "excop_thursday",
    title: "Thursday",
    tags: ["law", "vice"],
    when: { origin: "ex_cop", turn: { min: 8 } },
    weight: { base: 14, mods: [{ when: { turn: { min: 40 } }, mul: 2 }] },
    cooldown: 18,
    speaker: "narrator",
    background: "bg.street",
    text: "An old [[friend|partner|desk sergeant]] at the [[Fourth|Ninth|Second]] lets slip that Vice is hitting the card games on Thursday. Telling the crew burns the friend. Not telling them burns the crew.",
    left: {
      label: "Let the raid happen.",
      meters: { loyalty: "-m", cash: "-s" },
      result: "Vice takes the tables, the money, and six of your men. Your old friend at the precinct sends you a fruit basket. Nobody else sends you anything."
    },
    right: {
      label: "Tell the crew.",
      meters: { loyalty: "+l", cash: "-s" },
      cast: { crumbs: { bond: 1 } },
      result: "The games move on Wednesday night. Vice raids an empty room on Thursday. Your old friend is transferred to the motor pool and stops returning calls."
    }
  },
  {
    id: "excop_the_report",
    title: "The Report",
    tags: ["law", "crew"],
    when: { origin: "ex_cop", rank: { min: "soldier" } },
    weight: { base: 14, mods: [{ when: { turn: { min: 40 } }, mul: 2 }] },
    cooldown: 18,
    speaker: "narrator",
    slots: { soldier: { person: "wiseguy" } },
    background: "bg.office",
    text: "A police report on {soldier}'s arrest has a mistake in it, the kind you once got a lecture for. Showing the lawyer the page [[costs money|costs you money|costs cash]], and shows what you know. Silence [[costs loyalty|costs you loyalty|costs some loyalty]] and face.",
    left: {
      label: "Let the lawyer find it.",
      meters: { loyalty: "-s", respect: "-s" },
      result: "The lawyer never finds it. {soldier.first} takes a plea. In the yard upstate, he tells people the ex-cop could have helped."
    },
    right: {
      label: "Find the lawyer the page.",
      meters: { loyalty: "+l", cash: "-m" },
      result: "You pay a lawyer to read page eleven. {soldier.first} walks on a technicality. His mother sends you a rosary, which you keep in a drawer."
    }
  },
  {
    id: "excop_the_informant_list",
    title: "The List",
    tags: ["law", "orders"],
    when: { origin: "ex_cop", rank: { min: "soldier" }, turn: { min: 20 } },
    weight: { base: 12, mods: [{ when: { turn: { min: 40 } }, mul: 2 }] },
    maxPerRun: 1,
    speaker: "narrator",
    background: "bg.linen",
    text: "You still know how the department files its informants: by number, in a cabinet, in a room you once had a key to. The family would pay [[a great deal|a fortune|anything]] to read it. Getting them in [[draws heat|brings heat|draws the heat]]. Refusing [[costs loyalty|costs you loyalty|costs some loyalty]].",
    left: {
      label: "Get them the cabinet.",
      meters: { loyalty: "+xl", heat: "+m" },
      add: { style_violent: 1 },
      result: "You get a copy for one night. Two numbers turn out to be men the family knows. Nobody ever sees those two men again. The crew trusts you completely now."
    },
    right: {
      label: "Refuse. Leave it shut.",
      meters: { loyalty: "-m", respect: "+s" },
      result: "You tell them it can't be done. They know it can. They also know you wouldn't, and some of them respect that."
    }
  },
  {
    id: "excop_the_traffic_stop",
    title: "The Stop",
    tags: ["crew", "law"],
    when: { origin: "ex_cop", turn: { min: 4 } },
    weight: { base: 14, mods: [{ when: { turn: { min: 40 } }, mul: 2 }] },
    cooldown: 16,
    speaker: "narrator",
    background: "bg.street",
    text: "A patrol car pulls you over with [[two|three]] of the crew in back and [[a bag|a box|a suitcase]] in the trunk. The patrolman is [[young|very young|new]], and you know how his sergeant thinks. Talking cop to cop costs money. Staying quiet [[draws heat|brings heat|draws attention]].",
    left: {
      label: "Say nothing.",
      meters: { heat: "+m", cash: "-s" },
      result: "You say nothing, like a civilian. The patrolman opens the trunk. The lawyer costs a fortune, and the crew wonders why you didn't talk."
    },
    right: {
      label: "Talk your way out, cop to cop.",
      meters: { loyalty: "+m", cash: "-s" },
      result: "Five minutes of shop talk about his sergeant's [[bad knee|divorce|boat]] and you're back on the road. The crew in the back [[tells the story|tells it]] for a month, with improvements."
    }
  },
  {
    id: "excop_the_captain_asks",
    title: "How They Think",
    tags: ["orders", "law"],
    when: { origin: "ex_cop", rank: { min: "capo" } },
    weight: { base: 14, mods: [{ when: { turn: { min: 40 } }, mul: 2 }] },
    cooldown: 18,
    speaker: "narrator",
    background: "bg.linen",
    text: "The underboss asks you to explain to the captains how the FBI picks its targets. It's the first time anybody has asked an ex-cop to talk at the table. Holding back would look like you still have friends downtown.",
    left: {
      label: "Tell them everything.",
      meters: { loyalty: "+l", cash: "-m" },
      result: "You talk for an hour: who they flip first, what they listen for, why they never rush. The captains take notes. A few start using your first name."
    },
    right: {
      label: "Keep it short.",
      meters: { loyalty: "-m", heat: "-s" },
      result: "You keep it to five minutes. The captains nod and forget it. The underboss decides that the ex-cop isn't much use at the table."
    }
  },

  // ---- Old friends at the Fourth. Each one lowers Heat, which can end in Blue Wall. ----
  {
    id: "excop_the_old_desk",
    title: "The Old Desk",
    tags: ["law", "favors"],
    when: { origin: "ex_cop", meters: { heat: { max: 40 } } },
    weight: 18,
    cooldown: 10,
    speaker: "narrator",
    slots: { sergeant: { person: "townsman" } },
    background: "bg.precinct",
    text: "{sergeant}, who sat across from you at the Fourth for nine years, says a complaint with your name on it crossed his desk. He can lose it, if asked. Asking [[costs loyalty|costs you loyalty|costs some loyalty]]: a cop owns you. Not asking leaves the heat on.",
    left: {
      label: "Ask him to lose it.",
      meters: { heat: "-l", loyalty: "-s" },
      result: "You ask. The complaint goes wherever complaints go at the Fourth. {crumbs} hears you had coffee with a cop, and wants to know why."
    },
    right: {
      label: "Don't ask him.",
      meters: { heat: "+s", respect: "+s" },
      result: "You let the complaint go through. It costs you a morning downtown. The crew hears you wouldn't ask a cop for anything, and likes that."
    }
  },
  {
    id: "excop_the_wall",
    title: "The Wall",
    tags: ["law", "crew"],
    when: { origin: "ex_cop", meters: { heat: { max: 30 } }, cast: { prokop: { status: "active" } } },
    weight: 24,
    cooldown: 8,
    speaker: "prokop",
    background: "bg.precinct",
    text: "{prokop} says the Fourth has decided, as a body, that you're still one of theirs. Plates get lost, warrants misfiled. Accepting [[costs face|costs you face|costs some face]]. Refusing and making noise [[draws heat|brings heat|draws attention]].",
    left: {
      label: "Accept their protection.",
      meters: { heat: "-l", respect: "-s" },
      end: "blue_wall",
      result: "You take it. Your heat goes quiet, all of it, all at once. The family notices that nobody ever pulls you over, and stops wondering."
    },
    right: {
      label: "Refuse it. Make noise.",
      meters: { heat: "+m", cash: "-s" },
      result: "You get yourself arrested for something small and loud, so the family can see it. It costs a fine and a weekend. It buys a little doubt."
    }
  }
]);
