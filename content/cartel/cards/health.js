// Old age (DESIGN.md 6.3 and 14.7). From 68 (tuning.oldAge, the default), health scares
// join the deck. Each adds 1 to health_scares. The third scare is the last card of the
// life, and both of its choices end In the Hammock, the one good death on the coast.
Game.pack("cartel").cards([

  {
    id: "health_the_heat",
    title: "The Heat",
    tags: ["home"],
    when: { age: { min: 68 }, count: { health_scares: { max: 1 } } },
    weight: 90,
    maxPerRun: 1,
    speaker: "narrator",
    background: "bg.home",
    text: "You faint in the [[market|plaza|church]] on the hottest day, in front of [[half the town|the bishop|a federal agent]]. The doctor says heat, heart, age. Working Monday [[draws heat|brings heat|draws attention]]. Resting [[costs product|costs you product|costs some product]] and fear.",
    left: {
      label: "Be back at work by Monday.",
      meters: { fear: "+s", heat: "+s", product: "+m" },
      add: { health_scares: 1 },
      result: "You're at work on Monday, in a chair by a fan. Everyone who comes in looks at the fan before they look at you."
    },
    right: {
      label: "Rest, as the doctor says.",
      meters: { fear: "-m", product: "-m", heat: "-s" },
      add: { health_scares: 1 },
      result: "You rest for a month in a hammock. The Company runs without you, which nobody says out loud and everybody notices."
    }
  },
  {
    id: "health_the_names",
    title: "Names",
    tags: ["home", "crew"],
    when: { age: { min: 68 }, count: { health_scares: { max: 1 } } },
    weight: 90,
    maxPerRun: 1,
    speaker: "narrator",
    background: "bg.home",
    text: "You call your [[grandson|driver|plaza boss]] by a man dead [[twenty|fifteen|thirty]] years. He answers politely, then makes a call you see through the window. Asking who [[costs loyalty|costs you loyalty|costs some loyalty]]. Laughing [[costs fear|costs you fear|costs some fear]].",
    left: {
      label: "Ask who he called.",
      meters: { fear: "+s", loyalty: "-m" },
      add: { health_scares: 1 },
      result: "He says it was his mother. You call her yourself. She says he did call, about you, and that she's praying for you."
    },
    right: {
      label: "Laugh it off.",
      meters: { fear: "-m", loyalty: "+s" },
      add: { health_scares: 1 },
      result: "You laugh, and he laughs, and the phone call is about a soccer game, he says. You let him have the lie. It's a kind one."
    }
  },
  {
    id: "health_the_clinic",
    title: "The Clinic Bed",
    tags: ["home", "town"],
    when: { age: { min: 68 }, count: { health_scares: { max: 1 } } },
    weight: 90,
    maxPerRun: 1,
    speaker: "narrator",
    background: "bg.clinic",
    text: "A week in the clinic with your [[name|plaque|initials]] over the door, the nurse [[the daughter of a man you killed|a girl from your street|a nun]]. The Partners count your days. Going home [[draws heat|brings heat|draws attention]]. Staying [[costs product|costs you product|costs some product]].",
    left: {
      label: "Ask to go home.",
      meters: { fear: "+s", heat: "+s", product: "+m" },
      add: { health_scares: 1 },
      result: "They let you go home, against advice. The nurse signs the form. She signs it very neatly."
    },
    right: {
      label: "Thank her.",
      meters: { fear: "-s", product: "-m", heat: "-s" },
      add: { health_scares: 1 },
      result: "You thank her every morning. She says you're welcome every morning, the same way. When you leave, she doesn't look up."
    }
  },
  {
    id: "health_the_last_season",
    title: "The Last Season",
    tags: ["home"],
    when: { age: { min: 68 }, count: { health_scares: { min: 2 } } },
    weight: 500,
    maxPerRun: 1,
    speaker: "narrator",
    background: "bg.home",
    text: "This time the doctor doesn't argue. A hammock faces the water, and the family sits by it, [[pretending not to count|bringing cold drinks|radio on low]]. The family [[costs product|costs you product|costs some product]]. The priest [[costs product|costs you product|costs some product]], and buys fear.",
    left: {
      label: "Send for the family.",
      meters: { loyalty: "+s", product: "-s" },
      end: "in_the_hammock",
      result: "They come up the coast road in every truck the family owns. Somebody brings a guitar. The stories about you get better with every round."
    },
    right: {
      label: "Send for Father Anselmo.",
      meters: { fear: "+s", product: "-s" },
      end: "in_the_hammock",
      result: "{anselmo} sits by the hammock and hears a confession that lasts until dark. He keeps his face very still. At the end he asks for a cold drink."
    }
  }
]);
