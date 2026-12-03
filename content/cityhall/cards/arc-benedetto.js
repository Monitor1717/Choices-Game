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
    text: "{benedetto} lunches you [[on his boat|at the yacht club|in a trailer on the old pier]] and unveils [[six towers|a marina and four towers|a hotel and a ballpark]] where the docks meet {street}. Praising it [[costs votes|costs you votes|costs some votes]]. Doubting it [[costs money|costs cash|costs you money]] and Club favor.",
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
        say: "{benedetto} sends a check for your campaign anyway, for [[ten|twenty|twenty-five]] thousand dollars, with a note: “For the dockworkers.” Your biggest check ever. Depositing it [[risks scandal|invites scandal|risks a scandal]]. Returning it [[costs money|costs cash|costs you money]]." },
      "{benedetto} sends a check for your campaign, for [[ten|twenty|twenty-five]] thousand dollars, with a note on his letterhead: “For the future.” Your biggest check ever. Depositing it [[risks scandal|invites scandal|risks a scandal]]. Returning it [[costs money|costs cash|costs you money]]."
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
    text: "The [[forty|sixty|thirty-eight]] longshoremen left meet at the pier hall. {dockman}, on the docks since fifteen, asks where you stand on the towers. New jobs talk [[costs votes|costs you votes|costs some votes]]. Standing with them [[costs money|costs cash|costs you money]].",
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
    text: "The waterfront rezoning hits the floor, yours the deciding vote. The Club is for it; dockworkers fill the gallery; {benedetto} sits up front with [[his lawyers|his architect|his mother]]. Yes [[costs votes|costs you votes|costs some votes]]. No [[costs Club favor|costs you Club favor|costs Club goodwill]].",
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
    text: "Your new opponent {pol} has never held office and has [[four hundred thousand|half a million|six hundred thousand]] dollars, all {benedetto}'s people's. The Club's help [[costs Club favor|costs you Club favor|costs Club goodwill]]. Spending everything [[costs money|costs cash|costs you money]].",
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
    text: "The old docks become a park, with [[a fishing pier|a boat launch|a playground shaped like a tugboat]]. The longshoremen fought for it. Cutting the ribbon yourself costs Club favor. Letting them cut it costs you the photograph.",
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
    text: "{benedetto} offers you one percent of the towers, held by a company in your brother-in-law's name. Nobody would ever know, he says, the way people do who plan to remember. Taking it risks scandal. Refusing costs a fortune, and a friend.",
    left: {
      label: "Take the piece.",
      meters: { chest: "+l", scandal: "+m" },
      set: ["wf_owned"],
      add: { wf_money: 1 },
      result: "The papers are signed in a lawyer's office with no sign on the door. Your brother-in-law buys a lake house. You ask him to sell it. He does not."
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
    text: "A crack opens across the pier plaza, and the first tower leans [[two inches|three inches|visibly]] seaward. {delia} has the buried report: when did you see it? The truth [[costs votes|costs you votes|costs some votes]] and brings scandal. Blaming the contractor [[risks scandal|invites scandal|risks a scandal]].",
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
    text: "{lindqvist} says a grand jury subpoenaed your brother-in-law's bank: [[the donor checks|the deposits|every check]]. Calling it a loan and repaying costs a fortune. Calling it a gift risks a big scandal.",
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
    text: "The towers are full, and {benedetto} wants a company president who knows City Hall, at [[ten|twelve|fifteen]] times your pay. Resigning [[costs Club favor|costs you Club favor|costs Club goodwill]]. Staying [[costs money|costs cash|costs you money]].",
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
