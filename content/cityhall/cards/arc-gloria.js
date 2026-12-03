// Arc: the reform war (DESIGN.md 23.5). Councilwoman Gloria Ashby is honest and wants
// your seat. Beat her, join her, or become what she promised. Three story endings: The
// Reform Ticket, The Dirty Trick, Clean Hands.
// Counters: gl_beat (votes against her), gl_join (times you sided with her),
// gl_dirty (tricks you played on her).
Game.pack("cityhall").cards([

  // ---- The challenge ----
  {
    id: "gl_the_challenge",
    title: "A Challenger",
    arc: "gloria",
    tags: ["rivals", "press"],
    when: { rank: { min: "captain" }, turn: { min: 6 }, flags: { lacks: ["gl_open"] } },
    weight: 30,
    maxPerRun: 1,
    speaker: "gloria",
    background: "bg.street",
    text: "{gloria} announces a reform slate on the City Hall steps, your [[ward|precinct|seat]] first, your name spelled right. Agreeing [[costs Club favor|costs you Club favor|costs Club goodwill]]. Calling her a crank [[costs votes|costs you votes|costs some votes]].",
    left: {
      label: "Say she has a point.",
      meters: { approval: "+m", party: "-m" },
      set: ["gl_open"],
      add: { gl_join: 1 },
      result: "{teddy} calls within the hour to ask which point. You do not have a good answer. Neither does he, which worries him more."
    },
    right: {
      label: "Call her a crank.",
      meters: { party: "+m", approval: "-m" },
      set: ["gl_open"],
      add: { gl_beat: 1 },
      cast: { gloria: { bond: -1 } },
      result: "The quote runs under her photograph. She has it printed on her buttons, with your name attributed, in small letters."
    }
  },
  {
    id: "gl_the_debate",
    title: "The Debate",
    arc: "gloria",
    tags: ["rivals", "press"],
    when: { flags: { has: ["gl_open"] } },
    weight: 35,
    maxPerRun: 1,
    speaker: "gloria",
    slots: { street: { pool: "street" } },
    background: "bg.chamber",
    text: "The League debate is in a [[high school gym|library basement|veterans' hall]] on {street}. {gloria} has your votes on color-coded cards. The question: [[the snowplows|the pension fund|the towing lots]]. Agreeing [[costs Club favor|costs you Club favor|costs Club goodwill]]. Attacking [[risks scandal|invites scandal|risks a scandal]].",
    left: {
      label: "Agree with her on one thing.",
      meters: { approval: "+m", party: "-m" },
      add: { gl_join: 1 },
      cast: { gloria: { bond: 1 } },
      result: "You agree about the [[snowplows|pension fund|towing lots]]. The gym goes quiet. {gloria} looks at you for the first time like a person."
    },
    right: {
      label: "Attack her record.",
      meters: { party: "+m", approval: "-m", scandal: "+s" },
      add: { gl_beat: 1 },
      result: "She has voted against every budget for eight years, and you say so. It lands. Her note cards stay in her hand."
    }
  },
  {
    id: "gl_the_file",
    title: "The File",
    arc: "gloria",
    tags: ["club", "press"],
    when: { flags: { has: ["gl_open"] }, turn: { min: 9 } },
    weight: 30,
    maxPerRun: 1,
    speaker: "teddy",
    background: "bg.club",
    text: "{teddy} has a file on {gloria}: her husband's [[parking tickets|tax lien|unpaid water bill]] and a nephew with a city job. Left on {delia}'s desk, it runs Friday, and risks scandal for whoever left it. Burning it costs {teddy}'s favor.",
    left: {
      label: "Leave it on the desk.",
      meters: { party: "+m", scandal: "+m" },
      add: { gl_dirty: 1, gl_beat: 1 },
      cast: { gloria: { bond: -1 } },
      result: "It runs Friday on page three. {gloria} pays the [[tickets|lien|water bill]] that afternoon and holds a press conference with the receipt."
    },
    right: {
      label: "Burn the file.",
      meters: { party: "-m", scandal: "-s" },
      add: { gl_join: 1 },
      result: "You burn it in the Club's back-room ashtray, a page at a time. {teddy} watches every page go. He does not offer you a match."
    }
  },
  {
    id: "gl_the_ballots",
    title: "Absentee Ballots",
    arc: "gloria",
    tags: ["club", "law"],
    when: { flags: { has: ["gl_open"] }, count: { gl_dirty: { min: 1 } } },
    weight: 40,
    maxPerRun: 1,
    speaker: "teddy",
    background: "bg.precinct",
    text: "{teddy} has [[two hundred|three hundred|ninety]] nursing home ballots in very neat handwriting, all yours. Some residents were very asleep. Tossing them [[costs Club favor|costs you Club favor|costs Club goodwill]]. Counting them [[risks scandal|invites scandal|risks a scandal]].",
    left: {
      label: "Throw them out.",
      meters: { party: "-m", approval: "+s" },
      result: "You throw them out in the alley behind the precinct. {teddy} picks them back up, one by one, because they might be useful someday."
    },
    right: {
      label: "Count them.",
      meters: { party: "+m", scandal: "+m" },
      add: { gl_dirty: 1 },
      result: "They are counted. You win the home by a margin nobody has ever won a nursing home by. {gloria} asks for the list of residents."
    }
  },
  {
    id: "gl_the_board",
    title: "The Elections Board",
    arc: "gloria",
    tags: ["law", "press"],
    when: { flags: { has: ["gl_open"] }, count: { gl_dirty: { min: 2 } }, meters: { scandal: { min: 45 } } },
    weight: 50,
    maxPerRun: 1,
    speaker: "gloria",
    background: "bg.court",
    text: "{gloria} brings the nursing home list to the board with a handwriting expert and [[a nun|a resident's daughter|the night nurse]]. Naming {teddy} [[costs Club favor|costs you Club favor|costs Club goodwill]]. Standing firm risks real scandal.",
    left: {
      label: "Say {teddy} did it.",
      meters: { party: "-l", scandal: "-m" },
      cast: { teddy: { bond: -2 } },
      result: "You give them {teddy}. The board fines him and moves on. {teddy} does not speak to you again, at the Club or anywhere."
    },
    right: {
      label: "Say the residents were clear.",
      meters: { party: "+m", scandal: "+l" },
      end: "the_dirty_trick",
      result: "The handwriting expert takes forty minutes. The nun takes four."
    }
  },
  {
    id: "gl_the_victory",
    title: "Election Night",
    arc: "gloria",
    tags: ["rivals", "precinct"],
    when: { flags: { has: ["gl_open"], lacks: ["gl_won"] }, count: { gl_beat: { min: 2 } } },
    weight: 45,
    maxPerRun: 1,
    speaker: "gloria",
    background: "bg.precinct",
    text: "You beat {gloria}'s slate everywhere but her ward. At two a.m. she walks into your party alone and offers her hand. Shaking it [[costs Club favor|costs you Club favor|costs Club goodwill]]. Sending her home [[costs votes|costs you votes|costs some votes]].",
    left: {
      label: "Shake her hand.",
      meters: { approval: "+m", party: "-s" },
      set: ["gl_won"],
      cast: { gloria: { bond: 1 } },
      result: "You shake it in front of everyone. The photo runs on page one. The Club thinks you were too gracious. The voters think you were exactly gracious enough."
    },
    right: {
      label: "Tell her to go home.",
      meters: { party: "+m", approval: "-m" },
      set: ["gl_won"],
      cast: { gloria: { bond: -1 } },
      result: "She goes home. The Club cheers. A reporter writes down what you said, and she is back in four years with it on her buttons."
    }
  },

  // ---- Joining her ----
  {
    id: "gl_the_coffee",
    title: "Coffee with Gloria",
    arc: "gloria",
    tags: ["rivals", "home"],
    when: { flags: { has: ["gl_open"], lacks: ["gl_talks"] }, count: { gl_join: { min: 2 } } },
    weight: 45,
    maxPerRun: 1,
    speaker: "gloria",
    background: "bg.diner",
    text: "{gloria} wants you on her ticket for [[council president|comptroller|the seat beside hers]], against the Club. Talking on [[costs Club favor|costs you Club favor|costs Club goodwill]]. Refusing [[costs votes|costs you votes|costs some votes]].",
    left: {
      label: "Keep talking.",
      meters: { approval: "+m", party: "-m" },
      set: ["gl_talks"],
      cast: { gloria: { bond: 1 } },
      result: "You talk for three hours. She pays. On the way out you see {teddy}'s cousin in the last booth, reading the same page of a newspaper."
    },
    right: {
      label: "Say you're the Club's.",
      meters: { party: "+m", approval: "-m" },
      add: { gl_beat: 1 },
      result: "“I know,” she says. “That's why I asked you and not somebody honest.” She leaves you the check."
    }
  },
  {
    id: "gl_the_ticket",
    title: "The Ticket",
    arc: "gloria",
    tags: ["rivals", "club"],
    when: { flags: { has: ["gl_talks"] }, since: { gl_talks: { min: 3 } } },
    weight: 60,
    maxPerRun: 1,
    speaker: "gloria",
    background: "bg.hall",
    text: "Filing closes at noon. {gloria} waits on the steps with your name typed on the reform petition. {kubiak|cap} watches from a car. Signing costs the Club entirely. Walking past [[costs votes|costs you votes|costs some votes]].",
    left: {
      label: "Sign it.",
      meters: { party: "-xl", approval: "+m" },
      end: "the_reform_ticket",
      result: "You sign it on the steps. {gloria} files it at 11:58. Across the street, the car pulls away."
    },
    right: {
      label: "Walk past her.",
      meters: { party: "+m", approval: "-m" },
      cast: { gloria: { bond: -2 } },
      result: "You walk past her and into the building. She files without you at 11:58. {kubiak|cap}'s car is gone when you come out."
    }
  },

  // ---- Becoming what she promised ----
  {
    id: "gl_the_ethics_bill",
    title: "Her Bill, Your Name",
    arc: "gloria",
    tags: ["rivals", "law"],
    when: { rank: { min: "council_president" }, flags: { has: ["gl_open"], lacks: ["gl_talks", "gl_mirror"] }, count: { gl_join: { min: 1 } } },
    weight: 40,
    maxPerRun: 1,
    speaker: "narrator",
    background: "bg.chamber",
    text: "{gloria}'s ethics bill has died in committee eight years running. You run the council now, and could bring it to the floor: no envelopes, no turkeys, no jobs for nephews. The Club would never forgive it. Burying it again costs votes.",
    left: {
      label: "Bring it to the floor.",
      meters: { approval: "+m", party: "-l" },
      set: ["gl_mirror"],
      result: "It passes by one vote. {gloria} votes yes and does not look at you. The Club's turkeys go back in the freezer, all of them."
    },
    right: {
      label: "Leave it in committee.",
      meters: { party: "+m", approval: "-s" },
      result: "It dies a ninth time. {gloria} reads the obituary into the record, as she does every year. This year she reads it at you."
    }
  },
  {
    id: "gl_clean_hands",
    title: "No Turkeys",
    arc: "gloria",
    tags: ["precinct", "rituals"],
    when: { flags: { has: ["gl_mirror"] }, since: { gl_mirror: { min: 5 } } },
    weight: 55,
    maxPerRun: 1,
    speaker: "kowal",
    background: "bg.precinct",
    text: "November, and no turkeys for the first time in fifty years. {kowal} wants hers. The ethics law, you explain. Standing by it costs many votes. Buying them yourself costs a lot of money.",
    left: {
      label: "Stand by the law.",
      meters: { approval: "-l", party: "-m" },
      end: "clean_hands",
      result: "You stand by it, on every doorstep, all the way to election day."
    },
    right: {
      label: "Buy turkeys yourself.",
      meters: { chest: "-l", approval: "+m" },
      result: "You buy four hundred turkeys from your own war chest, legally, with receipts. {kowal} says it tastes exactly like the Club's."
    }
  },

  // ---- The chair ----
  {
    id: "chair_the_statehouse",
    title: "The Statehouse",
    tags: ["club", "rivals"],
    when: { rank: "mayor", meters: { approval: { min: 55 } }, turn: { min: 15 } },
    weight: 35,
    maxPerRun: 1,
    speaker: "narrator",
    background: "bg.office",
    text: "The state party wants you for governor. {kubiak|cap} doesn't: a governor the Club can't reach. Running costs the Club entirely. Staying [[costs votes|costs you votes|costs some votes]].",
    left: {
      label: "Run for governor.",
      meters: { party: "-xl", approval: "+m" },
      end: "the_statehouse",
      result: "You announce on the City Hall steps, with the state flag behind you and no one from the Club in the crowd."
    },
    right: {
      label: "Stay in the city.",
      meters: { party: "+m", approval: "-m" },
      result: "You tell the state party you love Port Calder too much to leave. {kubiak|cap} sends a cake. The state party sends nothing, ever again."
    }
  },
  {
    id: "chair_the_chairman",
    title: "Above the Bakery",
    tags: ["club", "home"],
    when: { rank: "mayor", cast: { kubiak: { status: "active", bond: { min: 0 } } }, turn: { min: 21 } },
    weight: 40,
    maxPerRun: 1,
    speaker: "kubiak",
    background: "bg.club",
    text: "{kubiak|cap} is dying and offers you the Club: the room, the ledger, the bosses. A mayor can't run both. Taking the Club costs many votes. Keeping the city [[costs Club favor|costs you Club favor|costs Club goodwill]].",
    left: {
      label: "Take the Club.",
      meters: { party: "+xl", approval: "-l" },
      end: "the_chairman",
      result: "You resign as Mayor in the spring. By summer you are sitting in his chair above the bakery, and the new Mayor comes to see you."
    },
    right: {
      label: "Keep the city.",
      meters: { party: "-m", approval: "+m" },
      cast: { kubiak: { bond: -1 } },
      result: "He gives the Club to {teddy}. On his last visit to City Hall he tells you that you chose the smaller job. He might be right."
    }
  }
]);
