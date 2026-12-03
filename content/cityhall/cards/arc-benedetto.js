// Arc: the waterfront deal (DESIGN.md 23.5). Sal Benedetto wants the old docks rezoned
// for towers and will be grateful. Take his money, kill the deal, or own a piece of it.
// Three story endings: The Pier, Waterfront Property, Count Seven.
// Counters: wf_money (Benedetto's money you took), wf_buried (reports you buried).
Game.pack("cityhall").cards([

  // ---- First contact ----
  {
    id: "wf_the_model",
    title: "The Model",
    arc: "benedetto",
    tags: ["money", "favors"],
    when: { rank: { min: "alderman" }, cast: { benedetto: { status: "absent" } } },
    weight: 40,
    maxPerRun: 1,
    speaker: "benedetto",
    slots: { street: { pool: "street" } },
    background: "bg.waterfront",
    text: "{benedetto} takes you to lunch [[on his boat|at the yacht club|in a trailer on the old pier]] and unveils a model under a sheet: [[six towers|a marina and four towers|a hotel and a ballpark]] where the old docks meet {street}. All it needs, he says, is the council to rezone it.",
    left: {
      label: "Say it's beautiful.",
      meters: { chest: "+m", approval: "-m" },
      set: ["wf_open"],
      cast: { benedetto: { status: "active", bond: 1 } },
      result: "He beams, and gives you the little plastic tree from the model's plaza, as a souvenir. You keep it on your desk."
    },
    right: {
      label: "Say the docks are for docking.",
      meters: { approval: "+m", chest: "-m", party: "-m" },
      set: ["wf_open", "wf_against"],
      cast: { benedetto: { status: "active", bond: -1 } },
      result: "He laughs and puts the sheet back. “There are forty dockworkers left,” he says. “I'll have four thousand jobs.” He pays for lunch anyway."
    }
  },
  {
    id: "wf_the_check",
    title: "A Contribution",
    arc: "benedetto",
    tags: ["money"],
    when: { flags: { has: ["wf_open"] } },
    weight: 35,
    maxPerRun: 1,
    speaker: "benedetto",
    background: "bg.office",
    text: [
      { when: { flags: { has: ["wf_against"] } },
        say: "{benedetto} sends a check for your campaign anyway, for [[ten|twenty|twenty-five]] thousand dollars, with a note: “For the dockworkers.” It is the largest check your campaign has ever seen." },
      "{benedetto} sends a check for your campaign, for [[ten|twenty|twenty-five]] thousand dollars, with a note on his letterhead: “For the future.” It is the largest check your campaign has ever seen."
    ],
    left: {
      label: "Deposit it.",
      meters: { chest: "+l", scandal: "+m" },
      add: { wf_money: 1 },
      result: "It clears in a day. {delia} has the donor list by Friday and circles one name in red, twice."
    },
    right: {
      label: "Send it back.",
      meters: { chest: "-s", scandal: "-s" },
      result: "You mail it back with a polite note. He mails back the note, framed, with no comment."
    }
  },
  {
    id: "wf_the_union_hall",
    title: "The Union Hall",
    arc: "benedetto",
    tags: ["precinct", "rivals"],
    when: { flags: { has: ["wf_open"] }, turn: { min: 4 } },
    weight: 30,
    maxPerRun: 1,
    speaker: "narrator",
    slots: { dockman: { person: "voterman" } },
    background: "bg.waterfront",
    text: "The longshoremen meet at the union hall on the pier, all [[forty|sixty|thirty-eight]] of them who are left. {dockman}, who has worked the docks since he was fifteen, asks you to stand up and say where you are on the towers.",
    left: {
      label: "Talk about the new jobs.",
      meters: { chest: "+m", approval: "-m" },
      cast: { benedetto: { bond: 1 } },
      result: "You talk about four thousand jobs. {dockman} asks whether any of them are on a dock. You do not have an answer for that."
    },
    right: {
      label: "Stand with the dockworkers.",
      meters: { approval: "+m", chest: "-s" },
      cast: { benedetto: { bond: -1 } },
      result: "They cheer, every one of them. {benedetto} hears about it within the hour, and cancels a lunch."
    }
  },
  {
    id: "wf_the_vote",
    title: "The Rezoning",
    arc: "benedetto",
    tags: ["club", "money"],
    when: { flags: { has: ["wf_open"], lacks: ["wf_passed", "wf_killed"] }, since: { wf_open: { min: 4 } } },
    weight: 60,
    maxPerRun: 1,
    speaker: "narrator",
    background: "bg.chamber",
    text: "The waterfront rezoning comes to the council floor. The Club is for it. The dockworkers are in the gallery in their jackets. {benedetto} is in the front row with [[his lawyers|his architect|his mother]]. Your vote decides it.",
    left: {
      label: "Vote yes.",
      meters: { party: "+m", approval: "-m" },
      set: ["wf_passed"],
      result: "It passes by one vote, yours. The gallery is very quiet. {benedetto} shakes your hand in the hallway with both of his."
    },
    right: {
      label: "Vote no.",
      meters: { approval: "+m", party: "-m" },
      set: ["wf_killed"],
      result: "It fails by one vote, yours. The gallery cheers. {benedetto} stands, buttons his coat, and walks out without looking back."
    }
  },

  // ---- Killed ----
  {
    id: "wf_killed_the_opponent",
    title: "Benedetto's Candidate",
    arc: "benedetto",
    tags: ["rivals", "money"],
    when: { flags: { has: ["wf_killed"] }, since: { wf_killed: { min: 3 } } },
    weight: 40,
    maxPerRun: 1,
    speaker: "narrator",
    slots: { pol: { person: "pol" }, street: { pool: "street" } },
    background: "bg.street",
    text: "Your next opponent is {pol}, who has never held office and has [[four hundred thousand|half a million|six hundred thousand]] dollars to spend. Every sign, every mailer, every billboard on {street} was paid for by people who work for {benedetto}.",
    left: {
      label: "Ask the Club to help.",
      meters: { party: "-m", chest: "+m" },
      result: "The Club helps, at the Club's rate. You win comfortably. Upstairs above the bakery, someone opens a new page in a ledger."
    },
    right: {
      label: "Spend everything you have.",
      meters: { chest: "-l", approval: "+s" },
      result: "You spend the whole war chest and win by [[three|five|two]] points. {pol} goes to work for {benedetto}, which surprises no one."
    }
  },
  {
    id: "wf_killed_the_park",
    title: "A Bench",
    arc: "benedetto",
    tags: ["home", "precinct"],
    when: { flags: { has: ["wf_killed"] }, since: { wf_killed: { min: 6 } } },
    weight: 35,
    maxPerRun: 1,
    speaker: "narrator",
    background: "bg.waterfront",
    text: "The old docks become a park, with [[a fishing pier|a boat launch|a playground shaped like a tugboat]]. Parks wants you to cut the ribbon for the cameras. The longshoremen, who fought for it, would like to cut it themselves, and they will remember which.",
    left: {
      label: "Cut the ribbon yourself.",
      meters: { approval: "+s", party: "-s" },
      result: "You cut it, and the cameras love it. The Club notices that you are in the paper for something the Club did not want."
    },
    right: {
      label: "Let the dockworkers cut it.",
      meters: { party: "+s", chest: "-s" },
      result: "An old longshoreman cuts it, badly, with scissors from his kitchen. The picture runs on page one. You are in the back, smiling."
    }
  },

  // ---- Passed ----
  {
    id: "wf_the_piece",
    title: "A Small Piece",
    arc: "benedetto",
    tags: ["money", "favors"],
    when: { flags: { has: ["wf_passed"], lacks: ["wf_owned"] }, count: { wf_money: { min: 1 } } },
    weight: 45,
    maxPerRun: 1,
    speaker: "benedetto",
    background: "bg.waterfront",
    text: "{benedetto} offers you a piece of the towers: one percent, held by a company in your brother-in-law's name. Nobody would ever know, he says. He says it the way people do when they plan to remember.",
    left: {
      label: "Take the piece.",
      meters: { chest: "+l", scandal: "+m" },
      set: ["wf_owned"],
      add: { wf_money: 1 },
      result: "The papers are signed in a lawyer's office with no sign on the door. Your brother-in-law buys a boat. You ask him to sell it. He does not."
    },
    right: {
      label: "Say the vote was enough.",
      meters: { chest: "-s", scandal: "-s" },
      cast: { benedetto: { bond: -1 } },
      result: "“The vote was the vote,” he says. “This is friendship.” He takes the papers back, and you are not friends."
    }
  },
  {
    id: "wf_the_fill",
    title: "The Fill",
    arc: "benedetto",
    tags: ["law", "money"],
    when: { flags: { has: ["wf_passed"] }, since: { wf_passed: { min: 3 } } },
    weight: 40,
    maxPerRun: 1,
    speaker: "narrator",
    slots: { inspector: { person: "staffer" } },
    background: "bg.waterfront",
    text: "{inspector}, a city inspector, brings you a report: the fill under the new pier is [[rubble from the old docks|whatever the trucks had that day|three feet short of the plans]]. Fixing it costs a year. Burying the report costs one signature.",
    left: {
      label: "Stop the work.",
      meters: { party: "-m", chest: "-m", scandal: "-s" },
      cast: { benedetto: { bond: -1 } },
      result: "Construction stops for a year. {benedetto} calls you every morning at seven to ask how the year is going."
    },
    right: {
      label: "Bury the report.",
      meters: { scandal: "+m", party: "+m" },
      add: { wf_buried: 1 },
      result: "The report goes into a file box in the basement. {inspector} transfers to the airport the next month, at {inspector.his} own request."
    }
  },
  {
    id: "wf_the_crack",
    title: "The Crack",
    arc: "benedetto",
    tags: ["press", "law"],
    when: { flags: { has: ["wf_passed"] }, count: { wf_buried: { min: 1 } }, since: { wf_passed: { min: 6 } } },
    weight: 60,
    maxPerRun: 1,
    speaker: "delia",
    background: "bg.waterfront",
    text: "A crack opens across the new pier plaza on a Sunday morning, and the first tower leans [[two inches|three inches|enough to see]] toward the water. {delia} has the buried inspection report. She wants to know when you first saw it.",
    left: {
      label: "Tell her the truth.",
      meters: { approval: "-l", scandal: "+l" },
      end: "the_pier",
      result: "You tell her the date, and the signature, and the box in the basement."
    },
    right: {
      label: "Blame the contractor.",
      meters: { scandal: "+m", party: "+m" },
      result: "The contractor is indicted. He has an excellent memory. {delia} writes that you were unavailable for comment, which is true."
    }
  },
  {
    id: "wf_the_bank",
    title: "The Bank Records",
    arc: "benedetto",
    tags: ["law", "money"],
    when: { flags: { has: ["wf_open"] }, count: { wf_money: { min: 1 } }, meters: { scandal: { min: 40 } }, turn: { min: 7 } },
    weight: 60,
    maxPerRun: 1,
    speaker: "lindqvist",
    background: "bg.office",
    text: "{lindqvist} says a federal grand jury has subpoenaed your brother-in-law's bank. They have [[the donor checks|the deposits|every check]], and maybe more. There is still time to call it a loan and pay it back, he says, if you have the money.",
    left: {
      label: "Pay it all back.",
      meters: { chest: "-xl", scandal: "-m" },
      result: "You pay back every dollar, with interest and a promissory note dated last year. {lindqvist} bills you for the note."
    },
    right: {
      label: "Call it a gift.",
      meters: { chest: "+m", scandal: "+l" },
      end: "count_seven",
      result: "The grand jury does not believe in gifts."
    }
  },
  {
    id: "wf_the_offer",
    title: "President of the Company",
    arc: "benedetto",
    tags: ["money", "club"],
    when: { flags: { has: ["wf_owned"] }, since: { wf_owned: { min: 3 } } },
    weight: 60,
    maxPerRun: 1,
    speaker: "benedetto",
    background: "bg.waterfront",
    text: "The towers are full. {benedetto} wants to build again, at the airport, the stadium, the old rail yards, and he wants a president for the company who knows City Hall from the inside. The salary is [[ten|twelve|fifteen]] times yours.",
    left: {
      label: "Resign and take it.",
      meters: { chest: "+xl", party: "-l" },
      end: "waterfront_property",
      result: "You resign on a Friday. On Monday you are back at City Hall, in the lobby, with a visitor's badge."
    },
    right: {
      label: "Say the city needs you.",
      meters: { approval: "+s", chest: "-s" },
      cast: { benedetto: { bond: -1 } },
      result: "He shakes your hand and says he understands. He hires your chief of staff the next week, at a salary nobody could refuse."
    }
  }
]);
