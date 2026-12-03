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
        say: "[[Tuesday again.|Another Tuesday.|It's Tuesday.]] The navy truck you were told to forget is back under your roof, and {ruelas}'s driver hands a man in a gray suit an envelope. You know the suit. It's the Tailor's cousin." },
      "[[Tuesday again.|Another Tuesday.|It is Tuesday.]] {ruelas}'s driver parks under your roof and meets a man in a gray suit at [[the bakery|the bus station café|the tortilla shop]]. An envelope changes hands. You know the suit. It belongs to the Tailor's cousin."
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
    text: "{ruelas} comes to the pharmacy under your roof himself, in uniform, and buys [[aspirin|antacids|a bottle of aspirin]]. On the way out he stops, looks straight up at you, and says to nobody, “[[Nice view.|Good view from up there.|You can see everything from there.]]”",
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
    text: "{tavo} moves you to a new roof [[on the far side of town|out by the gas station|over the bus station]], where nothing ever happens. “Fresh air,” he says. He doesn't say whose idea it was, and he doesn't look at you while he doesn't say it.",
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
    text: "There's a kid on the roof across the street now, with a radio of {rival.his} own. {rival.he|cap} is the Tailor's. {rival.he|cap} [[waves at you every morning|eats lunch facing you|reads comic books facing you]], and {rival.he} is maybe sixteen. Report {rival.him}, and Tavo will deal with it his way.",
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
    text: "{tavo} says the Company will buy you real binoculars, the kind the navy uses, if you'll pay half. Half is [[a month's pay|six weeks' pay|most of a month]]. Your old ones are [[plastic|your cousin's|from a cereal box]].",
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
