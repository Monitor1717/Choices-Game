// Twists: one sentence and one extra meter move that the engine can attach to a card
// that allows them (DESIGN.md 20.3). On those cards the restrained choice is on the
// left and the forceful choice is on the right, so a twist can raise the price of
// either without knowing the card. Lines are 80 characters at most.
Game.pack("cityhall").twists([

  // ---- Watched ----
  {
    id: "tw_photographer",
    fits: ["press", "money", "favors", "club"],
    when: { meters: { scandal: { min: 40 } } },
    weight: 10,
    text: "A photographer from the Ledger has been on the corner since noon.",
    left: { scandal: "-s" },
    right: { scandal: "+s" }
  },
  {
    id: "tw_grand_jury",
    fits: ["law", "money", "favors"],
    when: { meters: { scandal: { min: 50 } } },
    weight: 8,
    text: "The federal grand jury meets again on Thursday.",
    left: { scandal: "-s" },
    right: { scandal: "+s" }
  },
  {
    id: "tw_delia_calling",
    fits: ["press", "rivals", "club"],
    weight: 8,
    text: "Delia Lockridge has called your office twice this morning.",
    left: { scandal: "-s" },
    right: { scandal: "+s" }
  },
  {
    id: "tw_ethics_board",
    fits: ["law", "money", "orders"],
    when: { meters: { scandal: { min: 45 } } },
    weight: 6,
    text: "The ethics board has asked for your calendar for the last six months.",
    left: { scandal: "-s" },
    right: { scandal: "+s" }
  },

  // ---- Election season ----
  {
    id: "tw_election_month",
    fits: ["precinct", "rivals", "rituals", "press"],
    weight: 10,
    text: "The election is in three weeks, and everyone is counting.",
    left: { approval: "-s" },
    right: { approval: "+s" }
  },
  {
    id: "tw_poll",
    fits: ["precinct", "press", "rivals"],
    when: { meters: { approval: { max: 50 } } },
    weight: 8,
    text: "This morning's poll has you four points behind.",
    left: { approval: "-s" }
  },
  {
    id: "tw_gloria_watching",
    fits: ["rivals", "law", "club"],
    weight: 6,
    text: "Gloria Ashby is in the gallery, taking notes in green ink.",
    right: { approval: "-s" }
  },
  {
    id: "tw_rain",
    fits: ["precinct", "rituals", "home"],
    weight: 6,
    text: "It has rained for four days, and the basements on the east side are full.",
    left: { approval: "-s" }
  },

  // ---- The Club ----
  {
    id: "tw_chairman_asked",
    fits: ["club", "orders", "favors"],
    weight: 10,
    text: "The Chairman asked about this personally, over coffee.",
    left: { party: "-s" },
    right: { party: "+s" }
  },
  {
    id: "tw_slate_meeting",
    fits: ["club", "orders", "rivals"],
    when: { meters: { party: { max: 55 } } },
    weight: 8,
    text: "The Club makes up next year's slate on Friday.",
    left: { party: "-s" }
  },
  {
    id: "tw_teddy_owed",
    fits: ["favors", "precinct", "club"],
    weight: 6,
    text: "Teddy reminds you, warmly, that you still owe him for the last one.",
    left: { party: "-s" }
  },
  {
    id: "tw_ward_bosses",
    fits: ["club", "rituals"],
    weight: 6,
    text: "Every ward boss in the city will hear about this by dinner.",
    left: { party: "-s" },
    right: { party: "+s" }
  },

  // ---- Money ----
  {
    id: "tw_filing_deadline",
    fits: ["money", "precinct", "rivals"],
    weight: 8,
    text: "Your campaign finance report is due on Monday.",
    left: { scandal: "-s" },
    right: { scandal: "+s" }
  },
  {
    id: "tw_donor_dinner",
    fits: ["money", "favors", "rituals"],
    weight: 8,
    text: "Your best donor is sitting at the next table.",
    left: { chest: "-s" },
    right: { chest: "+s" }
  },
  {
    id: "tw_empty_account",
    fits: ["money", "home"],
    when: { meters: { chest: { max: 40 } } },
    weight: 8,
    text: "The campaign account has eleven hundred dollars in it.",
    left: { chest: "-s" }
  },
  {
    id: "tw_audit",
    fits: ["money", "law"],
    when: { meters: { chest: { min: 55 } } },
    weight: 6,
    text: "The comptroller's office is auditing every ward account this month.",
    left: { scandal: "-s" },
    right: { scandal: "+s" }
  },

  // ---- Home and the ward ----
  {
    id: "tw_june_waiting",
    fits: ["home", "rituals", "favors"],
    weight: 6,
    text: "It is your anniversary, and dinner has been on the table since seven.",
    right: { approval: "-s" }
  },
  {
    id: "tw_mrs_kowal",
    fits: ["precinct", "home", "rituals"],
    weight: 6,
    text: "Mrs. Kowal is watching from her front window, as she always is.",
    left: { approval: "+s" },
    right: { approval: "-s" }
  },
  {
    id: "tw_snow",
    fits: ["precinct", "orders", "home"],
    weight: 6,
    text: "It has snowed eight inches overnight, and the plows are late again.",
    left: { approval: "-s" },
    right: { approval: "+s" }
  },
  {
    id: "tw_strike",
    fits: ["orders", "money", "club"],
    weight: 6,
    text: "The garbage haulers have been on strike since Tuesday.",
    left: { party: "-s" },
    right: { approval: "-s" }
  }
]);
