// Arc: the duel (DESIGN.md 24.5). Colonel Teodor Reinholt of the Directorate is your opposite
// number. Play him fair and he may come over, or be traded; beat him and one of you loses
// for good. Four endings: The Colonel, The Bridge at Dawn, The Last Card, Endgame.
// Two fair rounds lead to the purge, two wins to the endgame, one of each to a stalemate.
// Counters: rd_fair (rounds you played straight), rd_win (rounds you won by a trick).
Game.pack("velden").cards([

  // ---- The card ----
  {
    id: "rd_the_card",
    title: "Season's Greetings",
    arc: "reinholt",
    tags: ["duel", "home"],
    when: { rank: { min: "case_officer" }, turn: { min: 14 }, flags: { lacks: ["rd_open", "rd_closed"] } },
    weight: 8,
    maxPerRun: 1,
    speaker: "reinholt",
    slots: { spot: { pool: "spot" } },
    background: "bg.home",
    text: "{reinholt} sends a Christmas card to your flat: [[a robin|a snowy bridge|a fir tree]], and inside, in [[green|careful|tiny]] ink, the table you use at {spot}. Answering opens a channel the Service can't see. Reporting it costs you the table.",
    left: {
      label: "Send him a card back.",
      meters: { reputation: "+s", trust: "-m" },
      set: ["rd_open"],
      cast: { reinholt: { bond: 1 } },
      result: "You send a card with a heron on it and nothing inside. In February a second card comes: a heron, and the words Thank you."
    },
    right: {
      label: "Report the card.",
      meters: { trust: "+m", assets: "-s" },
      set: ["rd_closed"],
      cast: { reinholt: { bond: -1 } },
      result: "Counterintelligence takes the card in a plastic sleeve. You stop using the table. The source who sat across from you stops coming."
    }
  },

  // ---- The rounds ----
  {
    id: "rd_the_trade",
    title: "A Fair Exchange",
    arc: "reinholt",
    tags: ["duel", "bridges"],
    when: { flags: { has: ["rd_open"], lacks: ["rd_traded"] }, since: { rd_open: { min: 1 } } },
    weight: 60,
    maxPerRun: 1,
    speaker: "reinholt",
    slots: { crossing: { pool: "crossing" } },
    background: "bg.bridge",
    text: "{reinholt} offers a trade at {crossing}: [[a student|a pastor|a typist]] of yours, held [[a year|since spring|two winters]], for his man in a western jail. A fair trade builds a channel and looks soft upstairs. Squeezing for more wins the round and shames him at home.",
    left: {
      label: "Trade fairly.",
      meters: { assets: "+m", reputation: "-s" },
      set: ["rd_traded"],
      add: { rd_fair: 1 },
      cast: { reinholt: { bond: 1, remember: "gave_his_man_back" } },
      result: "They pass in the middle at dawn, not looking at each other. {reinholt} lifts his hat to you from the far end. You lift yours."
    },
    right: {
      label: "Squeeze him for more.",
      meters: { reputation: "+m", suspicion: "+s" },
      set: ["rd_traded"],
      add: { rd_win: 1 },
      cast: { reinholt: { bond: -1 } },
      result: "You get two of yours for his one. His man walks across like a man going to his own trial, and you hear later that he was."
    }
  },
  {
    id: "rd_the_walk_in",
    title: "Too Good",
    arc: "reinholt",
    tags: ["duel", "defectors"],
    when: { flags: { has: ["rd_traded"], lacks: ["rd_feint"] }, since: { rd_traded: { min: 1 } } },
    weight: 60,
    maxPerRun: 1,
    speaker: "narrator",
    slots: { secret: { pool: "secret" } },
    background: "bg.station",
    text: "A walk-in claims to be {reinholt}'s deputy, with {secret} in [[a briefcase|a shoe|a hollow book]]. He's too good. Playing him back fools {reinholt} and burns a month's work. Believing him keeps the peace and may hand the East your methods.",
    left: {
      label: "Play him back.",
      meters: { reputation: "+m", assets: "-m" },
      set: ["rd_feint"],
      add: { rd_win: 1 },
      cast: { reinholt: { remember: "burned_his_man" } },
      result: "You feed him a month of beautiful lies and send him home. In March, {reinholt} acts on every one of them, and three of his best are recalled."
    },
    right: {
      label: "Take him at his word.",
      meters: { assets: "+m", trust: "-m" },
      set: ["rd_feint"],
      add: { rd_fair: 1 },
      cast: { reinholt: { bond: 1 } },
      result: "You debrief him for six weeks and learn a great deal that's true. You also teach him how you debrief, which he'll take home."
    }
  },

  // ---- The end of the duel ----
  {
    id: "rd_the_approach",
    title: "The Purge",
    arc: "reinholt",
    tags: ["duel", "east"],
    when: { rank: { min: "head_of_section" }, flags: { has: ["rd_feint"] }, count: { rd_fair: { min: 2 } }, since: { rd_feint: { min: 2 } } },
    weight: 90,
    maxPerRun: 1,
    speaker: "reinholt",
    slots: { spot: { pool: "spot" } },
    background: "bg.night",
    text: "The Directorate is purging its own, and {reinholt} is on [[the list|the second page|a short list]]. He meets you at {spot} in [[a borrowed coat|civilian clothes|the rain]]. Bringing him across ends the duel your way. Trading him officially ends it the Service's way.",
    left: {
      label: "Bring him across.",
      meters: { reputation: "+l", suspicion: "+s" },
      end: "the_colonel",
      result: "He crosses in the boot of a diplomat's car, folded like a coat. When you open it he climbs out, brushes his knees, and offers his hand."
    },
    right: {
      label: "Trade him at the bridge.",
      meters: { trust: "+l", assets: "+m" },
      end: "the_bridge_at_dawn",
      result: "You arrange it through channels, with signatures. He walks west at dawn as three of yours walk east. He doesn't look at you. That's his courtesy."
    }
  },
  {
    id: "rd_the_endgame",
    title: "One Last Meeting",
    arc: "reinholt",
    tags: ["duel", "east"],
    when: { rank: { min: "head_of_section" }, flags: { has: ["rd_feint"] }, count: { rd_win: { min: 2 } }, since: { rd_feint: { min: 2 } } },
    weight: 90,
    maxPerRun: 1,
    speaker: "reinholt",
    slots: { crossing: { pool: "crossing" } },
    background: "bg.bridge",
    text: "You've beaten {reinholt} [[twice|two rounds running|badly]]. He asks to meet at {crossing}, [[alone|unarmed|at midnight]], to talk terms. Going risks one last trick of his. Leaking his file to his own side ends him, quietly, by their hand.",
    left: {
      label: "Meet him on the bridge.",
      meters: { reputation: "+m", suspicion: "+m" },
      end: "the_last_card",
      result: "He's there, as promised. He shakes your hand, and holds it a moment too long, while the car behind you starts its engine."
    },
    right: {
      label: "Leak his file to the East.",
      meters: { trust: "+m", reputation: "+m" },
      end: "endgame",
      cast: { reinholt: { status: "gone" } },
      result: "A copy of his file reaches his own Directorate through a source you never use for anything else. {reinholt} is recalled in a week."
    }
  },
  {
    id: "rd_the_stalemate",
    title: "Stalemate",
    arc: "reinholt",
    tags: ["duel", "cafe"],
    when: { rank: { min: "head_of_section" }, flags: { has: ["rd_feint"] }, count: { rd_fair: { min: 1, max: 1 }, rd_win: { min: 1, max: 1 } }, since: { rd_feint: { min: 2 } } },
    weight: 90,
    maxPerRun: 1,
    speaker: "reinholt",
    slots: { spot: { pool: "spot" } },
    background: "bg.cafe",
    text: "One round each. {reinholt} sends word through {frieda}: he's [[tired|sixty|being watched]], and would like to [[talk|settle it|stop]]. Offering him a way over may turn him. Meeting him at {spot} on his terms risks his last trick.",
    left: {
      label: "Offer him a way over.",
      meters: { reputation: "+l", trust: "-m" },
      end: "the_colonel",
      result: "He takes a week to answer. The answer is a ticket stub for a train west, and a time, and a seat number."
    },
    right: {
      label: "Meet him on his terms.",
      meters: { reputation: "+m", suspicion: "+m" },
      end: "the_last_card",
      result: "He's at the table you always used, with two cups already poured. He pushes one across to you and says it's the good coffee."
    }
  }
]);
