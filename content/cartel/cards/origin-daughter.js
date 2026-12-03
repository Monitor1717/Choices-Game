// The Daughter's own cards. Her father's chair, her father's enemies, and a family that
// is polite to her face. Three of them form the arc that can end in Your Father's Daughter.
Game.pack("cartel").cards([

  // ---- Arc: Your Father's Daughter ----
  {
    id: "daughter_the_cousin",
    title: "The Cousin",
    arc: "daughter_chair",
    tags: ["rivals", "home"],
    when: { origin: "daughter", turn: { min: 4 } },
    weight: 50,
    maxPerRun: 1,
    speaker: "cousin",
    slots: { cousin: { person: "gunman" } },
    background: "bg.ranch",
    text: "Your cousin {cousin} sits [[in your father's chair|at the head of the table]] now, to keep it warm, and the men report to him, out of respect. Leaving it [[costs fear|costs you fear|costs some fear]]. Taking it back [[costs loyalty|costs you loyalty|costs some loyalty]].",
    left: {
      label: "Let him keep the chair.",
      meters: { fear: "-m", loyalty: "+s" },
      result: "He keeps it warm. He also keeps the men, the trucks, and the ledger, all out of respect. {ines} looks at you across the table and says nothing."
    },
    right: {
      label: "Take the chair back.",
      meters: { fear: "+m", loyalty: "-m" },
      set: ["arc_daughter_cousin"],
      result: "You sit in it at lunch, in front of everyone. {cousin.first} smiles and moves down one seat. He has a very good smile."
    }
  },
  {
    id: "daughter_the_letter",
    title: "The Letter",
    arc: "daughter_chair",
    tags: ["home", "orders"],
    when: { origin: "daughter", flags: { has: ["arc_daughter_cousin"] }, since: { arc_daughter_cousin: { min: 3 } }, cast: { evaristo: { status: "away" } } },
    weight: 70,
    maxPerRun: 1,
    speaker: "evaristo",
    background: "bg.clinic",
    text: "A letter from {evaristo} in the capital, in a shaking hand. He has heard about your cousin. He writes what he'd do, [[in four lines|in one sentence|without using the word]], and signs that he loves you. If anyone else reads it, it's an order with your father's name on it.",
    left: {
      label: "Keep it. Read it again.",
      meters: { fear: "+m", heat: "+s" },
      set: ["arc_daughter_letter"],
      result: "You read it every night for a week. By the end of the week you have it by heart, including the four lines."
    },
    right: {
      label: "Burn the letter.",
      meters: { fear: "-m", loyalty: "+s", heat: "-s" },
      result: "You burn it in the ashtray in his office. You keep the last line, torn off, in your wallet."
    }
  },
  {
    id: "daughter_the_funeral",
    title: "The Funeral",
    arc: "daughter_chair",
    tags: ["rituals", "rivals"],
    when: { origin: "daughter", flags: { has: ["arc_daughter_letter"] }, since: { arc_daughter_letter: { min: 3 } }, cast: { evaristo: { status: "away" } } },
    weight: 70,
    maxPerRun: 1,
    speaker: "narrator",
    background: "bg.church",
    text: "{evaristo} is buried in Puerto Garza, and your cousin stands at the front accepting condolences [[like a man accepting a job|with your father's watch on]]. Grieving [[costs fear|costs you fear|costs some fear]]. Killing him [[costs loyalty|costs you loyalty|costs some loyalty]].",
    left: {
      label: "Let the funeral be a funeral.",
      meters: { fear: "-m", loyalty: "+m" },
      cast: { evaristo: { status: "dead" } },
      result: "You bury your father. Your cousin carries the coffin, at the front. Everyone at the graveside notices who's carrying it."
    },
    right: {
      label: "Have your cousin killed.",
      meters: { fear: "+xl", loyalty: "-m" },
      end: "your_fathers_daughter",
      result: "You do what the letter said, after the last handful of dirt."
    }
  },

  // ---- The ranch ----
  {
    id: "daughter_the_suitor",
    title: "Sunday Lunch",
    tags: ["home", "rituals"],
    when: { origin: "daughter", flags: { has: ["daughter_stalled"] } },
    maxPerRun: 1,
    speaker: "suitor",
    slots: { suitor: { person: "gunman" } },
    background: "bg.ranch",
    text: "{suitor} has come to Sunday lunch [[four|six|eight]] weeks running with a ledger of his trucks. He'd like a date. Sending him home [[costs loyalty|costs you loyalty|costs some loyalty]]. A distant date [[costs fear|costs you fear|costs some fear]].",
    left: {
      label: "Send him home with the flowers.",
      meters: { fear: "+m", loyalty: "-m" },
      cast: { partners: { bond: -1 } },
      result: "He takes the flowers home to his mother, who calls the Partners before he's out of the drive."
    },
    right: {
      label: "Set a date, far away.",
      meters: { loyalty: "+m", fear: "-m" },
      result: "You set a date two years out. The Partners are delighted. {suitor.first} is delighted. You've bought two years."
    }
  },
  {
    id: "daughter_the_old_guard",
    title: "The Old Guard",
    tags: ["crew", "orders"],
    when: { origin: "daughter", flags: { has: ["daughter_refused"] } },
    maxPerRun: 1,
    speaker: "tavo",
    background: "bg.ranch",
    text: "{tavo} and the [[four|three|five]] oldest men ask, hats in hand, for [[their routes|their pensions|nothing to change]]. The young men watch. No change [[costs product|costs you product|costs some product]]. Pensions cost loyalty.",
    left: {
      label: "Promise nothing changes.",
      meters: { loyalty: "+m", product: "-s" },
      cast: { tavo: { bond: 1 } },
      result: "The old men shake your hand one at a time. The young men go back to work, and start counting how long the old men have left."
    },
    right: {
      label: "Promise them pensions.",
      meters: { fear: "+s", loyalty: "-s", product: "-s" },
      result: "Pensions, and a house on the beach for each of them. They take it. By spring the old guard is fishing, and the young men report to you."
    }
  },
  {
    id: "daughter_ines_lesson",
    title: "Ledgers",
    tags: ["money", "orders"],
    when: { origin: "daughter", cast: { ines: { status: "active", bond: { min: 1 } } } },
    maxPerRun: 1,
    speaker: "ines",
    background: "bg.office",
    text: "{ines} shows you the books your father never let you see: [[eleven|nine|fourteen]] families, [[thirty|forty|twenty-six]] police chiefs, a bishop, and a line that just says “the Americans.” She asks if you want to know what that line costs.",
    left: {
      label: "Ask what the line costs.",
      meters: { fear: "+m", heat: "+m", product: "+s" },
      cast: { ines: { bond: 1 } },
      result: "She shows you. You don't sleep that night. In the morning you ask her to show you again, slower."
    },
    right: {
      label: "Close the book for now.",
      meters: { loyalty: "+s", fear: "-s", product: "-s" },
      result: "She closes the book. “Your father said that too,” she says. “For about ten years.”"
    }
  },

  // ---- Heir (DESIGN.md 14.11) ----
  {
    id: "daughter_heir_the_last_one",
    title: "The Last One's Debts",
    tags: ["orders", "home"],
    when: { origin: "daughter", flags: { has: ["heir"] }, last: {}, turn: { max: 12 } },
    weight: 40,
    maxPerRun: 1,
    speaker: "ines",
    background: "bg.office",
    text: "{ines} brings what {last.name} left: promises to [[three families|a navy captain|a mayor]], a debt to [[the Partners|the church]], and people waiting for you to [[slip|be gone]]. Tearing them up [[costs loyalty|costs you loyalty|costs some loyalty]]. Honoring them [[costs product|costs you product|costs some product]].",
    left: {
      label: "Tear up the promises.",
      meters: { fear: "+s", loyalty: "-m", product: "+s" },
      result: "You tear the list in half in front of {ines}. She picks up both halves and files them, because somebody on that list will remember."
    },
    right: {
      label: "Honor the promises.",
      meters: { loyalty: "+m", product: "-s" },
      result: "You keep every promise on the list. It costs a year of profit. The families who were owed start calling you by your father's title."
    }
  }
]);
