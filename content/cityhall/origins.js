// Origins: the career a run starts in (DESIGN.md 19 and 23.4). One entry each.
// To add an origin: add an entry here, two intro cards, two endings, its own cards,
// and an art key for the reveal screen.
Game.pack("cityhall").origins([
  {
    id: "volunteer",
    title: "The Volunteer",
    blurb: "You are twenty-two, just out of college, and you believe in something. You have not decided what yet. Teddy Mulcahy needs someone to carry clipboards in the Ninth Ward.",
    weight: 10,
    art: "origin.volunteer",
    player: { age: 22, pronoun: "any" },
    start: {
      rank: "volunteer",
      meters: { scandal: 40, chest: 45, approval: 50, party: 50 },
      cast: {
        teddy:    { bond: 1, line: "Handed you a clipboard" },
        dorrance: { bond: 0, line: "Shook your hand once, at a picnic" },
        kubiak:   { bond: 0, line: "Has never heard of you" },
        june:     { status: "absent" }
      }
    },
    intro: ["intro_volunteer_1", "intro_volunteer_2"],
    ends: { party: { min: "back_to_school" } },
    endings: ["back_to_school", "the_whistle"]
  },
  {
    id: "steward",
    title: "The Shop Steward",
    blurb: "Twenty years at the bus garage, the last twelve as steward for the local. When the local votes, it votes the way you tell it, and the Club has noticed. You are forty-one.",
    weight: 10,
    art: "origin.steward",
    player: { age: 41, pronoun: "any" },
    start: {
      rank: "captain",
      meters: { scandal: 35, chest: 40, approval: 50, party: 50 },
      cast: {
        teddy:    { bond: 0, line: "Needs the local's votes" },
        kubiak:   { bond: 1, line: "Has known you since the strike" },
        june:     { status: "active", line: "Has heard every grievance twice" }
      }
    },
    intro: ["intro_steward_1", "intro_steward_2"],
    ends: { approval: { min: "the_hall_turns" } },
    endings: ["the_hall_turns", "the_pension_fund"]
  },
  {
    id: "lawyer",
    title: "The Lawyer",
    blurb: "A junior partner at Prescott and Vail, the firm that writes the city's contracts and then sues over them. The firm wants a friend on the council. You are thirty-one and very good on paper.",
    weight: 10,
    art: "origin.lawyer",
    player: { age: 31, pronoun: "any" },
    start: {
      rank: "captain",
      meters: { scandal: 35, chest: 60, approval: 40, party: 50 },
      cast: {
        teddy:     { bond: 0, line: "Thinks you talk like a contract" },
        lindqvist: { status: "active", bond: 1, line: "Taught you to bill" },
        june:      { status: "active", line: "Married you before law school" }
      }
    },
    intro: ["intro_lawyer_1", "intro_lawyer_2"],
    ends: { scandal: { max: "disbarred" } },
    endings: ["disbarred", "senior_partner"]
  },
  {
    id: "reporter",
    title: "The Reporter",
    blurb: "Twelve years covering City Hall for the Ledger. You know where the bodies are, and who buried them, and who filled out the permit. Now you want to try it from the inside. You are thirty-eight.",
    weight: 10,
    art: "origin.reporter",
    player: { age: 38, pronoun: "any" },
    start: {
      rank: "volunteer",
      meters: { scandal: 40, chest: 35, approval: 50, party: 40 },
      cast: {
        teddy:  { bond: -1, line: "Read everything you wrote about him" },
        delia:  { bond: 2, line: "Sat at the next desk for six years" },
        ada:    { bond: 1, line: "Your best source, once" },
        june:   { status: "absent" }
      }
    },
    intro: ["intro_reporter_1", "intro_reporter_2"],
    ends: { scandal: { min: "back_on_the_beat" } },
    endings: ["back_on_the_beat", "the_memoir"]
    },
  {
    id: "reformer",
    title: "The Reformer",
    blurb: "You ran against the Club in the Fourth Ward and won, the first time in thirty years. The Club has been very polite about it. You are forty-five, and the Club is waiting.",
    weight: 10,
    art: "origin.reformer",
    player: { age: 45, pronoun: "any" },
    unlock: { when: { type: ["arrest"], rank: { min: "alderman" } }, hint: "An alderman went out in handcuffs. Someone ran for the seat." },
    start: {
      rank: "alderman",
      meters: { scandal: 30, chest: 40, approval: 50, party: 50 },
      cast: {
        teddy:    { bond: -1, line: "Lost the Fourth Ward to you" },
        kubiak:   { bond: 0, line: "Sent flowers on election night" },
        gloria:   { bond: 0, line: "Has fought the Club alone for eight years" },
        june:     { status: "active", line: "Ran your campaign from the kitchen" }
      }
    },
    intro: ["intro_reformer_1", "intro_reformer_2"],
    ends: { party: { max: "one_of_them" } },
    endings: ["one_of_them", "the_reform_slate"]
  },
  {
    id: "pastor",
    title: "The Pastor",
    blurb: "Twenty-six years in the pulpit at St. Casimir's. When the congregation votes, it votes the way you pray, and everyone at City Hall knows it. You are fifty-two, and the Club has made you a captain.",
    weight: 10,
    art: "origin.pastor",
    player: { age: 52, pronoun: "any" },
    unlock: { when: { rank: { min: "council_president" } }, hint: "Somebody ran the council. Somebody prayed for them." },
    start: {
      rank: "captain",
      meters: { scandal: 24, chest: 45, approval: 55, party: 55 },
      cast: {
        teddy:    { bond: 0, line: "Sits in the third pew before elections" },
        kowal:    { bond: 1, line: "Has sat in the same pew for sixty years" },
        june:     { status: "active", line: "Plays the organ and keeps the books" }
      }
    },
    intro: ["intro_pastor_1", "intro_pastor_2"],
    ends: { scandal: { max: "the_collection_plate" } },
    endings: ["the_collection_plate", "the_sermon"]
  }
]);
