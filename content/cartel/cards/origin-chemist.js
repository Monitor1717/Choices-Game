// The Chemist's own cards. Scales, purity, and the price of being the careful one.
// Three of them form the arc that can end in Free Agent.
Game.pack("cartel").cards([

  // ---- Arc: Free Agent ----
  {
    id: "chemist_the_cut",
    title: "Stretch It",
    arc: "chemist_tailor",
    tags: ["loads", "orders"],
    when: { origin: "chemist", turn: { min: 4 } },
    weight: 50,
    maxPerRun: 1,
    speaker: "tavo",
    background: "bg.office",
    text: [
      { when: { flags: { has: ["chemist_tested_slow"] } },
        say: "{tavo} wants this month's product stretched with [[a horse dewormer|a veterinary powder|a cheap animal sedative]] from a farm supply in the capital. You know exactly what it does to a person. You told {ines} so the night you tested your first bricks." },
      "{tavo} wants this month's product stretched with [[a horse dewormer|a veterinary powder|a cheap animal sedative]] from a farm supply in the capital. You know exactly what it does to a person. {tavo} knows that you know, which is why he is asking you."
    ],
    left: {
      label: "Refuse to cut it.",
      meters: { loyalty: "-m", fear: "+s", heat: "-s" },
      set: ["chemist_refused_cut", "arc_chem_cut_decided"],
      cast: { tavo: { bond: -1 } },
      result: "{tavo} finds someone less careful in [[a week|four days|nine days]]. The product goes north anyway, stretched, and you know which batch it is."
    },
    right: {
      label: "Cut it, carefully.",
      meters: { product: "+l", heat: "+s" },
      set: ["chemist_cut", "arc_chem_cut_decided"],
      result: "You cut it as little as you can and still keep {tavo} happy. You write the ratio in a notebook nobody else can read."
    }
  },
  {
    id: "chemist_the_dentist",
    title: "A Careful Person",
    arc: "chemist_tailor",
    tags: ["rivals"],
    when: { origin: "chemist", flags: { has: ["arc_chem_cut_decided"] }, since: { arc_chem_cut_decided: { min: 3 } } },
    weight: 70,
    maxPerRun: 1,
    speaker: "narrator",
    background: "bg.clinic",
    text: [
      { when: { flags: { has: ["chemist_refused_cut"] } },
        say: "Your dentist, cleaning your teeth, mentions that the Tailor heard you refused to cut a batch. The Tailor admires a careful person, he says, and pays one double. He leaves a phone number in the little cup with the rinse." },
      "Your dentist, cleaning your teeth, mentions that the Tailor has heard about your notebook of ratios. The Tailor admires a careful person, he says, and pays one double. He leaves a phone number in the little cup with the rinse."
    ],
    left: {
      label: "Tell Inés about the dentist.",
      meters: { loyalty: "+m", fear: "-s" },
      result: "{ines} thanks you. The dentist closes his practice that month and moves, everyone says, to the capital. Nobody you know has his new address."
    },
    right: {
      label: "Keep the number.",
      meters: { product: "+s", loyalty: "-m" },
      set: ["arc_chem_number"],
      result: "You copy it into the back of your notebook, in the column where you keep the things that are dangerous to mix."
    }
  },
  {
    id: "chemist_the_house",
    title: "A View of the Water",
    arc: "chemist_tailor",
    tags: ["rivals", "money"],
    when: { origin: "chemist", flags: { has: ["arc_chem_number"] }, since: { arc_chem_number: { min: 3 } } },
    weight: 70,
    maxPerRun: 1,
    speaker: "tailor",
    background: "bg.beach",
    text: "You call the number. {tailor|cap} answers himself. Double what the Company pays, a house [[on the point|over the bay|above the beach]] with a view of the water, and nobody ever asks you to cut anything again. “Think it over,” he says. “Not for long.”",
    left: {
      label: "Burn the number.",
      meters: { loyalty: "+s", product: "-m" },
      result: "You burn the page in the sink and run the tap. You keep the notebook. You start sleeping with it under the pillow."
    },
    right: {
      label: "Go to the Tailor.",
      meters: { product: "+l", loyalty: "-l" },
      end: "free_agent",
      result: "You pack one bag and the notebook, and leave the lights on."
    }
  },

  // ---- The work ----
  {
    id: "chemist_the_overdoses",
    title: "Three Names",
    tags: ["town", "law"],
    when: { origin: "chemist", flags: { has: ["chemist_cut"] } },
    maxPerRun: 1,
    speaker: "rosa",
    background: "bg.radio",
    text: "On Friday {rosa} reads three names on the radio: [[two boys and a girl|three boys|a father and two boys]] from Puerto Garza, dead the same weekend, of the same thing. She doesn't say what batch. She doesn't have to. You have the notebook.",
    left: {
      label: "Change the ratio. Quietly.",
      meters: { product: "-m", loyalty: "-s", heat: "-s" },
      result: "You cut it less and make up the difference out of your own pay. Nobody notices but {ines}, who notices everything and says nothing."
    },
    right: {
      label: "Ignore it. Change nothing.",
      meters: { fear: "+s", heat: "+s", product: "+m" },
      result: "You turn it off. The next Friday you turn it on again, at the same time, and listen to the whole list."
    }
  },
  {
    id: "chemist_the_guess",
    title: "By Eye",
    tags: ["loads", "crew"],
    when: { origin: "chemist", flags: { has: ["chemist_guessed"] } },
    maxPerRun: 1,
    speaker: "tavo",
    background: "bg.office",
    text: "{tavo} has started showing you off. He brings men to the back room to watch you guess the purity of a brick by its color, [[like a trick at a party|like a dog that counts|like a fortune teller]]. One of tonight's men is from the federal police, off duty.",
    left: {
      label: "Get one wrong on purpose.",
      meters: { fear: "-m", heat: "-m" },
      result: "You say forty-five. The lab says seventy. {tavo} stops bringing people around. The off-duty man loses interest."
    },
    right: {
      label: "Get them all right.",
      meters: { fear: "+m", heat: "+m" },
      result: "You get eleven in a row. The off-duty man applauds. In a federal office, a file on you gets a nickname."
    }
  },
  {
    id: "chemist_the_old_counter",
    title: "The Old Counter",
    tags: ["town", "home"],
    when: { origin: "chemist", rank: { max: "lieutenant" } },
    speaker: "boss",
    slots: { boss: { person: "townie" } },
    background: "bg.clinic",
    text: "{boss}, who owned the pharmacy where you used to work, needs [[insulin|heart pills|antibiotics]] for {boss.his} husband that the pharmacy can't get anymore. {boss.he|cap} knows you can get anything now. {boss.he|cap} hates that {boss.he} knows it.",
    left: {
      label: "Get the medicine, free.",
      meters: { product: "-m", fear: "-s" },
      add: { style_generous: 1 },
      result: "You bring it in a paper bag, at night. {boss.first} cries, and pays you anyway, in coins from the register."
    },
    right: {
      label: "Charge the going rate.",
      meters: { product: "+m", loyalty: "+s", fear: "-m" },
      add: { style_greedy: 1 },
      result: "{boss.first} pays without a word. {boss.he|cap} stops saying hello on the street, but {boss.his} husband lives."
    }
  },

  // ---- The lab moves ----
  // The Chemist's long lives drift toward the heat top. This card lets a careful
  // cook move before the smell gives the lab away (the_lab stays his likeliest end).
  {
    id: "chemist_move_the_lab",
    title: "The Smell",
    tags: ["loads", "law"],
    when: { origin: "chemist", meters: { heat: { min: 50 } } },
    weight: 45,
    cooldown: 6,
    speaker: "narrator",
    background: "bg.street",
    text: "The [[widow|schoolteacher|mechanic]] next door to the lab has started closing her windows in the afternoon. Yesterday a patrol car slowed down outside, then sped up again.",
    left: {
      label: "Move the lab inland.",
      meters: { heat: "-m", product: "-m" },
      set: ["chemist_second_lab"],
      result: "You pack the glassware in newspaper and move it all to a chicken farm two hours inland. You lose a season of batches setting it up again."
    },
    right: {
      label: "Pay the street to forget.",
      meters: { heat: "-m", loyalty: "-m" },
      result: "Envelopes go to the patrol, the neighbor, and the neighbor's son. The street forgets, and the Company asks why your costs went up."
    }
  }
]);
