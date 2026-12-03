// Second endings for four character arcs, and the cooperation route's fourth
// ending (DESIGN.md 7.7). Each card is the last beat of an arc that is already
// running elsewhere: Renzo (arc-renzo.js), Bernie (arc-bernie.js), Mrs. Dunleavy
// (arc-dunleavy.js), Prokop (arc-prokop.js), and Okoro (arc-okoro.js).
Game.pack("mafia").cards([

  // ---- Renzo: Codefendants ----
  {
    id: "renzo_codefendants",
    title: "Side by Side",
    arc: "renzo",
    tags: ["law", "crew"],
    when: { rank: { min: "capo" }, meters: { heat: { min: 80 } }, cast: { renzo: { status: "active", bond: { min: 2 } } } },
    weight: 48,
    maxPerRun: 1,
    speaker: "renzo",
    background: "bg.precinct",
    text: "The indictment has two names on it, yours and {renzo}'s. The government would drop him for one sentence about you, and he called you first. Telling him to take it [[costs face|costs you face|costs some face]] and loyalty. Going down together [[costs face|costs you face|costs some face]] too.",
    left: {
      label: "Tell him to take it.",
      meters: { loyalty: "-m", respect: "-m" },
      cast: { renzo: { status: "gone", bond: -1 } },
      result: "You tell him to take the deal. He cries on the phone and takes it. He moves to Arizona, and the government gets a sentence about you."
    },
    right: {
      label: "Refuse. Go down together.",
      meters: { loyalty: "+m", respect: "-s" },
      end: "codefendants",
      result: "{renzo} hangs up on his lawyer and calls you back to say thank you. He talks for an hour. Somebody else is listening to all of it."
    }
  },

  // ---- Bernie: Till Death ----
  {
    id: "bernie_till_death",
    title: "Home",
    arc: "bernie",
    tags: ["home", "law"],
    when: { flags: { has: ["okoro_at_the_house"], lacks: ["arc_bernie_done"] }, since: { okoro_at_the_house: { min: 3 } },
            cast: { bernie: { status: "active", bond: { max: -2 } } } },
    weight: 70,
    maxPerRun: 1,
    speaker: "bernie",
    background: "bg.home",
    text: "{bernie} has stopped asking where you go at night. Tonight, at the kitchen table, {bernie.he} asks if there's anything you want to say. The truth could cost you {bernie.him}. A lie costs you the last chance.",
    left: {
      label: "Tell the truth, all of it.",
      meters: { respect: "-m", cash: "-s" },
      set: ["arc_bernie_done"],
      cast: { bernie: { bond: 2 } },
      result: "You tell {bernie.him} everything, until two in the morning. {bernie} listens without a word, and then makes coffee, and stays."
    },
    right: {
      label: "Lie. Say there's nothing.",
      meters: { loyalty: "+s", heat: "+s" },
      end: "till_death",
      result: "You say there's nothing. {bernie} nods and says goodnight, and you go up first, the way you always do."
    }
  },

  // ---- Mrs. Dunleavy: Her Own ----
  {
    id: "dunleavy_her_own",
    title: "The Commission",
    arc: "dunleavy",
    tags: ["law", "rivals"],
    when: { flags: { has: ["dock_ally"] }, since: { dock_ally: { min: 5 } }, cast: { dunleavy: { status: "active" } } },
    weight: 60,
    maxPerRun: 1,
    speaker: "dunleavy",
    background: "bg.docks",
    text: "The Waterfront Commission is leaning on the Local, hard. {dunleavy} says not to worry. She says she has always taken care of her own. Pulling off the waterfront costs a fortune. Trusting her bets on a woman who looks after her own first.",
    left: {
      label: "Get off the waterfront.",
      meters: { cash: "-l", respect: "-s" },
      clear: ["dock_ally"],
      result: "You pull every man and every crate off the piers before Monday. The Commission finds nothing of yours. The Local finds it very rude."
    },
    right: {
      label: "Trust her.",
      meters: { loyalty: "+s", cash: "-s" },
      end: "her_own",
      result: "You trust her. She has never once lied to you, which is true, and which you think about later, a great deal."
    }
  },

  // ---- Prokop: Off Duty ----
  {
    id: "prokop_off_duty",
    title: "Double",
    arc: "prokop",
    tags: ["law", "money"],
    when: { flags: { has: ["arc_prokop_paying"], lacks: ["arc_prokop_done"] }, cast: { prokop: { status: "active", bond: { max: 0 } } } },
    weight: 60,
    maxPerRun: 1,
    speaker: "prokop",
    background: "bg.street",
    text: "{prokop} wants double this month, and next month, and every month. He doesn't say what happens if you stop paying. Paying double bleeds you every month. Stopping means finding out.",
    left: {
      label: "Pay double.",
      meters: { cash: "-l", respect: "-s" },
      cast: { prokop: { bond: 1 } },
      result: "You pay double. {prokop} thanks you, counts it in front of you, and buys his wife a coat that costs more than his car."
    },
    right: {
      label: "Stop paying.",
      meters: { cash: "+m", respect: "-s" },
      end: "off_duty",
      result: "You stop paying. {prokop} doesn't call. A week later he's off duty, in plain clothes, waiting in your parking garage."
    }
  },

  // ---- Okoro: The Last Case ----
  {
    id: "okoro_the_last_case",
    title: "The Last Case",
    arc: "okoro",
    tags: ["law", "orders"],
    when: { rank: "boss", flags: { has: ["fed_contact"], lacks: ["fed_pulled"] } },
    weight: 60,
    maxPerRun: 1,
    speaker: "okoro",
    background: "bg.precinct",
    text: "{okoro} took everyone above you, one at a time, with your help. You're in the chair now. She wants one last meeting at the laundromat. Meeting her could end it, either way. Burning her number [[costs a fortune|costs a small fortune|costs a great deal]] in lawyers.",
    left: {
      label: "Burn her number.",
      meters: { cash: "-l", loyalty: "-m" },
      clear: ["fed_contact"],
      cast: { okoro: { bond: -2 } },
      result: "You burn the number and the shoe it was in. {okoro} doesn't call again. She doesn't need to. She has years of you on tape."
    },
    right: {
      label: "Meet her.",
      meters: { respect: "+s", heat: "+s" },
      end: "the_last_case",
      result: "You meet her. She's folding towels. She says she's sorry, and she seems to mean it, and then the door behind you opens."
    }
  }
]);
