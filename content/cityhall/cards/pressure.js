// Pressure cards. Each one only appears while a meter is in the danger zone
// (20 or below, 80 or above). One choice pulls back from the edge at a price.
// The other leans in.
Game.pack("cityhall").cards([

  // ---- Scandal, high ----
  {
    id: "press_scandal_the_lawn",
    kind: "pressure",
    title: "The Lawn",
    tags: ["press", "law"],
    when: { meters: { scandal: { min: 80 } } },
    weight: 40,
    cooldown: 10,
    maxPerRun: 3,
    speaker: "narrator",
    background: "bg.home",
    text: [
      { when: { count: { again_scandal_the_lawn: { min: 2 } } },
        say: "The news crews know your coffee order now, and one sent a birthday card. A third consultant costs money, and the last two are giving interviews. Coffee keeps the story alive, and it's starting to like it here." },
      { when: { count: { again_scandal_the_lawn: { min: 1 } } },
        say: "The news van is back on your lawn, with a second van behind it, and the neighbors [[sell lemonade|rent out chairs|have stopped waving]]. Another consultant [[costs money|costs cash|costs you money]]. More coffee keeps the story alive another week." },
      "A news van has sat on your lawn [[every morning this week|since Sunday|three days running]], and the neighbors [[mow in their good clothes|wave at the camera|charge for parking]]. A consultant [[costs money|costs cash|costs you money]]. Coffee keeps the story alive."
    ],
    left: {
      label: "Hire a crisis consultant.",
      add: { again_scandal_the_lawn: 1 },
      meters: { scandal: "-l", chest: "-m" },
      result: "The consultant tells you to say less, smile more, and buy a dog. The van leaves. The bill does not."
    },
    right: {
      label: "Bring them coffee.",
      add: { again_scandal_the_lawn: 1 },
      meters: { approval: "+s", scandal: "+m" },
      result: "The six o'clock news runs it as a human interest piece. The eleven o'clock news runs the part where you spill the coffee."
    }
  },
  {
    id: "press_scandal_the_subpoena",
    kind: "pressure",
    title: "Papers",
    tags: ["law"],
    when: { meters: { scandal: { min: 80 } } },
    weight: 40,
    cooldown: 10,
    maxPerRun: 3,
    speaker: "narrator",
    slots: { clerk: { person: "staffer" } },
    background: "bg.office",
    text: [
      { when: { count: { again_scandal_the_subpoena: { min: 2 } } },
        say: "The grand jury wants your files a third time, and {clerk} has started taking lunch at the courthouse. Handing over everything costs Club favor you won't get back. The shredder [[risks scandal|invites scandal]], and the jury knows the model." },
      { when: { count: { again_scandal_the_subpoena: { min: 1 } } },
        say: "A second subpoena, thicker than the first. {clerk} has already bought more boxes and asks the same question, more quietly. Handing it all over [[costs Club favor|costs you Club favor]]. The shredder [[risks scandal|invites scandal]]." },
      "A grand jury subpoena arrives. {clerk}, keeper of your files for [[eleven|nine|fourteen]] years, asks whether to copy or stop. Handing over everything [[costs Club favor|costs you Club favor|costs Club goodwill]]. The shredder [[risks scandal|invites scandal|risks a scandal]]."
    ],
    left: {
      label: "Hand over everything.",
      add: { again_scandal_the_subpoena: 1 },
      meters: { scandal: "-l", party: "-m" },
      result: "You hand over every box. The prosecutors are pleasantly surprised. The Club is unpleasantly surprised."
    },
    right: {
      label: "Ask about the shredder.",
      add: { again_scandal_the_subpoena: 1 },
      meters: { party: "+s", scandal: "+m" },
      result: "{clerk.first} says the shredder is broken, and has been since the subpoena came, and will be until someone in a suit asks."
    }
  },

  // ---- Scandal, low ----
  {
    id: "press_scandal_nobody_knows",
    kind: "pressure",
    title: "Who?",
    tags: ["press", "precinct"],
    when: { meters: { scandal: { max: 20 } } },
    weight: 40,
    cooldown: 10,
    maxPerRun: 1,
    speaker: "narrator",
    slots: { voter: { person: "voter" } },
    background: "bg.street",
    text: "{voter} confuses you with [[the alderman|a weatherman|a dentist]] outside the [[bakery|bank|pharmacy]]. Nobody knows you. A story for Delia [[risks scandal|invites scandal|risks a scandal]] and the Club. A billboard [[costs money|costs cash|costs you money]].",
    left: {
      label: "Call Delia with a story.",
      meters: { scandal: "+l", party: "-s" },
      result: "{delia} runs it on page four, with your name spelled right. The Club asks who said she could have it."
    },
    right: {
      label: "Buy a billboard.",
      meters: { scandal: "+m", chest: "-m" },
      result: "Your face goes up on the expressway. Somebody draws a mustache on it within a week, which the consultant calls name recognition."
    }
  },
  {
    id: "press_scandal_the_fish_fry",
    kind: "pressure",
    title: "The Fish Fry",
    tags: ["precinct", "rituals"],
    when: { meters: { scandal: { max: 20 } } },
    weight: 40,
    cooldown: 10,
    maxPerRun: 1,
    speaker: "narrator",
    slots: { spot: { pool: "spot" } },
    background: "bg.club",
    text: "At the fish fry at {spot}, the emcee thanks every official but you, then the man who [[fixed the urn|brought tartar sauce|parked cars]]. The mic [[costs votes|costs you votes|costs some votes]]. Picking a fight [[costs Club favor|costs you Club favor|costs Club goodwill]].",
    left: {
      label: "Take the microphone.",
      meters: { scandal: "+m", approval: "-s" },
      result: "You talk for four minutes about potholes. People remember you now, mostly as the person who talked about potholes at a fish fry."
    },
    right: {
      label: "Pick a fight with an alderman.",
      meters: { scandal: "+l", party: "-m" },
      result: "You call an alderman a crook in front of a TV camera. You are on the news that night. So is the alderman's lawyer."
    }
  },

  // ---- War Chest, low ----
  {
    id: "press_chest_the_printer",
    kind: "pressure",
    title: "The Printer",
    tags: ["money"],
    when: { meters: { chest: { max: 20 } } },
    weight: 40,
    cooldown: 10,
    maxPerRun: 3,
    speaker: "narrator",
    slots: { builder: { person: "builder" } },
    background: "bg.office",
    text: [
      { when: { count: { again_chest_the_printer: { min: 2 } } },
        say: "A third trip to the printer with an empty account. {builder} doesn't sit down; the check is filled in except the amount. Taking it [[risks scandal|invites scandal]], and the press counts checks. Going without costs votes you need." },
      { when: { count: { again_chest_the_printer: { min: 1 } } },
        say: "The printer wants cash first again, and {builder}, who wants [[a variance|a parking lot|a sewer contract]], is already in the waiting room with a pen. His check [[risks scandal|invites scandal]]. Going without signs again [[costs votes|costs you votes]]." },
      "The printer won't run your [[yard signs|palm cards|mailers]] unpaid. {builder}, who wants [[a zoning change|a permit|a curb cut]], offers to pay. His check [[risks scandal|invites scandal|risks a scandal]]. Going without [[costs votes|costs you votes|costs some votes]]."
    ],
    left: {
      label: "Take his check.",
      meters: { chest: "+l", scandal: "+m" },
      add: { again_chest_the_printer: 1, style_greedy: 1 },
      result: "The signs go up by Thursday. {builder.first}'s permit comes through by the next Thursday. Nobody writes it down except the printer."
    },
    right: {
      label: "Run on what you have.",
      add: { again_chest_the_printer: 1 },
      meters: { chest: "+s", approval: "-m" },
      result: "You hand-letter two hundred signs at the kitchen table. They look homemade, because they are. Some voters like that."
    }
  },
  {
    id: "press_chest_the_raffle",
    kind: "pressure",
    title: "The Raffle",
    tags: ["money", "precinct"],
    when: { meters: { chest: { max: 20 } } },
    weight: 40,
    cooldown: 10,
    maxPerRun: 3,
    speaker: "narrator",
    slots: { spot: { pool: "spot" } },
    background: "bg.club",
    text: [
      { when: { count: { again_chest_the_raffle: { min: 2 } } },
        say: "Broke a third time. The Club's treasurer sighs before you finish the sentence, and the crowd at {spot} wants better prizes. Borrowing costs Club favor. Another raffle [[risks scandal|invites scandal]], and a fraud complaint." },
      { when: { count: { again_chest_the_raffle: { min: 1 } } },
        say: "The account is down to [[twelve|thirty|nine]] dollars again. The Club's rates have gone up, and {spot} wants a deposit for another raffle. Borrowing [[costs Club favor|costs you Club favor]]. A second raffle [[risks scandal|invites scandal]] if it flops." },
      "Your account holds [[forty-one|eighteen|sixty-three]] dollars. The Club lends at Club rates. A raffle at {spot} might work. Borrowing [[costs Club favor|costs you Club favor|costs Club goodwill]]. A raffle [[risks scandal|invites scandal|risks a scandal]] if it flops."
    ],
    left: {
      label: "Borrow from the Club.",
      add: { again_chest_the_raffle: 1 },
      meters: { chest: "+l", party: "-m" },
      result: "{kubiak} lends it with a smile and a small notebook. Every time you see him after that, he glances at the notebook."
    },
    right: {
      label: "Hold the raffle.",
      add: { again_chest_the_raffle: 1 },
      meters: { chest: "+m", approval: "+s", scandal: "+s" },
      result: "You raffle off a ham, a television, and a parking spot at City Hall. The parking spot gets you a call from the ethics board."
    }
  },

  // ---- War Chest, high ----
  {
    id: "press_chest_the_audit",
    kind: "pressure",
    title: "The Audit",
    tags: ["money", "law"],
    when: { meters: { chest: { min: 80 } } },
    weight: 40,
    cooldown: 10,
    maxPerRun: 2,
    speaker: "ada",
    background: "bg.office",
    text: [
      { when: { count: { again_chest_the_audit: { min: 1 } } },
        say: "{ada} is back with a thicker folder and more paper clips. “Still more money than your ward has. Still counting.” Giving it away [[costs money|costs cash|costs you money]]. Explaining it again [[risks scandal|invites scandal]], and she takes notes." },
      "{ada} has your filings, [[eleven|fourteen|nine]] paper clips on them. “More money than your ward has. I'm counting.” Charity [[costs money|costs cash|costs you money]]. Explaining [[risks scandal|invites scandal|risks a scandal]]."
    ],
    left: {
      label: "Give it to charity.",
      meters: { chest: "-l", approval: "+s" },
      add: { again_chest_the_audit: 1, style_generous: 1 },
      result: "You give it to the children's hospital, the food bank, and three churches. The papers call it generous. {ada} calls it late."
    },
    right: {
      label: "Explain it to her.",
      add: { again_chest_the_audit: 1 },
      meters: { scandal: "+m", party: "+s" },
      result: "You explain it for an hour. {ada} writes down every word. At the end she thanks you, which is the worst thing she could have said."
    }
  },

  // ---- Approval, low ----
  {
    id: "press_approval_the_boos",
    kind: "pressure",
    title: "Boos",
    tags: ["precinct", "rituals"],
    when: { meters: { approval: { max: 20 } } },
    weight: 40,
    cooldown: 10,
    maxPerRun: 2,
    speaker: "narrator",
    slots: { street: { pool: "street" } },
    background: "bg.street",
    text: [
      { when: { count: { again_approval_the_boos: { min: 1 } } },
        say: "They boo you again, at the [[ribbon cutting|ballgame|church supper]] on {street}, and somebody brought a sign. Another big promise [[costs money|costs cash]] you already owe. Waving it off [[risks scandal|invites scandal]] on the evening news." },
      "They boo you at the [[parade|block party|street fair]] on {street}, and the Club watched. A big promise [[costs money|costs cash|costs you money]]. Waving it off [[risks scandal|invites scandal|risks a scandal]]."
    ],
    left: {
      label: "Promise them something big.",
      add: { again_approval_the_boos: 1 },
      meters: { approval: "+l", chest: "-m" },
      result: "You promise a new pool. The crowd cheers. You will need to find a pool."
    },
    right: {
      label: "Wave and keep walking.",
      add: { again_approval_the_boos: 1 },
      meters: { approval: "+s", party: "+s", scandal: "+s" },
      result: "You wave. A man throws a [[hot dog|pretzel|program]]. It is on the news, the hot dog more than you."
    }
  },

  // ---- Approval, high ----
  {
    id: "press_approval_the_draft",
    kind: "pressure",
    title: "Run",
    tags: ["club", "precinct"],
    when: { meters: { approval: { min: 80 } } },
    weight: 55,
    cooldown: 10,
    maxPerRun: 2,
    speaker: "narrator",
    background: "bg.street",
    text: [
      { when: { count: { again_approval_the_draft: { min: 1 } } },
        say: "The [[stickers|buttons|T-shirts]] are back in a second color, with a phone number for volunteers, and the Club has called it. Telling people to stop [[costs votes|costs you votes]]. Wearing one [[costs Club favor|costs you Club favor]] for good." },
      "Someone printed [[bumper stickers|buttons|T-shirts]] with your name and RUN, not from the Club. The Club has seen them. Stopping them [[costs votes|costs you votes|costs some votes]]. Wearing one [[costs Club favor|costs you Club favor|costs Club goodwill]]."
    ],
    left: {
      label: "Tell people to stop.",
      add: { again_approval_the_draft: 1 },
      meters: { approval: "-l", party: "+s" },
      result: "You ask the ward, politely, to stop liking you so much. It works better than it should. The Club approves."
    },
    right: {
      label: "Wear one.",
      add: { again_approval_the_draft: 1 },
      meters: { approval: "+s", party: "-m" },
      result: "You wear it to the Club's spring dinner. Nobody mentions it. Everybody writes it down."
    }
  },

  // ---- Party, low ----
  {
    id: "press_party_the_empty_chair",
    kind: "pressure",
    title: "The Empty Chair",
    tags: ["club"],
    when: { meters: { party: { max: 20 } } },
    weight: 40,
    cooldown: 10,
    maxPerRun: 2,
    speaker: "teddy",
    background: "bg.club",
    text: [
      { when: { count: { again_party_the_empty_chair: { min: 1 } } },
        say: "Another Club dinner, and your card has moved past the kitchen door to the coat check, beside a man who is, once again, a dentist. Running Teddy's errand [[risks scandal|invites scandal]]. Staying for his raffle [[costs money|costs cash]]." },
      "At the Club dinner your card sits by the kitchen door, beside a man who [[sells insurance|is a dentist|wandered in from a wedding]]. A favor for Teddy [[risks scandal|invites scandal|risks a scandal]]. Sitting it out [[costs money|costs cash|costs you money]]."
    ],
    left: {
      label: "Deliver a favor for Teddy.",
      add: { again_party_the_empty_chair: 1 },
      meters: { party: "+l", scandal: "+m" },
      result: "You get {teddy}'s brother-in-law a job at the water department. Next month your card is three tables closer to the front."
    },
    right: {
      label: "Eat with the dentist.",
      add: { again_party_the_empty_chair: 1 },
      meters: { party: "+s", approval: "+s", chest: "-m" },
      result: "The dentist is good company and, it turns out, a donor. You both leave before the speeches."
    }
  },

  // ---- Party, high ----
  {
    id: "press_party_the_errand",
    kind: "pressure",
    title: "The Errand",
    tags: ["club", "law"],
    when: { meters: { party: { min: 80 } } },
    weight: 40,
    cooldown: 10,
    maxPerRun: 2,
    speaker: "kubiak",
    background: "bg.club",
    text: [
      { when: { count: { again_party_the_errand: { min: 1 } } },
        say: "{kubiak} is back with another [[contract|letter|form]] to sign unread, thicker, the last page folded under. Reading it [[costs Club favor|costs you Club favor]]. Signing [[risks scandal|invites scandal]], and nobody says where the last one went." },
      "{kubiak} asks you to sign [[a contract|a letter|a payroll form]] unread. “It's nothing.” Reading it [[costs Club favor|costs you Club favor|costs Club goodwill]]. Signing [[risks scandal|invites scandal|risks a scandal]]."
    ],
    left: {
      label: "Read it first.",
      add: { again_party_the_errand: 1 },
      meters: { party: "-l", approval: "+s" },
      result: "You read it. It is not nothing. You sign it anyway, but now the Chairman knows that you read things."
    },
    right: {
      label: "Sign it.",
      add: { again_party_the_errand: 1 },
      meters: { party: "+m", scandal: "+m" },
      result: "You sign. {kubiak|cap} puts it in a drawer and pats the drawer. The drawer is going to be important someday."
    }
    },
  {
    id: "press_party_the_loyalty_vote",
    kind: "pressure",
    title: "Whatever the Club Wants",
    tags: ["club", "press"],
    when: { meters: { party: { min: 80 } } },
    weight: 40,
    cooldown: 8,
    maxPerRun: 2,
    speaker: "delia",
    background: "bg.newsroom",
    text: [
      { when: { count: { again_party_the_loyalty_vote: { min: 1 } } },
        say: "{delia} is back with a new count, [[two hundred and forty|three hundred and thirty|two hundred and two]] Club votes in a row, and a photographer. Naming a vote you'd take back costs Club favor. Defending all of them costs you votes." },
      "{delia} has counted: you have voted with the Club [[two hundred and twelve|three hundred and four|one hundred and ninety]] times in a row. Naming one vote you would take back costs Club favor. Defending them all costs votes, and risks scandal."
    ],
    left: {
      label: "Name a vote.",
      add: { again_party_the_loyalty_vote: 1 },
      meters: { party: "-l", approval: "+s" },
      result: "You name the [[snowplow contract|parking garage|pension vote]]. It runs on page one. Upstairs above the bakery, they read it twice."
    },
    right: {
      label: "Say the Club was right.",
      add: { again_party_the_loyalty_vote: 1 },
      meters: { party: "+s", approval: "-m", scandal: "+s" },
      result: "The headline is a number. It is a very large number, and it follows you to every debate for a year."
    }
  },
  {
    id: "press_party_the_scapegoat",
    kind: "pressure",
    title: "Someone Has to Sign",
    tags: ["club", "law"],
    when: { meters: { party: { min: 80 } } },
    weight: 40,
    cooldown: 8,
    maxPerRun: 2,
    speaker: "teddy",
    background: "bg.club",
    text: [
      { when: { count: { again_party_the_scapegoat: { min: 1 } } },
        say: "{teddy} has another review that needs a chair, the [[harbor lease|snow contract|bus depot]] this time, with your name already typed on the cover. Declining [[costs Club favor|costs you Club favor]]. Taking it [[risks scandal|invites scandal]] twice over." },
      "{teddy} wants you chairing the [[towing contract|pension board|parking authority]] review, your name on the report if it ever needs one. Declining [[costs Club favor|costs you Club favor|costs Club goodwill]]. Taking it [[risks scandal|invites scandal|risks a scandal]]."
    ],
    left: {
      label: "Say you're too busy.",
      add: { again_party_the_scapegoat: 1 },
      meters: { party: "-l", chest: "+s" },
      result: "{teddy} gives it to someone younger and hungrier. You watch the younger one sign everything, and you feel old and very safe."
    },
    right: {
      label: "Take the chair.",
      add: { again_party_the_scapegoat: 1 },
      meters: { party: "+s", scandal: "+m", chest: "-s" },
      result: "Your name goes on the report, on every page, at the bottom, where people sign things they will have to explain later."
    }
  },
  {
    id: "press_approval_the_profile",
    kind: "pressure",
    title: "The Profile",
    tags: ["press", "club"],
    when: { meters: { approval: { min: 80 } } },
    weight: 55,
    cooldown: 8,
    maxPerRun: 2,
    speaker: "delia",
    background: "bg.newsroom",
    text: [
      { when: { count: { again_approval_the_profile: { min: 1 } } },
        say: "{delia} wants a second profile, a longer one, with your [[mother|old teacher|barber]] quoted. The Club still prefers profiles of the Mayor. Declining again [[costs votes|costs you votes]]. Talking [[costs Club favor|costs you Club favor]]." },
      "{delia} wants a profile of the most popular [[alderman|officeholder|name]] in Port Calder. The Club likes profiles only of the Mayor. Declining [[costs votes|costs you votes|costs some votes]]. Talking [[costs Club favor|costs you Club favor|costs Club goodwill]]."
    ],
    left: {
      label: "Decline the profile.",
      add: { again_approval_the_profile: 1 },
      meters: { approval: "-l", party: "+s" },
      result: "You say you are just one of fifty. {delia} prints that, as a single line, under a much longer profile of somebody else."
    },
    right: {
      label: "Give her the interview.",
      add: { again_approval_the_profile: 1 },
      meters: { approval: "+s", party: "-m", scandal: "+s" },
      result: "The profile runs with your photograph above the fold. Three people at the Club cut it out. None of them frame it."
    }
  },
  {
    id: "press_approval_the_rival_club",
    kind: "pressure",
    title: "Your Own Club",
    tags: ["club", "rivals"],
    when: { meters: { approval: { min: 80 } } },
    weight: 55,
    cooldown: 8,
    maxPerRun: 2,
    speaker: "kubiak",
    background: "bg.club",
    text: [
      { when: { count: { again_approval_the_rival_club: { min: 1 } } },
        say: "{kubiak|cap} is back with a list of block captains who say your name now instead of the Club's. Saying they're the Club's costs you the ward's love. Saying they're the ward's costs Club favor, and money." },
      "{kubiak|cap} has heard that people in the ward call themselves your people now, not the Club's. He would like to know whose they are, over [[coffee|a pastry|nothing at all]]. The Club's answer costs votes. The ward's costs Club favor and money."
    ],
    left: {
      label: "Say they're the Club's.",
      add: { again_approval_the_rival_club: 1 },
      meters: { approval: "-l", party: "+s" },
      result: "You tell your precinct captains to say the Club's name first. They do, loudly. Some of the voters stop saying anything."
    },
    right: {
      label: "Say they're the ward's.",
      add: { again_approval_the_rival_club: 1 },
      meters: { approval: "+s", party: "-m", chest: "-s" },
      result: "{kubiak|cap} nods slowly. Your ward's paving budget is very small next year, and nobody can say why."
    }
  }
]);
