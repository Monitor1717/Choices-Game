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
    text: "On Friday {rosa} reads [[your cousin's|your old lookout's|your driver's]] name on the radio, between a fisherman and a nurse. Afterwards she finds you outside the station. “You knew him,” she says. “Tell me one true thing about him, for next week.”",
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
        say: "Upstairs is tired of Fridays, and they heard you already warned her once. {tavo} says someone will [[visit|have a word with|go and see]] {rosa} [[this week|before Friday|after the show]], and it should be you, since she didn't listen to you." },
      "Upstairs is tired of Fridays. {tavo} says someone will [[visit|have a word with|go and see]] {rosa} [[this week|before Friday|after the show]], and since you know her, it should be you. He does not say what kind of word. He does not have to."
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
    text: "{rosa} asks you, [[over a plate of shrimp|at the bus station|in the church]], if you know who burned the [[school bus|clinic van|bakery]] in La Salina. You do. It was the Tailor's men, and you could prove it, [[with one phone call|with a license plate|with a name]].",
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
    text: "{rosa} wants more: [[the police chief's envelope|the mayor's road money|the navy's Tuesdays]]. She says the coast deserves to hear it once, from someone who knows. She says you're the only one who has ever told her the truth.",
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
    text: "Upstairs has made a list of everyone who knew about Tuesdays. There are [[six|five|seven]] names on it. Yours is [[the fourth|the third|near the bottom]]. {tavo} has to go through it one name at a time, and he has asked you to help him.",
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
    text: "{rosa} is back on the air, and there's a car outside the station [[every Friday|after every show|with its engine running]]. You know the men in it. You trained one of them. They're waiting for the show to end, and so are you.",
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
    text: "Friday. At the hour when {rosa} reads the names, the station plays [[nothing|static|one long tone]]. The whole coast sits by its radios and listens to it. Then, one by one, [[fishermen|old women|children]] start calling in and reading the names themselves.",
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
