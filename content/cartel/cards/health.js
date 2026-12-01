// Old age (DESIGN.md 6.3 and 14.7). From 68 (tuning.oldAge, the default), health scares
// join the deck. Each adds 1 to health_scares. The third scare is the last card of the
// life, and both of its choices end In the Hammock, the one good death on the coast.
Game.pack("cartel").cards([

  {
    id: "health_the_heat",
    title: "The Heat",
    tags: ["home"],
    when: { age: { min: 68 }, count: { health_scares: { max: 1 } } },
    weight: 32,
    maxPerRun: 1,
    speaker: "narrator",
    background: "bg.home",
    text: "You faint in the [[market|plaza|church]] on the hottest day of the year, in front of [[half the town|the bishop|a federal agent buying mangoes]]. The doctor says it's the heat, and your heart, and your age, in that order.",
    left: {
      label: "Rest, as the doctor says.",
      meters: { fear: "-m", product: "-m", heat: "-s" },
      add: { health_scares: 1 },
      result: "You rest for a month in a hammock. The Company runs without you, which nobody says out loud and everybody notices."
    },
    right: {
      label: "Be back at work by Monday.",
      meters: { fear: "+s", heat: "+s", product: "+m" },
      add: { health_scares: 1 },
      result: "You're at work on Monday, in a chair by a fan. Everyone who comes in looks at the fan before they look at you."
    }
  },
  {
    id: "health_the_names",
    title: "Names",
    tags: ["home", "crew"],
    when: { age: { min: 68 }, count: { health_scares: { max: 1 } } },
    weight: 32,
    maxPerRun: 1,
    speaker: "narrator",
    background: "bg.home",
    text: "You call your [[grandson|driver|plaza boss]] by the name of a man who has been dead for [[twenty|fifteen|thirty]] years. He answers to it, politely. Then he goes outside and makes a phone call you can see through the window.",
    left: {
      label: "Laugh it off.",
      meters: { fear: "-m", loyalty: "+s" },
      add: { health_scares: 1 },
      result: "You laugh, and he laughs, and the phone call is about a soccer game, he says. You let him have the lie. It's a kind one."
    },
    right: {
      label: "Ask who he called.",
      meters: { fear: "+s", loyalty: "-m" },
      add: { health_scares: 1 },
      result: "He says it was his mother. You call her yourself. She says he did call, about you, and that she's praying for you."
    }
  },
  {
    id: "health_the_clinic",
    title: "The Clinic Bed",
    tags: ["home", "town"],
    when: { age: { min: 68 }, count: { health_scares: { max: 1 } } },
    weight: 32,
    maxPerRun: 1,
    speaker: "narrator",
    background: "bg.clinic",
    text: "A week in the clinic you paid for, in the wing with your [[name|plaque|initials]] over the door. The nurse who changes your sheets is [[the daughter of a man you killed|a girl from your street|a nun]]. She's very gentle with you.",
    left: {
      label: "Thank her.",
      meters: { fear: "-s", product: "-m", heat: "-s" },
      add: { health_scares: 1 },
      result: "You thank her every morning. She says you're welcome every morning, the same way. When you leave, she doesn't look up."
    },
    right: {
      label: "Ask to go home.",
      meters: { fear: "+s", heat: "+s", product: "+m" },
      add: { health_scares: 1 },
      result: "They let you go home, against advice. The nurse signs the form. She signs it very neatly."
    }
  },
  {
    id: "health_the_last_season",
    title: "The Last Season",
    tags: ["home"],
    when: { age: { min: 68 }, count: { health_scares: { min: 2 } } },
    weight: 60,
    maxPerRun: 1,
    speaker: "narrator",
    background: "bg.home",
    text: "The third time isn't a scare. They hang a hammock on the porch for you, facing the water, and the family takes turns sitting beside it, [[pretending not to count|bringing cold drinks|with the radio on low]].",
    left: {
      label: "Send for the family.",
      meters: { loyalty: "+s", product: "-s" },
      end: "in_the_hammock",
      result: "They come, all of them, in their good clothes. Somebody brings tamales. You hear a lot of good stories about yourself, most of them true."
    },
    right: {
      label: "Send for Father Anselmo.",
      meters: { fear: "+s", product: "-s" },
      end: "in_the_hammock",
      result: "{anselmo} sits by the hammock and hears a confession that lasts until dark. He keeps his face very still. At the end he asks for a cold drink."
    }
  }
]);
