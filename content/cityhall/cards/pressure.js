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
    speaker: "narrator",
    background: "bg.home",
    text: "There is a news van on your lawn [[every morning this week|since Sunday|three days running]]. Your neighbors have started [[mowing in their good clothes|waving at the camera|charging for parking]]. Every day the van stays, the story stays on the six o'clock news.",
    left: {
      label: "Hire a crisis consultant.",
      meters: { scandal: "-l", chest: "-m" },
      result: "The consultant tells you to say less, smile more, and buy a dog. The van leaves. The bill does not."
    },
    right: {
      label: "Bring them coffee.",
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
    speaker: "narrator",
    slots: { clerk: { person: "staffer" } },
    background: "bg.office",
    text: "A grand jury subpoena for your office files arrives by messenger. {clerk}, who has kept those files for [[eleven|nine|fourteen]] years, asks you very quietly whether {clerk.he} should start making copies, or stop.",
    left: {
      label: "Hand over everything.",
      meters: { scandal: "-l", party: "-m" },
      result: "You hand over every box. The prosecutors are pleasantly surprised. The Club is unpleasantly surprised."
    },
    right: {
      label: "Ask about the shredder.",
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
    speaker: "narrator",
    slots: { voter: { person: "voter" } },
    background: "bg.street",
    text: "{voter} stops you outside the [[bakery|bank|pharmacy]] to say how much {voter.he} likes your opponent. You do not have an opponent. {voter.he|cap} has you confused with [[the alderman|a weatherman|a dentist]].",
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
    speaker: "narrator",
    slots: { spot: { pool: "spot" } },
    background: "bg.club",
    text: "At the Friday fish fry at {spot}, the man at the microphone thanks every elected official in the room by name. He skips you. Then he thanks the man who [[fixed the coffee urn|brought the tartar sauce|parked the cars]].",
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
    speaker: "narrator",
    slots: { builder: { person: "builder" } },
    background: "bg.office",
    text: "The printer will not run your [[yard signs|palm cards|mailers]] until you pay for the last ones. Then {builder}, who wants [[a zoning change|a permit|a curb cut]], offers to pay the printer himself.",
    left: {
      label: "Take his check.",
      meters: { chest: "+l", scandal: "+m" },
      add: { style_greedy: 1 },
      result: "The signs go up by Thursday. {builder.first}'s permit comes through by the next Thursday. Nobody writes it down except the printer."
    },
    right: {
      label: "Run on what you have.",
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
    speaker: "narrator",
    slots: { spot: { pool: "spot" } },
    background: "bg.club",
    text: "Your campaign account has [[forty-one|eighteen|sixty-three]] dollars in it. The Club will lend you money at the Club's rate. Or you can hold a raffle at {spot} and hope people still buy tickets from you.",
    left: {
      label: "Borrow from the Club.",
      meters: { chest: "+l", party: "-m" },
      result: "{kubiak} lends it with a smile and a small notebook. Every time you see him after that, he glances at the notebook."
    },
    right: {
      label: "Hold the raffle.",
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
    speaker: "ada",
    background: "bg.office",
    text: "{ada} has your campaign's filings on her desk with [[eleven|fourteen|nine]] paper clips on them. “This is more money than your ward has,” she says. “I'm not accusing you. I'm counting.”",
    left: {
      label: "Give it to charity.",
      meters: { chest: "-l", approval: "+s" },
      add: { style_generous: 1 },
      result: "You give it to the children's hospital, the food bank, and three churches. The papers call it generous. {ada} calls it late."
    },
    right: {
      label: "Explain it to her.",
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
    speaker: "narrator",
    slots: { street: { pool: "street" } },
    background: "bg.street",
    text: "They boo you at the [[parade on|block party on|street fair on]] {street}. Not everyone. Enough that the high school band stops to listen. The Club was watching, and it does not slate people the ward boos.",
    left: {
      label: "Promise them something big.",
      meters: { approval: "+l", chest: "-m" },
      result: "You promise a new pool. The crowd cheers. You will need to find a pool."
    },
    right: {
      label: "Wave and keep walking.",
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
    speaker: "narrator",
    background: "bg.street",
    text: "Somebody in the ward has printed [[bumper stickers|buttons|T-shirts]] that say only your last name and the word RUN. They are not from the Club. The Club has seen them.",
    left: {
      label: "Tell people to stop.",
      meters: { approval: "-l", party: "+s" },
      result: "You ask the ward, politely, to stop liking you so much. It works better than it should. The Club approves."
    },
    right: {
      label: "Wear one.",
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
    speaker: "teddy",
    background: "bg.club",
    text: "At the Club's monthly dinner, your place card is at the table by the kitchen door. {teddy} will not look at you. The man next to you [[sells insurance|is somebody's dentist|has wandered in from a wedding]].",
    left: {
      label: "Deliver a favor for Teddy.",
      meters: { party: "+l", scandal: "+m" },
      result: "You get {teddy}'s brother-in-law a job at the water department. Next month your card is three tables closer to the front."
    },
    right: {
      label: "Eat with the dentist.",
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
    speaker: "kubiak",
    background: "bg.club",
    text: "{kubiak} asks you to sign [[a contract|a letter|a payroll form]] that you have not read. “It's nothing,” he says. “I'd do it myself, but you know how it is.” You do know how it is. That is what worries you.",
    left: {
      label: "Read it first.",
      meters: { party: "-l", approval: "+s" },
      result: "You read it. It is not nothing. You sign it anyway, but now the Chairman knows that you read things."
    },
    right: {
      label: "Sign it.",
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
    speaker: "delia",
    background: "bg.newsroom",
    text: "{delia} has counted: you have voted with the Club [[two hundred and twelve|three hundred and four|one hundred and ninety]] times in a row. Her editor wants a headline. She offers you the chance to name one vote you would take back.",
    left: {
      label: "Name a vote.",
      meters: { party: "-l", approval: "+s" },
      result: "You name the [[snowplow contract|parking garage|pension vote]]. It runs on page one. Upstairs above the bakery, they read it twice."
    },
    right: {
      label: "Say the Club was right.",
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
    speaker: "teddy",
    background: "bg.club",
    text: "{teddy} says the Club needs someone it trusts to chair the [[towing contract|pension board|parking authority]] review. It needs someone whose name can be on the report, he says, if the report ever has to be about someone.",
    left: {
      label: "Say you're too busy.",
      meters: { party: "-l", chest: "+s" },
      result: "{teddy} gives it to someone younger and hungrier. You watch the younger one sign everything, and you feel old and very safe."
    },
    right: {
      label: "Take the chair.",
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
    speaker: "delia",
    background: "bg.newsroom",
    text: "{delia} wants to write a profile: the most popular [[alderman|officeholder|name]] in Port Calder, in your own words. The Club reads the Ledger too, and it does not like profiles of anyone but the Mayor.",
    left: {
      label: "Decline the profile.",
      meters: { approval: "-l", party: "+s" },
      result: "You say you are just one of fifty. {delia} prints that, as a single line, under a much longer profile of somebody else."
    },
    right: {
      label: "Give her the interview.",
      meters: { approval: "+s", party: "-m", scandal: "+s" },
      result: "The profile runs on a Sunday, with your photograph above the fold. Three people at the Club cut it out. None of them frame it."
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
    speaker: "kubiak",
    background: "bg.club",
    text: "{kubiak|cap} has heard that people in the ward call themselves your people now, not the Club's. He would like to know whose people they are. He would like to know this morning, over [[coffee|a pastry|nothing at all]].",
    left: {
      label: "Say they're the Club's.",
      meters: { approval: "-l", party: "+s" },
      result: "You tell your precinct captains to say the Club's name first. They do, loudly. Some of the voters stop saying anything."
    },
    right: {
      label: "Say they're the ward's.",
      meters: { approval: "+s", party: "-m", chest: "-s" },
      result: "{kubiak|cap} nods slowly. Your ward's paving budget is very small next year, and nobody can say why."
    }
  }
]);
