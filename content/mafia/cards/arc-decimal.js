// Decimal's arc, "The Numbers" (DESIGN.md 11.3). The offshore book, the points, Mrs.
// Dunleavy's offer, and the FBI's. Exits: partner (his bond feeds the Offshore
// lifeline), poached (Cash falls for a long time), cooperating (The Ledger), or dead
// by your choice. Memories are in cast.js. Flags: arc_decimal_book,
// arc_decimal_points, arc_decimal_poached, arc_decimal_kept, arc_decimal_done.
Game.pack("mafia").cards([

  {
    id: "decimal_the_offshore_book",
    title: "The Island",
    arc: "decimal",
    tags: ["money", "vice"],
    when: { turn: { min: 8 }, cast: { decimal: { status: "active" } }, flags: { lacks: ["arc_decimal_book"] } },
    weight: 35,
    maxPerRun: 1,
    speaker: "decimal",
    background: "bg.office",
    text: "{decimal} [[has|is pitching|wants to open]] a sports book on an island [[in the Caribbean|off Honduras|nobody has heard of]] with no extradition treaty and [[a very fast phone line|a very fast fax machine|two very fast phone lines]]. It prints money, he [[says|swears|promises]], and money that fast draws the FBI. Keeping the book local keeps it [[small|modest|safe]].",
    left: {
      label: "Open the offshore book.",
      meters: { cash: "+l", heat: "+m" },
      set: ["arc_decimal_book"],
      cast: { decimal: { bond: 1 } },
      add: { style_greedy: 1 },
      result: "The island opens on a Sunday, for the playoffs. By Monday it has paid for itself. By Friday the FBI has a new folder with a palm tree on it."
    },
    right: {
      label: "Keep it local.",
      meters: { cash: "-s", respect: "-s" },
      set: ["arc_decimal_book"],
      cast: { decimal: { bond: -1 } },
      result: "You keep the book local, in a back room, with pencils. {decimal} sighs at the pencils every time he walks past them."
    }
  },
  {
    id: "decimal_points",
    title: "Points",
    arc: "decimal",
    tags: ["money", "crew"],
    when: { flags: { has: ["arc_decimal_book"], lacks: ["arc_decimal_points"] }, since: { arc_decimal_book: { min: 4 } },
            cast: { decimal: { status: "active" } } },
    weight: 38,
    maxPerRun: 1,
    speaker: "decimal",
    background: "bg.office",
    text: "{decimal} [[has run the numbers on himself|has done the math on himself|audited himself]]. He brings in [[a fifth|nearly a fifth|a good fifth]] of what your crew earns and keeps a fiftieth. He'd like four points. Paying him tells the crew a bookkeeper outranks them. Refusing risks the man who does your numbers.",
    left: {
      label: "Give him the points.",
      meters: { cash: "-m", loyalty: "-s" },
      set: ["arc_decimal_points"],
      cast: { decimal: { bond: 1, remember: "got_points" } },
      result: "You give him four points. The crew says you're paying a calculator. The calculator buys a [[condominium|boat|second car]] and works twice as hard."
    },
    right: {
      label: "Refuse. He isn't made.",
      meters: { cash: "+s", respect: "+s" },
      set: ["arc_decimal_points"],
      cast: { decimal: { bond: -1, remember: "shorted_points" } },
      result: "{decimal} folds the chart into quarters and puts it in his pocket. “I know,” he says. “I can't ever be. I was asking anyway.”"
    }
  },
  {
    id: "decimal_poached",
    title: "A Better Offer",
    arc: "decimal",
    tags: ["rivals", "money"],
    when: { flags: { has: ["arc_decimal_points"], lacks: ["arc_decimal_poached", "arc_decimal_kept"] }, since: { arc_decimal_points: { min: 4 } },
            cast: { decimal: { status: "active" }, dunleavy: { status: "active" } } },
    weight: 55,
    maxPerRun: 1,
    speaker: "decimal",
    background: "bg.docks",
    text: "{dunleavy} has offered {decimal} the union's pension fund to manage, a real office with [[a window|a window and a plant|his name on the door]], and a business card with no lies on it. Matching it [[costs money|costs cash|costs you money]]. Letting him go costs you the man who runs your book.",
    left: {
      label: "Match the union's offer.",
      meters: { cash: "-m", loyalty: "-s" },
      set: ["arc_decimal_kept"],
      cast: { decimal: { bond: 1 }, dunleavy: { bond: -1 } },
      result: "You match it, window and all. {decimal} stays. {dunleavy} sends you a note that says only “Noted,” in green ink."
    },
    right: {
      label: "Let him go.",
      meters: { cash: "-m", respect: "-s" },
      set: ["arc_decimal_poached"],
      cast: { decimal: { status: "away" }, dunleavy: { bond: 1 } },
      result: "{decimal} goes to the union hall with a box of spreadsheets. Your book is run by a nephew now. The money falls, slowly, every week."
    }
  },
  {
    id: "decimal_the_book_falls",
    title: "The Nephew's Book",
    tags: ["money"],
    when: { flags: { has: ["arc_decimal_poached"] } },
    weight: 16,
    cooldown: 8,
    speaker: "narrator",
    background: "bg.office",
    text: "Since {decimal} left, the book is run by somebody's nephew who adds on his fingers. It's off again this week, and not in your favor. Firing him costs you his uncle. Keeping him costs you money every week.",
    left: {
      label: "Fire the nephew.",
      meters: { cash: "-s", loyalty: "-s" },
      result: "You fire him. His uncle stops speaking to you. The next nephew is no better, but at least he's afraid."
    },
    right: {
      label: "Eat the loss.",
      meters: { cash: "-m", respect: "+s" },
      result: "You eat it. The nephew thanks you, and buys a calculator, and doesn't know how to turn it on."
    }
  },
  {
    id: "decimal_the_fbi",
    title: "A Job Offer",
    arc: "decimal",
    tags: ["law", "money"],
    when: { flags: { has: ["arc_decimal_kept"], lacks: ["arc_decimal_done"] }, since: { arc_decimal_kept: { min: 4 } },
            cast: { decimal: { status: "active" } } },
    weight: 60,
    maxPerRun: 1,
    speaker: "decimal",
    background: "bg.night",
    text: [
      { when: { cast: { decimal: { remembers: "shorted_points" } } },
        say: "{decimal} says the FBI offered him a job. Immunity, a new name, and somebody who would finally appreciate his work. He's telling you so you know. He hasn't mentioned the points in years." },
      "{decimal} says the FBI offered him a job. Immunity, a new name, and somebody who would finally appreciate his work. He is telling you because he said no, and he wants you to know he said no."
    ],
    left: {
      label: "Thank him for telling you.",
      meters: { loyalty: "-s", cash: "-s" },
      set: ["arc_decimal_done"],
      schedule: [{ card: "decimal_the_ledger", in: [4, 9], note: "Decimal keeps records. Of everything." }],
      result: "You thank him, and give him a watch. He wears it every day. He checks it a lot, as if he were waiting for something."
    },
    right: {
      label: "Make sure he never says yes.",
      meters: { heat: "+l", cash: "-m" },
      set: ["arc_decimal_done"],
      cast: { decimal: { status: "dead" } },
      add: { style_violent: 1 },
      result: "{decimal} goes to the island and doesn't come back. The book dies with him. Nobody else can read the spreadsheets."
    }
  },
  {
    id: "decimal_the_ledger",
    kind: "scheduled",
    title: "Exhibit Forty",
    tags: ["law"],
    when: { cast: { decimal: { status: "active" } } },
    speaker: "narrator",
    background: "bg.precinct",
    warning: "{renzo} says Decimal has been seen with a man in a very ordinary suit.",
    text: "{decimal} hasn't been to the office in a week. Somebody saw him downtown with a man in a very ordinary suit. Trusting him bets everything on him. Burning the books [[costs a fortune|costs a small fortune|costs a great deal]].",
    left: {
      label: "Trust him. Do nothing.",
      meters: { loyalty: "+s", heat: "+s" },
      end: "the_ledger",
      result: "You trust him. He was always honest about numbers. He's very honest about yours."
    },
    right: {
      label: "Burn the books.",
      meters: { cash: "-l", heat: "+m" },
      cast: { decimal: { status: "gone" } },
      result: "You burn every paper he ever touched. It takes two nights. The case collapses into a much smaller case, which you can afford."
    }
  }
]);
