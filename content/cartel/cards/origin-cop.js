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
    text: "{fed}, a federal commander from the capital, buys you coffee and lays out [[nine years of your bank deposits|photographs of your Fridays|a list of your envelopes]] on the table. {fed.he|cap} doesn't want you. {fed.he|cap} wants a name above you.",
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
    text: "The federal commander sends you a warrant to serve, by hand, on {target}, who [[collects for the Company on Calle Real|runs a cash house in La Salina|drives for {tavo}]]. Your chief will hear who served it. Everybody will hear.",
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
    text: "At a checkpoint on the road north, {tavo} shoots a man who wouldn't get out of his car. The man was a [[schoolteacher|bus driver|nurse's husband]] from {tavo}'s own village. You're the only uniform there. You have handcuffs.",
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
    text: "Your old partner, the honest one, has spent [[a year|eight months|all year]] on the day desk taking complaints about stolen bicycles. Today [[the federal police|a reporter|a man from the capital]] came in and asked to speak to whoever has been at the station longest. Your old partner stood up.",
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
    text: "Your partner, the one you cut in, has bought [[a new truck|a satellite dish|a second house]] on a patrol officer's salary, and parks it in front of the station. The chief has noticed. The chief's own envelope is smaller than both of yours.",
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
    text: "Your daughter has to write about her parent's job for school. She wants to borrow your badge to show the class, and she wants you to come and talk about [[keeping people safe|catching criminals|what a police officer does all day]].",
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
