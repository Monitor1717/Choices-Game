// The late years (DESIGN.md 6.5). From 55 the coast gets harder to hold: the
// young ones circle, the body slows, and old business comes back. These cards
// swing hard, and harder from 62, so that most lives end before old age at 68 ends them.
Game.pack("cartel").cards([

  {
    id: "late_the_pier_steps",
    title: "The Steps",
    tags: ["crew", "town"],
    when: { age: { min: 55 } },
    weight: { base: 58, mods: [{ when: { rank: "patron" }, mul: 0.6 }, { when: { age: { min: 62 } }, mul: 1.5 }] },
    cooldown: 14,
    speaker: "narrator",
    background: "bg.docks",
    text: "There are [[thirty|forty|thirty-two]] stone steps down to the boats, and the young men watch your knees. Taking them [[costs fear|costs you fear|costs some fear]]. A ramp [[costs product|costs you product|costs some product]].",
    left: {
      label: "Keep taking the steps.",
      meters: { fear: "-l", heat: "-s" },
      result: "You take them every morning, one hand on the wall. Nobody says anything. Nobody needs to."
    },
    right: {
      label: "Pour a ramp over the steps.",
      meters: { product: "-l", loyalty: "+s" },
      result: "The ramp goes in by Sunday. The fishermen say it's a kindness to the old men. Everyone on the docks knows which old man."
    }
  },
  {
    id: "late_the_ready_one",
    title: "Ready",
    tags: ["crew", "rivals"],
    when: { age: { min: 55 } },
    weight: { base: 58, mods: [{ when: { rank: "patron" }, mul: 0.6 }, { when: { age: { min: 62 } }, mul: 1.5 }] },
    cooldown: 14,
    speaker: "narrator",
    slots: { kid: { person: "gunman" } },
    background: "bg.ranch",
    text: "{kid} is thirty, moves more in a month than you did in a year, and answers the radio first. Dressing him down [[costs loyalty|costs you loyalty|costs some loyalty]]. A seat beside you [[costs fear|costs you fear|costs some fear]].",
    left: {
      label: "Dress him down at the table.",
      meters: { fear: "+m", loyalty: "-l" },
      result: "You cut him down in front of the table. {kid.first} thanks you for the lesson. By Sunday half your drivers are eating at his mother's."
    },
    right: {
      label: "Give him a seat beside you.",
      meters: { loyalty: "+m", fear: "-l" },
      result: "{kid.first} sits beside you and is very useful. Within a season the drivers radio him first and you second, as a courtesy."
    }
  },
  {
    id: "late_the_heart_doctor",
    title: "The Specialist",
    tags: ["home", "law"],
    when: { age: { min: 55 } },
    weight: { base: 58, mods: [{ when: { rank: "patron" }, mul: 0.6 }, { when: { age: { min: 62 } }, mul: 1.5 }] },
    cooldown: 14,
    speaker: "narrator",
    background: "bg.clinic",
    text: "The clinic writes down a heart doctor in the capital, where federal police sit in every hotel lobby. The trip [[draws heat|brings heat|draws attention]]. Skipping it [[costs fear|costs you fear|costs some fear]], every time you sit down on the docks.",
    left: {
      label: "Skip the doctor. Keep working.",
      meters: { fear: "-l", product: "+s" },
      result: "You keep working. Some afternoons you have to sit down on the docks, and the men pretend to need a rest too."
    },
    right: {
      label: "Fly to the capital.",
      meters: { heat: "+l", loyalty: "+s" },
      result: "The doctor is excellent. So is the man from the federal police who reads a newspaper in the waiting room all three days."
    }
  },
  {
    id: "late_the_old_file",
    title: "An Old File",
    tags: ["law", "money"],
    when: { age: { min: 55 } },
    weight: { base: 58, mods: [{ when: { rank: "patron" }, mul: 0.6 }, { when: { age: { min: 62 } }, mul: 1.5 }] },
    cooldown: 14,
    speaker: "narrator",
    background: "bg.office",
    text: "A young prosecutor found a box from [[the eighties|before the free port|your first years]] with your name in it. Most of the others are dead. Fighting it [[draws heat|brings heat|draws attention]]. Losing the box [[costs product|costs you product|costs some product]].",
    left: {
      label: "Let the lawyers fight it.",
      meters: { heat: "+l", loyalty: "+s" },
      result: "Your lawyers bury her in motions. It works, slowly, and every motion puts your name back in the capital's papers."
    },
    right: {
      label: "Pay to lose the box.",
      meters: { product: "-l", heat: "-m" },
      result: "The box goes missing in a move between offices. It costs what a good season costs. The prosecutor is promoted somewhere far away."
    }
  },
  {
    id: "late_the_reading_glasses",
    title: "Small Print",
    tags: ["money", "crew"],
    when: { age: { min: 55 } },
    weight: { base: 58, mods: [{ when: { rank: "patron" }, mul: 0.6 }, { when: { age: { min: 62 } }, mul: 1.5 }] },
    cooldown: 14,
    speaker: "narrator",
    background: "bg.home",
    text: "The numbers in the ledger have started to blur, and the men see you squint. A nephew reading [[costs product|costs you product|costs some product]], a little at a time. Squinting and signing [[draws heat|brings heat|draws attention]].",
    left: {
      label: "Let a nephew read them to you.",
      meters: { product: "-l", loyalty: "+s" },
      result: "Your nephew reads beautifully. Within a year the numbers he reads are a little rounder than the ones on the page."
    },
    right: {
      label: "Squint and sign.",
      meters: { heat: "+m", fear: "-m" },
      result: "You sign what you're handed. One of the things you sign is a lease on a warehouse the federal police already know about."
    }
  },
  {
    id: "late_the_funerals",
    title: "Funerals",
    tags: ["town", "rituals"],
    when: { age: { min: 55 } },
    weight: { base: 58, mods: [{ when: { rank: "patron" }, mul: 0.6 }, { when: { age: { min: 62 } }, mul: 1.5 }] },
    cooldown: 14,
    speaker: "narrator",
    background: "bg.church",
    text: "Your old crew is going, [[one a month|two this spring|three since Easter]], and every funeral has a long lens across the street. Going [[draws heat|brings heat|draws attention]]. Flowers cost loyalty.",
    left: {
      label: "Go to every funeral.",
      meters: { heat: "+l", loyalty: "+m" },
      result: "You stand at every grave. The widows remember it. So does a wall in a federal office, where your photograph now has a lot of company."
    },
    right: {
      label: "Send flowers instead.",
      meters: { loyalty: "-l", heat: "-s" },
      result: "The wreaths are enormous. The sons of the men you buried notice that you sent wreaths."
    }
  },
  {
    id: "late_the_grandson",
    title: "The Roof",
    tags: ["home", "crew"],
    when: { age: { min: 55 } },
    weight: { base: 58, mods: [{ when: { rank: "patron" }, mul: 0.6 }, { when: { age: { min: 62 } }, mul: 1.5 }] },
    cooldown: 14,
    speaker: "narrator",
    background: "bg.rooftop",
    text: "Your [[grandson|sister's grandson|godson]], twelve, wants a lookout's radio. A radio [[draws heat|brings heat|draws attention]] to the family. School inland [[costs product|costs you product|costs some product]].",
    left: {
      label: "Give him a radio.",
      meters: { loyalty: "+s", heat: "+l" },
      result: "He's very good on the roofs. The federal police learn his name before his teachers do, and through him, your schedule."
    },
    right: {
      label: "Send him to school inland.",
      meters: { fear: "-m", product: "-m" },
      result: "The school is expensive and far away. He writes you angry letters for a year, then good ones. The street says you're getting soft."
    }
  },
  {
    id: "late_the_new_phones",
    title: "The New Phones",
    tags: ["loads", "watch"],
    when: { age: { min: 55 } },
    weight: { base: 58, mods: [{ when: { rank: "patron" }, mul: 0.6 }, { when: { age: { min: 62 } }, mul: 1.5 }] },
    cooldown: 14,
    speaker: "narrator",
    background: "bg.radio",
    text: "The young men run loads on phones that change every week. The old radio [[draws heat|brings heat|draws attention]]; the navy records it. Learning the phones [[costs product|costs you product|costs some product]].",
    left: {
      label: "Run your loads by radio.",
      meters: { product: "+s", heat: "+l" },
      result: "Your loads go the old way, on the old radio, on frequencies the navy has been recording since you were young."
    },
    right: {
      label: "Learn the phones.",
      meters: { product: "-l", fear: "+s" },
      result: "You learn them, badly, at the cost of a season's attention. The men respect the effort. The loads that season come in light."
    }
  },
  {
    id: "late_the_successor",
    title: "After You",
    tags: ["orders", "rivals"],
    when: { age: { min: 58 } },
    weight: { base: 58, mods: [{ when: { rank: "patron" }, mul: 0.6 }, { when: { age: { min: 62 } }, mul: 1.5 }] },
    cooldown: 14,
    speaker: "narrator",
    background: "bg.ranch",
    text: "At a christening someone asks who will sit where you sit. The patio goes quiet. Naming nobody [[costs loyalty|costs you loyalty|costs some loyalty]]. Naming someone [[costs fear|costs you fear|costs some fear]].",
    left: {
      label: "Refuse to name anyone.",
      meters: { fear: "+m", loyalty: "-l" },
      result: "The patio laughs, because you meant it to. Several men go home and begin, quietly, to plan for that."
    },
    right: {
      label: "Name someone.",
      meters: { fear: "-l", loyalty: "+s" },
      result: "You name a man. From that day the men bring him their problems first and bring you his answers."
    }
  },
  {
    id: "late_the_storm",
    title: "The Second Storm",
    tags: ["town", "money"],
    when: { age: { min: 62 } },
    weight: { base: 72, mods: [{ when: { rank: "patron" }, mul: 0.6 }, { when: { age: { min: 62 } }, mul: 1.5 }] },
    cooldown: 14,
    speaker: "narrator",
    background: "bg.beach",
    text: "A hurricane takes the docks, half the boats, and the church roof at {village}. Rebuilding [[costs product|costs you product|costs some product]]. Leaving it to the government [[costs loyalty|costs you loyalty|costs some loyalty]].",
    slots: { village: { pool: "village" } },
    left: {
      label: "Pay to rebuild it all.",
      meters: { product: "-l", loyalty: "+m" },
      result: "The docks go back up with your money and your name on nothing. The coast loves you for it. The Partners ask where the season went."
    },
    right: {
      label: "Let the government rebuild.",
      meters: { loyalty: "-l", fear: "-s" },
      result: "The government sends tents and a minister. People wait in line for water and remember who used to bring it."
    }
  },
  {
    id: "late_chem_the_lungs",
    title: "The Fumes",
    tags: ["home", "loads"],
    when: { origin: "chemist", age: { min: 50 } },
    weight: 60,
    cooldown: 14,
    speaker: "narrator",
    background: "bg.clinic",
    text: "Thirty years of cooking in shut sheds; the doctor holds your X-ray to the window. A student's batches cost product. Cooking on [[costs fear|costs you fear|costs some fear]] as the men hear you cough.",
    left: {
      label: "Hand the cooking to a student.",
      meters: { product: "-l", loyalty: "+s" },
      result: "Your student is careful and fast, and the batches come out a little cloudy. The buyers notice before you do."
    },
    right: {
      label: "Keep cooking with a mask on.",
      meters: { fear: "-l", product: "+s" },
      result: "The batches stay perfect. The men hear you coughing through the shed wall, and start asking {ines} questions instead of you."
    }
  },
  {
    id: "late_chem_the_recipe",
    title: "The Recipe",
    tags: ["rivals", "money"],
    when: { origin: "chemist", age: { min: 54 } },
    weight: 60,
    cooldown: 14,
    speaker: "narrator",
    background: "bg.ranch",
    text: "Your recipe lives only in your head, and two men have offered to write it down. Keeping it [[costs loyalty|costs you loyalty|costs some loyalty]]. Writing it down [[costs fear|costs you fear|costs some fear]].",
    left: {
      label: "Keep it in your head.",
      meters: { fear: "+m", loyalty: "-l" },
      result: "You keep it. You also start checking under your truck, and you notice who at the table stops meeting your eye."
    },
    right: {
      label: "Write it down for the Company.",
      meters: { fear: "-l", loyalty: "+s" },
      result: "You fill a school notebook in an afternoon. After that the Company is fond of you in the way people are fond of a paid-off car."
    }
  },
  {
    id: "late_chem_the_apprentice",
    title: "The Apprentice",
    tags: ["loads", "rivals"],
    when: { origin: "chemist", age: { min: 58 } },
    weight: 60,
    cooldown: 14,
    speaker: "narrator",
    background: "bg.clinic",
    text: "Your best student has opened a lab of his own up the coast, with your methods and cheaper prices. Shutting him down costs you the town's goodwill. Letting him run costs you the buyers, one at a time.",
    left: {
      label: "Have his lab shut down.",
      meters: { loyalty: "-l", fear: "+s" },
      result: "The lab burns on a Sunday. His mother comes to your door on Monday, and half the street watches her knock."
    },
    right: {
      label: "Let him run his lab.",
      meters: { product: "-l", loyalty: "+s" },
      result: "He sends you a bottle every Christmas with a polite card. Your buyers go to him first now, and to you after."
    }
  },
  {
    id: "late_pilot_the_long_landing",
    title: "The Long Landing",
    tags: ["loads"],
    when: { origin: "pilot", age: { min: 50 } },
    weight: 80,
    cooldown: 14,
    speaker: "narrator",
    background: "bg.night",
    text: "You misjudge the strip at dusk and put the wheels down long, with the fence coming up fast. Nobody's hurt. Grounding yourself costs the Company its best pilot. Flying on costs you the next fence.",
    left: {
      label: "Ground yourself. Train a kid.",
      meters: { product: "-l", loyalty: "+s" },
      result: "The kid is good and knows it, and he loses a load in his second month. The Company sends you the bill and the kid."
    },
    right: {
      label: "Keep flying the night runs.",
      meters: { fear: "-l", product: "+s" },
      result: "You fly them all, lower and slower. The ground crews see you check every gauge twice, and they start talking about it."
    }
  },
  {
    id: "late_pilot_the_new_plane",
    title: "The New Plane",
    tags: ["loads", "money"],
    when: { origin: "pilot", age: { min: 54 } },
    weight: 80,
    cooldown: 14,
    speaker: "narrator",
    background: "bg.ranch",
    text: "The Company buys a plane with a computer that does half your job, and asks you to learn it. Learning it costs a season on the ground. Refusing it costs you the Company's patience, which was never long.",
    left: {
      label: "Learn the new plane.",
      meters: { product: "-l", fear: "+s" },
      result: "You learn it in a season, cursing. By then two younger pilots have learned it too, and they fly your routes."
    },
    right: {
      label: "Keep flying the old plane.",
      meters: { loyalty: "-l", product: "+s" },
      result: "The old plane gets every load through. At the table they call you the museum, and stop asking your opinion."
    }
  }
]);
