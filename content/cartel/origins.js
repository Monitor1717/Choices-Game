// Origins: the life a run starts in (DESIGN.md 19 and 22.4). One entry each.
// To add an origin: add an entry here, two intro cards, two endings, its own cards,
// and an art key for the reveal screen.
Game.pack("cartel").origins([
  {
    id: "lookout",
    title: "The Lookout",
    blurb: "You grew up in Puerto Garza and you notice things. The Company pays you to notice them from a rooftop, with a radio. You're eighteen and you owe nobody yet.",
    weight: 10,
    art: "origin.lookout",
    player: { age: 18, pronoun: "any" },
    start: {
      rank: "lookout",
      meters: { heat: 45, product: 45, fear: 50, loyalty: 50 },
      cast: {
        tavo:     { bond: 1, line: "Gave you the radio" },
        evaristo: { bond: 0, line: "Has never heard of you" },
        marisol:  { status: "absent" }
      }
    },
    intro: ["intro_lookout_1", "intro_lookout_2"],
    ends: { fear: { min: "just_a_kid" } },
    endings: ["just_a_kid", "what_the_roof_saw"]
  },
  {
    id: "fisherman",
    title: "The Fisherman",
    blurb: "You own a boat and a debt, and the debt is bigger. The Company has noticed that your boat can carry more than fish. You're thirty-six.",
    weight: 10,
    art: "origin.fisherman",
    player: { age: 36, pronoun: "he" },
    start: {
      rank: "runner",
      meters: { heat: 35, product: 40, fear: 40, loyalty: 45 },
      cast: {
        tavo:     { bond: 0, line: "Wants to rent your boat" },
        evaristo: { bond: 0, line: "Has never heard of you" },
        marisol:  { status: "active", bond: 1, line: "Your wife, who keeps the boat's books" }
      }
    },
    intro: ["intro_fisherman_1", "intro_fisherman_2"],
    ends: { product: { min: "behind_on_both" } },
    endings: ["behind_on_both", "registered_owner"]
  },
  {
    id: "chemist",
    title: "The Chemist",
    blurb: "You trained as a pharmacist and came home to a counter that sells aspirin. The Company pays for precision. You're twenty-nine.",
    weight: 10,
    art: "origin.chemist",
    player: { age: 29, pronoun: "any" },
    start: {
      rank: "runner",
      meters: { heat: 35, product: 50, fear: 40, loyalty: 45 },
      cast: {
        ines:     { bond: 0, line: "Hired you, and checks your numbers" },
        tavo:     { bond: -1, line: "Does not see what you are for" },
        evaristo: { bond: 0, line: "Has heard you are precise" }
      }
    },
    intro: ["intro_chemist_1", "intro_chemist_2"],
    ends: { heat: { max: "the_lab" } },
    endings: ["the_lab", "free_agent"]
  },
  {
    id: "cop",
    title: "The Cop",
    blurb: "You're a town police officer, on the Company's payroll for nine years like most of the station. Now the Company wants more than your looking away.",
    weight: 10,
    art: "origin.cop",
    player: { age: 40, pronoun: "any" },
    start: {
      rank: "runner",
      meters: { heat: 30, product: 45, fear: 45, loyalty: 40 },
      cast: {
        tavo:     { bond: 1, line: "Has paid you for nine years" },
        ruelas:   { bond: 0, line: "Outranks everyone in a uniform" },
        evaristo: { bond: 0, line: "Knows your badge number" }
      }
    },
    intro: ["intro_cop_1", "intro_cop_2"],
    ends: { loyalty: { min: "badge_and_envelope" } },
    endings: ["badge_and_envelope", "honest_arrest"]
  },
  {
    id: "pilot",
    title: "The Pilot",
    blurb: "You fly small planes north for anyone who pays, and the Company pays best. You know every dirt strip on the coast by its bumps. You're thirty-three.",
    weight: 10,
    art: "origin.pilot",
    player: { age: 33, pronoun: "any" },
    unlock: { when: { ending: ["extradited"], rank: { min: "lieutenant" } }, hint: "Someone flew north and did not come back." },
    start: {
      rank: "runner",
      meters: { heat: 40, product: 50, fear: 40, loyalty: 35 },
      cast: {
        tavo:     { bond: 0, line: "Books your flights" },
        ruelas:   { bond: -1, line: "Has radar, and opinions" },
        dunleavy: { status: "active", bond: 0, line: "Buys what you land" }
      }
    },
    intro: ["intro_pilot_1", "intro_pilot_2"],
    ends: { heat: { max: "forced_down" } },
    endings: ["forced_down", "over_the_weight"]
  },
  {
    id: "daughter",
    title: "The Daughter",
    blurb: "Your father was the Patrón, and now he's an old man in a clinic in the capital. Everyone at the ranch is polite to you, and everyone is counting.",
    weight: 10,
    art: "origin.daughter",
    player: { age: 27, pronoun: "she" },
    unlock: { when: { type: ["death"], rank: { min: "plaza_boss" } }, hint: "The chair has to go to someone." },
    start: {
      rank: "lieutenant",
      meters: { heat: 35, product: 60, fear: 40, loyalty: 45 },
      flags: ["chair_empty"],
      cast: {
        evaristo: { status: "away", bond: 2, line: "Your father, failing, in the capital" },
        ines:     { bond: 1, line: "Taught you to read a ledger" },
        tavo:     { bond: -1, line: "Calls you mija, and counts" },
        partners: { bond: -1, line: "Have a husband in mind for you" }
      }
    },
    heir: [
      { when: { last: { rank: { min: "plaza_boss" }, type: ["death", "arrest"] } },
        chance: 0.5,
        start: { meters: { fear: 10 } } }
    ],
    intro: ["intro_daughter_1", "intro_daughter_2"],
    ends: { loyalty: { min: "polite" } },
    endings: ["polite", "your_fathers_daughter"]
  }
]);
