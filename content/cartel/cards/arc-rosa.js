// Arc: the journalist (DESIGN.md 22.5). Rosa Velarde reads the names of the dead on the
// radio every Friday. Protect her, silence her, or become her source. Three endings:
// Friday's Name (protect), Dead Air (silence), The Source (source).
// Counter: rosa_trust (what you have given her).
Game.pack("cartel").cards([

  {
    id: "rosa_the_list",
    title: "The List",
    arc: "rosa",
    tags: ["town", "law"],
    when: { rank: { min: "runner" }, turn: { min: 8 } },
    weight: 30,
    maxPerRun: 1,
    speaker: "rosa",
    background: "bg.radio",
    text: "{rosa} reads [[your cousin's|your old lookout's|your driver's]] name on Friday and finds you after. “Tell me one true thing about him.” The truth [[draws heat|brings heat|draws attention]]. Telling her to stop [[costs fear|costs you fear|costs some fear]].",
    left: {
      label: "Tell her something true.",
      meters: { fear: "-m", heat: "+m" },
      set: ["arc_rosa_met"],
      cast: { rosa: { bond: 1 } },
      result: "You tell her he was afraid of dogs, and sang in church, and was nineteen. She reads it on the air the next Friday, without your name."
    },
    right: {
      label: "Tell her to stop reading names.",
      meters: { fear: "+m", loyalty: "+s", heat: "-m" },
      set: ["arc_rosa_met", "arc_rosa_warned"],
      cast: { rosa: { bond: -1 } },
      result: "She thanks you for the advice. On Friday she reads twice as many names, slower, and ends with “and the men who told me to stop.”"
    }
  },
  {
    id: "rosa_the_order",
    title: "The Order",
    arc: "rosa",
    tags: ["orders", "town"],
    when: { flags: { has: ["arc_rosa_met"], lacks: ["rosa_source", "rosa_protected", "rosa_silenced"] }, since: { arc_rosa_met: { min: 4 } } },
    weight: 50,
    maxPerRun: 1,
    speaker: "tavo",
    background: "bg.cantina",
    text: [
      { when: { flags: { has: ["arc_rosa_warned"] } },
        say: "Upstairs is tired of Fridays, and they heard you already warned her once. {tavo} says someone will [[visit|have a word with|go and see]] {rosa} [[this week|before Friday|after the show]], and it should be you. Warning her costs every loyalty. Going [[draws heat|brings heat]]." },
      "Upstairs is tired of Fridays. {tavo} says someone will [[visit|have a word with|go and see]] {rosa} [[this week|before Friday|after the show]], and since you know her, it should be you. Warning her costs every loyalty. Going [[draws heat|brings heat]]."
    ],
    left: {
      label: "Warn Rosa to hide.",
      meters: { loyalty: "-l", fear: "-s", heat: "-s" },
      set: ["rosa_protected"],
      result: "You call the station from a pay phone and say one sentence. That Friday, a different voice reads the names. {rosa} is somewhere else, safe, for now."
    },
    right: {
      label: "Go to the station yourself.",
      meters: { loyalty: "+m", heat: "+s" },
      set: ["rosa_silenced"],
      cast: { rosa: { status: "gone" } },
      add: { style_violent: 1 },
      result: "You go to the station. She's at the microphone, mid-sentence, and sees you through the glass. She keeps reading."
    }
  },
  {
    id: "rosa_the_tip",
    title: "Off the Record",
    arc: "rosa",
    tags: ["law", "rivals"],
    when: { flags: { has: ["arc_rosa_met"], lacks: ["rosa_protected", "rosa_silenced"] }, cast: { rosa: { bond: { min: 1 } } } },
    weight: 30,
    maxPerRun: 1,
    speaker: "rosa",
    background: "bg.radio",
    text: "{rosa} asks you, [[over a plate of shrimp|at the bus station|in the church]], who burned the [[school bus|clinic van|bakery]] in La Salina. It was the Tailor's men, and you could prove it [[with one phone call|with a license plate|with a name]]. Telling [[costs loyalty|costs you loyalty|costs some loyalty]]. Silence [[costs fear|costs you fear|costs some fear]].",
    left: {
      label: "Give her the license plate.",
      meters: { fear: "+m", loyalty: "-m" },
      set: ["rosa_source"],
      add: { rosa_trust: 1 },
      result: "She reads the plate on the radio that Friday. The Tailor's man is arrested on Monday. The Company never learns how, yet."
    },
    right: {
      label: "Claim you don't know.",
      meters: { loyalty: "+s", fear: "-m" },
      result: "She nods and finishes her shrimp. She knows you know. She tells you she'll ask again, about something else."
    }
  },

  // ---- Source ----
  {
    id: "rosa_the_second_tip",
    title: "Another Friday",
    arc: "rosa",
    tags: ["law", "town"],
    when: { flags: { has: ["rosa_source"] }, count: { rosa_trust: { max: 1 } } },
    weight: 40,
    maxPerRun: 1,
    speaker: "rosa",
    background: "bg.radio",
    text: "{rosa} wants [[the chief's envelope|the mayor's road money|the navy's Tuesdays]]. You're the only one who told her the truth. Telling her [[costs loyalty|costs you loyalty|costs some loyalty]]. Stopping [[costs fear|costs you fear|costs some fear]].",
    left: {
      label: "Stop. Tell her nothing more.",
      meters: { loyalty: "+m", fear: "-s" },
      cast: { rosa: { bond: -1 } },
      result: "She says she understands. She keeps reading the names. You listen every Friday, to make sure yours isn't one."
    },
    right: {
      label: "Tell her what she asked for.",
      meters: { heat: "-m", loyalty: "-m" },
      add: { rosa_trust: 1 },
      result: "{rosa} reads {ruelas}'s Tuesdays on the air, with dates. The navy transfers him for a month. The Company asks everybody who knew about Tuesdays."
    }
  },
  {
    id: "rosa_the_leak",
    title: "Who Knew",
    arc: "rosa",
    tags: ["orders", "crew"],
    when: { flags: { has: ["rosa_source"] }, count: { rosa_trust: { min: 2 } } },
    weight: 70,
    maxPerRun: 1,
    speaker: "tavo",
    background: "bg.ranch",
    text: "Upstairs has [[six|five|seven]] names for the Tuesdays leak; yours is [[fourth|near the bottom]]. {tavo} wants your help. Joining the hunt [[costs fear|costs you fear|costs some fear]] for someone. Running north costs every loyalty.",
    left: {
      label: "Join the hunt. Cover yourself.",
      meters: { loyalty: "+m", fear: "+s", heat: "-s" },
      end: "the_source",
      result: "You help him."
    },
    right: {
      label: "Run north tonight.",
      meters: { loyalty: "-xl", heat: "+s" },
      result: "You leave with a bag and your mother's rosary. On Friday {rosa} reads your name: not dead, she says, only gone. It's the kindest thing anyone says."
    }
  },

  // ---- Protected ----
  {
    id: "rosa_the_car",
    title: "The Car Outside",
    arc: "rosa",
    tags: ["town", "rivals"],
    when: { flags: { has: ["rosa_protected"] }, since: { rosa_protected: { min: 3 } } },
    weight: 60,
    maxPerRun: 1,
    speaker: "narrator",
    background: "bg.night",
    text: "{rosa} is back, and a car waits outside the station [[every Friday|engine running]]. You trained one of the men in it. Guarding the door [[costs loyalty|costs you loyalty|costs some loyalty]]. Staying home [[costs fear|costs you fear|costs some fear]].",
    left: {
      label: "Stay home and listen.",
      meters: { fear: "-l", loyalty: "+m" },
      result: "You stay home and turn up the radio. She finishes the list. Then the station plays music for a long time."
    },
    right: {
      label: "Guard the station door.",
      meters: { fear: "+m", loyalty: "-l" },
      end: "fridays_name",
      result: "You stand in the station doorway with your hands in your pockets, where the car can see you."
    }
  },

  // ---- Silenced ----
  {
    id: "rosa_the_silence",
    title: "Dead Air",
    arc: "rosa",
    tags: ["town", "law"],
    when: { flags: { has: ["rosa_silenced"] }, since: { rosa_silenced: { min: 3 } }, cast: { rosa: { status: "gone" } } },
    weight: 60,
    maxPerRun: 1,
    speaker: "narrator",
    background: "bg.radio",
    text: "Friday, the hour {rosa} read names, the station plays [[nothing|static|one long tone]]. Then [[fishermen|old women|children]] call in and read them. Leaving it [[costs fear|costs you fear|costs some fear]]. Cutting the power brings heat.",
    left: {
      label: "Leave the station alone.",
      meters: { fear: "-l", heat: "+s" },
      result: "The callers read for three hours. They read hers last, among the missing. The next Friday, they read again, and every Friday after that."
    },
    right: {
      label: "Cut the station's power.",
      meters: { fear: "+m", heat: "+xl" },
      end: "dead_air",
      result: "You cut the power to the whole block."
    }
  }
]);
