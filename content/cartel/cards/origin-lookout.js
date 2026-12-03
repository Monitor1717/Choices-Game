// The Lookout's own cards. Rooftops, radios, and seeing more than you are paid to.
// Three of them form the arc that can end in What the Roof Saw.
Game.pack("cartel").cards([

  // ---- Arc: What the Roof Saw ----
  {
    id: "lookout_the_envelope",
    title: "Tuesday",
    arc: "lookout_roof",
    tags: ["watch", "law"],
    when: { origin: "lookout", flags: { has: ["roof_saw_truck"] }, turn: { min: 5 } },
    weight: 50,
    maxPerRun: 1,
    speaker: "narrator",
    background: "bg.rooftop",
    text: [
      { when: { flags: { has: ["roof_called_it_in"] } },
        say: "[[Tuesday again.|Another Tuesday.|It's Tuesday.]] The navy truck you were told to forget is back under your roof, and {ruelas}'s driver hands a man in a gray suit an envelope. It's the Tailor's cousin. Silence [[costs loyalty|costs you loyalty]]. Telling Tavo [[draws heat|brings heat]]." },
      "[[Tuesday again.|Another Tuesday.|It is Tuesday.]] {ruelas}'s driver parks under your roof and meets a man in a gray suit at [[the bakery|the bus station café|the tortilla shop]]. An envelope changes hands. It's the Tailor's cousin. Silence [[costs loyalty|costs you loyalty]]. Telling Tavo [[draws heat|brings heat]]."
    ],
    left: {
      label: "Keep it to yourself.",
      meters: { loyalty: "-m", heat: "-s" },
      result: "You count cars instead. [[Forty-one|Thirty-eight|Forty-four]] by sunset. None of them is the one that matters."
    },
    right: {
      label: "Tell Tavo what you saw.",
      meters: { loyalty: "+m", heat: "+s" },
      set: ["arc_roof_told"],
      result: "{tavo} listens and asks you to say it again, slower. Then he asks who else knows. You say nobody. He says, “Keep it that way.”"
    }
  },
  {
    id: "lookout_the_aspirin",
    title: "Nice View",
    arc: "lookout_roof",
    tags: ["watch", "law"],
    when: { origin: "lookout", flags: { has: ["arc_roof_told"] }, since: { arc_roof_told: { min: 3 } } },
    weight: 70,
    maxPerRun: 1,
    speaker: "ruelas",
    background: "bg.street",
    text: "{ruelas} buys [[aspirin|antacids]] at the pharmacy below, looks straight up at you, and says, “[[Nice view.|You can see everything from there.]]” Waving [[costs fear|costs you fear|costs some fear]]. Reporting it to the Patrón [[draws heat|brings heat|draws attention]].",
    left: {
      label: "Wave at him.",
      meters: { fear: "-m", heat: "-s" },
      set: ["arc_roof_waved"],
      result: "He waves back. It's the friendliest thing anyone in a uniform has ever done to you, and it's the worst."
    },
    right: {
      label: "Report it to the Patrón.",
      meters: { loyalty: "+s", heat: "+l" },
      end: "what_the_roof_saw",
      result: "You ask for {evaristo} and, to your surprise, get him."
    }
  },
  {
    id: "lookout_the_new_roof",
    title: "A Better Roof",
    arc: "lookout_roof",
    tags: ["watch", "orders"],
    when: { origin: "lookout", flags: { has: ["arc_roof_waved"] }, since: { arc_roof_waved: { min: 3 } } },
    weight: 70,
    maxPerRun: 1,
    speaker: "tavo",
    background: "bg.rooftop",
    text: "{tavo} moves you to a roof [[on the far side of town|by the bus station]] where nothing happens. “Fresh air.” Asking whose idea [[costs loyalty|costs you loyalty|costs some loyalty]]. Taking it [[costs product|costs you product|costs some product]].",
    left: {
      label: "Ask him whose idea it was.",
      meters: { fear: "+s", loyalty: "-m", product: "+s" },
      cast: { tavo: { bond: -1 } },
      result: "“Mine,” {tavo} says, which is the kindest lie he has ever told you, and he'd like you to stop asking."
    },
    right: {
      label: "Take the new roof.",
      meters: { product: "-s", loyalty: "+s" },
      result: "Nothing happens on the new roof for a year. You get very good at noticing nothing."
    }
  },

  // ---- The roof ----
  {
    id: "lookout_the_other_roof",
    title: "Across the Street",
    tags: ["watch", "rivals"],
    when: { origin: "lookout", rank: { max: "runner" } },
    speaker: "rival",
    slots: { rival: { person: "kid" } },
    background: "bg.rooftop",
    text: "The Tailor's kid on the opposite roof [[waves every morning|eats lunch facing you]], maybe sixteen. Reporting {rival.him} [[draws heat|brings heat|draws attention]], and Tavo has his ways. Waving back [[costs loyalty|costs you loyalty|costs some loyalty]].",
    left: {
      label: "Report the kid to Tavo.",
      meters: { fear: "+m", heat: "+s" },
      add: { style_violent: 1 },
      result: "The next morning the roof across the street is empty. Nobody tells you where {rival.first} went, and you've learned not to ask."
    },
    right: {
      label: "Wave back.",
      meters: { fear: "-m", loyalty: "-s", heat: "-s" },
      result: "[[By the second week you know each other's lunches.|By the end of the month you know {rival.first}'s birthday.|By summer you have a game of tic-tac-toe going in chalk on the walls.]] Neither of you writes the other down."
    }
  },
  {
    id: "lookout_the_binoculars",
    title: "Binoculars",
    tags: ["watch", "money"],
    when: { origin: "lookout", rank: { max: "runner" } },
    speaker: "tavo",
    slots: { sum: { pool: "sum", tags: ["small"] } },
    background: "bg.rooftop",
    text: "{tavo} offers navy binoculars if you pay half: [[a month's pay|six weeks' pay]]. Yours are [[plastic|your cousin's|from a cereal box]]. Paying [[costs product|costs you product|costs some product]]. Squinting [[costs fear|costs you fear|costs some fear]].",
    left: {
      label: "Pay half.",
      meters: { product: "-s", loyalty: "+m" },
      result: "They're beautiful. You can read the hull numbers on boats out past the reef. You can also read [[the mayor's lips|the priest's lips|the police chief's lips]]."
    },
    right: {
      label: "Keep the old ones.",
      meters: { product: "+s", fear: "-m" },
      result: "You keep squinting. The other lookouts call you [[Abuelita|Grandma|the Old Lady]] now, and on the coast a name like that sticks."
    }
  }
]);
