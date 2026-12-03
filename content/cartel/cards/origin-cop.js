// The Cop's own cards. A badge, a payroll, and a federal commander who knows about both.
// Three of them form the arc that can end in Honest Arrest.
Game.pack("cartel").cards([

  // ---- Arc: Honest Arrest ----
  {
    id: "cop_the_federal",
    title: "Coffee With a Commander",
    arc: "cop_honest",
    tags: ["law"],
    when: { origin: "cop", turn: { min: 4 } },
    weight: 50,
    maxPerRun: 1,
    speaker: "fed",
    slots: { fed: { person: "cop" } },
    background: "bg.cantina",
    text: "{fed}, a federal commander, lays out [[your bank deposits|photos of your Fridays|your envelopes]] and wants a name above you. Knowing nothing [[draws heat|brings heat|draws attention]]. A small name [[costs loyalty|costs you loyalty|costs some loyalty]].",
    left: {
      label: "Say you know nothing.",
      meters: { loyalty: "+s", heat: "+m" },
      result: "{fed.first} pays for the coffee and leaves the photographs. You take them home and burn them, and they don't stop existing."
    },
    right: {
      label: "Give {fed.him} a small name.",
      meters: { loyalty: "-m", heat: "-m" },
      set: ["arc_cop_talking"],
      add: { style_quiet: 1 },
      result: "You give {fed.him} a runner who's already on his way out. {fed.first} thanks you, and asks when you'll have a bigger one."
    }
  },
  {
    id: "cop_the_warrant",
    title: "The Warrant",
    arc: "cop_honest",
    tags: ["law", "crew"],
    when: { origin: "cop", flags: { has: ["arc_cop_talking"] }, since: { arc_cop_talking: { min: 3 } } },
    weight: 70,
    maxPerRun: 1,
    speaker: "target",
    slots: { target: { person: "gunman" } },
    background: "bg.street",
    text: "The commander sends a warrant for {target}, who [[collects on Calle Real|runs a cash house|drives for {tavo}]]. Everyone will hear who served it. Losing it [[draws heat|brings heat|draws attention]]. Serving it [[costs loyalty|costs you loyalty|costs some loyalty]].",
    left: {
      label: "Lose the warrant.",
      meters: { loyalty: "+m", heat: "+s" },
      result: "It goes in the station's lost paperwork drawer, which is the biggest drawer in the building. The commander calls twice, and stops calling."
    },
    right: {
      label: "Serve it.",
      meters: { fear: "+s", loyalty: "-m", heat: "-s" },
      set: ["arc_cop_served"],
      result: "{target.first} reads it in his doorway, smiling. He's out by lunch. By dinner the whole station has stopped sitting at your table."
    }
  },
  {
    id: "cop_the_right_man",
    title: "The Right Man",
    arc: "cop_honest",
    tags: ["law", "town"],
    when: { origin: "cop", flags: { has: ["arc_cop_served"] }, since: { arc_cop_served: { min: 3 } } },
    weight: 70,
    maxPerRun: 1,
    speaker: "tavo",
    background: "bg.road",
    text: "At a checkpoint {tavo} shoots a [[schoolteacher|bus driver|nurse's husband]] from his own village. You're the only uniform, with handcuffs. A robbery report [[costs fear|costs you fear|costs some fear]]. Arresting Tavo costs every loyalty.",
    left: {
      label: "Write it up as a robbery.",
      meters: { loyalty: "+m", fear: "-m" },
      result: "You write that the man was armed. Your report is the only one, so it's true. {tavo} sends the widow money every month."
    },
    right: {
      label: "Arrest Tavo.",
      meters: { fear: "+m", loyalty: "-l" },
      end: "honest_arrest",
      result: "You arrest him, by the book."
    }
  },

  // ---- The station ----
  {
    id: "cop_the_day_desk",
    title: "The Day Desk",
    tags: ["law", "crew"],
    when: { origin: "cop", flags: { has: ["cop_moved_partner"] }, turn: { min: 3 } },
    maxPerRun: 1,
    speaker: "narrator",
    background: "bg.office",
    text: "Your honest old partner has worked the day desk [[a year|eight months]]. Today [[the federal police|a reporter|a man from the capital]] asked for the longest-serving officer. Warning Tavo [[draws heat|brings heat|draws attention]]. Lunch [[costs product|costs you product|costs some product]].",
    left: {
      label: "Warn Tavo about your partner.",
      meters: { loyalty: "+m", heat: "+s", product: "+m" },
      result: "{tavo} says thank you. The next month your old partner is transferred to a station three hundred kilometers away, with a raise."
    },
    right: {
      label: "Ask your old partner to lunch.",
      meters: { product: "-m", fear: "-s", heat: "-s" },
      result: "Your old partner says no, then yes, then spends the whole lunch talking about bicycles. You pay. You don't learn anything, which might be the point."
    }
  },
  {
    id: "cop_the_partner_spends",
    title: "Spending",
    tags: ["law", "money"],
    when: { origin: "cop", flags: { has: ["cop_cut_partner_in"] }, turn: { min: 3 } },
    maxPerRun: 1,
    speaker: "narrator",
    background: "bg.street",
    text: "Your partner bought [[a new truck|a satellite dish|a second house]] on a patrolman's pay and parks it at the station. The chief noticed. Paying the chief [[costs product|costs you product|costs some product]]. Making him sell [[costs loyalty|costs you loyalty|costs some loyalty]].",
    left: {
      label: "Pay the chief to look away.",
      meters: { product: "-s", loyalty: "+m" },
      result: "The chief's envelope gets thicker. The truck stays parked in front of the station, and the chief starts asking to borrow it."
    },
    right: {
      label: "Tell your partner to sell it.",
      meters: { loyalty: "-m", product: "-s", heat: "-s" },
      result: "Your partner sells it to a cousin, at a loss, and blames you for the loss. Everyone at the station knows why it went."
    }
  },
  {
    id: "cop_the_uniform",
    title: "The Uniform",
    tags: ["home", "law"],
    when: { origin: "cop", rank: { max: "lieutenant" } },
    speaker: "narrator",
    background: "bg.home",
    text: "Your daughter wants your badge for class and you to talk about [[keeping people safe|catching criminals|police work]]. Going [[costs fear|costs you fear|costs some fear]]. Skipping breaks her heart, for a night shift's pay.",
    left: {
      label: "Skip it. Say you have to work.",
      meters: { loyalty: "+s", product: "+s", fear: "-s" },
      result: "She takes a photograph of your badge instead. You work a night shift ahead of three trucks on the road north, with the lights off."
    },
    right: {
      label: "Go. Talk about traffic safety.",
      meters: { fear: "-m", heat: "-s" },
      result: "You talk for twenty minutes about traffic safety. The children are bored. Your daughter is proud of you. You drive home very carefully."
    }
  }
]);
