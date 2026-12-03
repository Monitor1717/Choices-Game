// Core cards for any rank: the coast, the weather, the people at home.
// The first tag is the card's family. Sides are mixed: either side may be the careful one.
Game.pack("cartel").cards([

  {
    id: "all_the_hurricane",
    title: "Hurricane",
    tags: ["town", "favors"],
    speaker: "narrator",
    slots: { village: { pool: "village" } },
    background: "bg.beach",
    text: "A hurricane tears [[the roofs off half of|the boats and roofs from|the church tower and half of]] {village}. The government sends [[a minister and a photographer|a truck of blankets, next month|a letter]]. The town is waiting to see whether the Company sends anything, [[and so is the radio|and so is {rosa}|and so is the church]].",
    left: {
      label: "Send it with your name on it.",
      meters: { product: "-m", fear: "+m", heat: "+m" },
      result: "Every sheet of tin has the Company's name painted on it. {rosa} reads the name on the radio, then the names of everyone the Company killed that year."
    },
    right: {
      label: "Send roofing tin, quietly.",
      meters: { product: "-m", fear: "-s", heat: "-m" },
      add: { style_generous: 1 },
      result: "Forty trucks of roofing tin arrive at night with no names on them. Everyone in {village} knows whose name isn't on them."
    }
  },
  {
    id: "all_the_band",
    title: "The Band",
    tags: ["rituals", "town"],
    speaker: "narrator",
    background: "bg.cantina",
    text: "At [[a cousin's wedding|a christening|a quinceañera]], [[the band asks|the bandleader asks|the trumpet player asks]] if you have a request. Then the singer asks, [[louder|into the microphone|for everyone]], whether you'd like the song about [[the Company|the coast road|the last Patrón]]. [[The whole room stops dancing|The dancing stops|Everyone stops dancing]] to hear what you say.",
    left: {
      label: "Ask for the song they named.",
      meters: { fear: "+m", loyalty: "-m" },
      result: "The whole room sings along, a little too loudly. A man at the back with a camera takes a picture of who sings loudest."
    },
    right: {
      label: "Ask for a love song.",
      meters: { fear: "-m", loyalty: "+m" },
      result: "You ask for an old love song, and dance to it with your [[aunt|grandmother|godmother]]. People start dancing again. The singer looks disappointed."
    }
  },
  {
    id: "all_the_dentist",
    title: "The Dentist",
    tags: ["home", "law"],
    speaker: "dentist",
    slots: { dentist: { person: "townie" } },
    background: "bg.clinic",
    text: "{dentist}, the only dentist in Puerto Garza, has [[a broken molar of yours|your mouth|a drill]] in front of {dentist.him} and a very full appointment book. {dentist.he|cap} mentions, while working, that the federal police asked about you last week.",
    left: {
      label: "Ask what {dentist.he} told them.",
      meters: { fear: "+m", loyalty: "-s", product: "+m" },
      result: "{dentist.first} says {dentist.he} told them you have very good teeth. {dentist.his|cap} hand shakes slightly on the drill for the rest of the appointment."
    },
    right: {
      label: "Thank {dentist.him}. Tip well.",
      meters: { product: "-m", heat: "-s", fear: "-s" },
      result: "{dentist.first} thanks you and doesn't mention anything else, ever. The filling lasts for twenty years."
    }
  },
  {
    id: "all_marisol_the_shop",
    title: "The Stationery Shop",
    tags: ["home"],
    when: { cast: { marisol: { status: "absent" } } },
    weight: 14,
    maxPerRun: 1,
    speaker: "marisol",
    background: "bg.street",
    text: "{marisol} runs the stationery shop [[on Calle Real|by the church|across from the bank]] and has watched you [[buy|come in for]] [[one pen|a single envelope|one sheet of paper]] a day for [[a month|three weeks|six weeks]]. [[Today|This morning|At last]] she says, “Most men who write this much are in love. Who's the lucky woman?”",
    left: {
      label: "Ask her to dinner.",
      meters: { product: "-s", loyalty: "-s", heat: "-s" },
      cast: { marisol: { status: "active", bond: 1 } },
      set: ["marisol_courted"],
      result: "She says yes before you have finished asking. At dinner she asks what you do, and you say “transport,” and she lets you."
    },
    right: {
      label: "Buy a pen and leave.",
      meters: { fear: "+s", product: "-s" },
      cast: { marisol: { status: "away" } },
      result: "You buy a blue pen. She sells it to you. By summer she's engaged to a schoolteacher from {tavo}'s village."
    }
  },
  {
    id: "all_marisol_the_question",
    title: "Transport",
    tags: ["home"],
    when: { cast: { marisol: { status: "active" } }, flags: { has: ["marisol_courted"] } },
    weight: 12,
    maxPerRun: 1,
    speaker: "marisol",
    background: "bg.home",
    text: "{marisol} has done [[the arithmetic|the math|some arithmetic]] on your [[shoes|truck|watch]] and your [[hours|nights out|days off]]. “Transport of what?” she asks, [[at breakfast|over breakfast|one morning]], buttering bread so she doesn't have to [[look at you|see your face|watch you]] while she asks.",
    left: {
      label: "Tell her the truth.",
      meters: { loyalty: "-m", heat: "+s", product: "+m" },
      cast: { marisol: { bond: 1 } },
      result: "She listens. Then she says she knew, and that she wanted to hear you say it. She keeps buttering the bread."
    },
    right: {
      label: "Lie. Say you move fish.",
      meters: { fear: "+s", product: "-m", heat: "-s" },
      cast: { marisol: { bond: -1 } },
      result: "“Fish,” she repeats. From then on, every time you come home, there's fish for dinner."
    }
  },
  {
    id: "all_the_rosa_interview",
    title: "On the Air",
    tags: ["town", "law"],
    when: { rank: { min: "runner" } },
    speaker: "rosa",
    background: "bg.radio",
    text: "{rosa} asks you, through a cousin, for [[an interview|an hour|a conversation]]. No names, no faces, [[voice changed by a machine|your voice disguised|a machine on your voice]]. “People should hear from [[someone inside|one of you|somebody who knows]],” she says. “[[Once.|Just once.|One time.]] Before they hear [[about you|your name|it from me]].”",
    left: {
      label: "Do the interview.",
      meters: { heat: "+m", loyalty: "-m", fear: "+s" },
      result: "Your voice comes out sounding like a robot with a cold. Half of Puerto Garza recognizes you anyway, from the way you say “honestly.”"
    },
    right: {
      label: "Say no, politely.",
      meters: { fear: "-s", loyalty: "+s", heat: "-m" },
      result: "You say no through the same cousin. {rosa} says she'll ask again. She's the kind of person who does."
    }
  }
]);
