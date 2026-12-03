// The CI's own cards (DESIGN.md 19.5). The wire from the first season: rising in
// the family is your assignment. The CI starts with fed_contact, so the
// cooperation route (arc-okoro.js) runs alongside these. Two arcs end the run:
// the ceremony (Made Man, Confidential) and the beating (Unauthorized, 7.7).
// Handler's Promotion is the Heat floor, set in origins.js.
// Flags: ci_ceremony_wired. Counter: ci_unauthorized.
Game.pack("mafia").cards([

  // ---- Arc: the ceremony ----
  {
    id: "ci_the_ceremony",
    title: "The Ceremony",
    arc: "ci_made",
    tags: ["law", "rituals"],
    when: { origin: "ci", rank: "associate", turn: { min: 4 }, flags: { has: ["fed_contact"] } },
    weight: 70,
    maxPerRun: 1,
    speaker: "okoro",
    background: "bg.precinct",
    text: "{okoro} hears [[you're close to being made|your name has gone up|they're about to make you]]. Nobody has ever taped a making ceremony. Wearing her wire to it costs your crew's trust. Refusing [[draws heat|brings heat|draws attention]] from her.",
    left: {
      label: "Refuse to tape it.",
      meters: { heat: "+s", respect: "+s" },
      add: { fed_stalls: 1 },
      cast: { okoro: { bond: -1 } },
      result: "You tell her some things aren't for sale. She says everything is, and writes the date of your ceremony on her calendar anyway."
    },
    right: {
      label: "Wear the wire to it.",
      meters: { heat: "-s", loyalty: "-s" },
      set: ["ci_ceremony_wired"],
      add: { fed_trust: 1, wire_risk: 1 },
      result: "She tapes it under your collar herself and tells you not to sweat. You'll be standing next to a candle. You'll sweat."
    }
  },
  {
    id: "ci_made_on_tape",
    title: "On Tape",
    arc: "ci_made",
    tags: ["law", "rituals"],
    when: { origin: "ci", rank: { min: "soldier" }, flags: { has: ["ci_ceremony_wired", "fed_contact"] } },
    weight: 80,
    maxPerRun: 1,
    speaker: "okoro",
    background: "bg.precinct",
    text: "The tape is perfect: the oath, the blood, every name in the room. {okoro} says you can come in now, like a door closing. Coming in costs the life. Staying undercover [[draws heat|brings heat|draws attention]] and costs face.",
    left: {
      label: "Come in. Leave the life.",
      meters: { heat: "-s", loyalty: "-m" },
      end: "made_man_confidential",
      result: "You get in her car and don't look back at the street. She drives with both hands, and for once she doesn't ask you anything."
    },
    right: {
      label: "Stay undercover.",
      meters: { heat: "+m", respect: "-s" },
      clear: ["ci_ceremony_wired"],
      add: { wire_risk: 1 },
      result: "You tell her you're more use inside. She lets you go back. She keeps the tape, and now so does a prosecutor."
    }
  },

  // ---- Arc: the beating ----
  {
    id: "ci_ferry_street",
    title: "Ferry Street",
    arc: "ci_violence",
    tags: ["collections", "law"],
    when: { origin: "ci", flags: { has: ["fed_contact"] }, turn: { min: 5 } },
    weight: 16,
    cooldown: 16,
    maxPerRun: 3,
    speaker: "crumbs",
    slots: { debtor: { person: "townsman" } },
    background: "bg.street",
    text: "{crumbs} needs {debtor} taught a lesson tonight. {okoro} said no violence she hasn't signed off on, and she's hard to reach at night. Calling her first costs loyalty. Teaching it [[draws heat|brings heat|draws attention]].",
    left: {
      label: "Call her first.",
      meters: { loyalty: "-m", heat: "-s" },
      add: { fed_stalls: 1 },
      result: "She doesn't pick up. You stand outside {debtor.first}'s door until midnight, talking. {crumbs} hears you talked."
    },
    right: {
      label: "Teach the lesson.",
      meters: { loyalty: "+m", heat: "+s" },
      add: { ci_unauthorized: 1, style_violent: 1 },
      result: "You teach it. {debtor.first} pays on Friday, with his left hand. {crumbs} pats your cheek. {okoro} doesn't know yet."
    }
  },
  {
    id: "ci_the_county",
    title: "The County",
    arc: "ci_violence",
    tags: ["law", "crew"],
    when: { origin: "ci", flags: { has: ["fed_contact"] }, count: { ci_unauthorized: { min: 1 } }, turn: { min: 10 } },
    weight: 40,
    maxPerRun: 2,
    cooldown: 12,
    speaker: "narrator",
    background: "bg.precinct",
    text: "A county detective has one of the men you taught a lesson, and the man is talking. One call. Okoro's number is in your shoe. The family's lawyer [[costs money|costs cash|costs you money]]. Calling Okoro [[draws heat|brings heat|draws attention]].",
    left: {
      label: "Call the family's lawyer.",
      meters: { cash: "-m", loyalty: "-s" },
      add: { ci_unauthorized: -1, wire_risk: 1 },
      result: "The lawyer gets you out by morning and asks, very politely, why the detective kept looking at your shoes."
    },
    right: {
      label: "Call Okoro.",
      meters: { heat: "+m", respect: "-s" },
      end: "unauthorized",
      result: "She picks up on the first ring. She listens to the whole thing. Then she says she doesn't know anyone by that name."
    }
  },

  // ---- The deck ----
  {
    id: "ci_the_laundromat",
    title: "The Laundromat",
    tags: ["law", "favors"],
    when: { origin: "ci", flags: { has: ["fed_contact"] } },
    weight: { base: 16, mods: [{ when: { turn: { min: 40 } }, mul: 1.5 }] },
    cooldown: 10,
    speaker: "okoro",
    background: "bg.street",
    slots: { day: { pool: "day" } },
    text: "{day} at the laundromat on Pell Street. {okoro} folds [[towels|sheets|towels and sheets]] and asks what you have [[this week|today|lately]]. Giving her a little costs your crew's trust. Giving nothing [[draws heat|brings heat|draws attention]].",
    left: {
      label: "Give her nothing.",
      meters: { heat: "+s", respect: "+s" },
      add: { fed_stalls: 1 },
      result: "She says she had a slow week too, and that slow weeks are how people end up back in a room with two kilos and no paper."
    },
    right: {
      label: "Give her a little.",
      meters: { heat: "-m", loyalty: "-s" },
      add: { fed_trust: 1, wire_risk: 1 },
      result: "You give her a truck route. She folds a towel into a perfect square and says it's a start."
    }
  },
  {
    id: "ci_the_shoe",
    title: "The Shoe",
    tags: ["crew", "law"],
    when: { origin: "ci", flags: { has: ["fed_contact"] }, turn: { min: 8 } },
    weight: { base: 14, mods: [{ when: { turn: { min: 40 } }, mul: 1.5 }] },
    cooldown: 18,
    speaker: "narrator",
    slots: { soldier: { person: "wiseguy" } },
    background: "bg.bar",
    text: "Poker night. {soldier} bets his shoes, then yours, and reaches for your left foot. {okoro}'s number is inside the left shoe. Playing along [[draws heat|brings heat|draws attention]]. Flipping the table costs loyalty.",
    left: {
      label: "Play along. Risk the shoe.",
      meters: { respect: "-s", heat: "+s" },
      add: { wire_risk: 1 },
      result: "You hand him the right shoe, laughing. He wanted the left. He lets it go. He doesn't let it go."
    },
    right: {
      label: "Flip the table.",
      meters: { respect: "+s", loyalty: "-m" },
      add: { style_violent: 1 },
      result: "You put him on the floor over a joke. The game breaks up. Everybody decides you have a temper, which is better than what they might have decided."
    }
  },
  {
    id: "ci_the_other_one",
    title: "The Other One",
    tags: ["crew", "law"],
    when: { origin: "ci", flags: { has: ["fed_contact"] }, turn: { min: 12 } },
    weight: { base: 12, mods: [{ when: { turn: { min: 40 } }, mul: 1.5 }] },
    maxPerRun: 1,
    speaker: "narrator",
    slots: { rat: { person: "wiseguy" } },
    background: "bg.street",
    text: "You see {rat} come out of the laundromat on Pell Street on a Tuesday, with no laundry. {okoro} has more than one of you. Telling the family [[draws heat|brings heat|draws the heat]] on everyone. Keeping it [[costs loyalty|costs you loyalty|costs some loyalty]].",
    left: {
      label: "Give him to the family.",
      meters: { loyalty: "+l", heat: "+m" },
      add: { wire_risk: 1 },
      cast: { okoro: { bond: -1 } },
      result: "{rat.first} goes for a drive and doesn't come back. {okoro} loses an informant and knows exactly who cost her one."
    },
    right: {
      label: "Keep it to yourself.",
      meters: { loyalty: "-s", heat: "-s" },
      result: "You say nothing. Every Tuesday from now on you do your laundry somewhere else, and you watch him the way he probably watches you."
    }
  },
  {
    id: "ci_the_raid",
    title: "Thursday Night",
    tags: ["law", "vice"],
    when: { origin: "ci", flags: { has: ["fed_contact"] } },
    weight: { base: 14, mods: [{ when: { turn: { min: 40 } }, mul: 1.5 }] },
    cooldown: 16,
    speaker: "okoro",
    background: "bg.street",
    text: "{okoro} [[tells you|calls to tell you|leaves word for you]] to stay home Thursday night. Thursday is the crew's card game, and you [[deal|always deal|run the bank]]. Staying home quietly costs loyalty. Warning the crew [[draws heat|brings heat|draws attention]].",
    left: {
      label: "Stay home. Warn nobody.",
      meters: { loyalty: "-m", heat: "-s" },
      result: "You call in sick. The game is raided at eleven. Everyone arrested asks the same question in the holding cell: where were you?"
    },
    right: {
      label: "Warn the crew.",
      meters: { loyalty: "+m", heat: "+s" },
      add: { wire_risk: 1 },
      cast: { okoro: { bond: -1 } },
      result: "The game moves to Wednesday. Agents raid an empty room. {okoro} doesn't mention it, which is how you know she's writing it down."
    }
  },
  {
    id: "ci_the_bonus",
    title: "Expenses",
    tags: ["money", "law"],
    when: { origin: "ci", flags: { has: ["fed_contact"] }, count: { fed_trust: { min: 1 } } },
    weight: { base: 12, mods: [{ when: { turn: { min: 40 } }, mul: 1.5 }] },
    cooldown: 16,
    speaker: "okoro",
    background: "bg.office",
    text: "{okoro} hands you an envelope [[across the table|in the laundromat|on a park bench]]: Bureau expense money, with a receipt to sign. [[Your name, on a federal receipt.|Your signature, on federal paper.]] Signing pays and costs loyalty. Refusing [[costs money|costs cash|costs you money]].",
    left: {
      label: "Refuse to sign.",
      meters: { cash: "-s", respect: "+s" },
      add: { fed_stalls: 1 },
      result: "You hand it back. {okoro} says that's a first. She writes that down too."
    },
    right: {
      label: "Sign for it.",
      meters: { cash: "+m", loyalty: "-s" },
      add: { wire_risk: 1 },
      result: "You sign. The cash is clean and new, sequential bills. You spend them very carefully, one at a time, in different parts of town."
    }
  },
  {
    id: "ci_your_mother",
    title: "Sunday",
    tags: ["home", "law"],
    when: { origin: "ci", flags: { has: ["fed_contact"] } },
    weight: { base: 12, mods: [{ when: { turn: { min: 40 } }, mul: 1.5 }] },
    cooldown: 20,
    speaker: "narrator",
    background: "bg.home",
    text: "Your mother has seen a [[gray|tan|blue]] car outside her house [[all week|since Sunday|three days running]], a woman in it reading [[the paper|a paperback|the racing form]]. Asking Okoro to move it costs loyalty. Telling your mother to be proud [[draws heat|brings heat|draws attention]].",
    left: {
      label: "Ask Okoro to move the car.",
      meters: { heat: "-s", loyalty: "-s" },
      add: { fed_trust: 1 },
      result: "The car moves. {okoro} tells you she moved it as a favor. You owe her a favor now, which she always gets back."
    },
    right: {
      label: "Tell her to be proud.",
      meters: { respect: "+s", heat: "+s" },
      result: "You tell her it's the family's car, looking after her. She's proud. She brings the woman coffee on Friday."
    }
  },
  {
    id: "ci_washington",
    title: "Washington",
    tags: ["law", "favors"],
    when: { origin: "ci", flags: { has: ["fed_contact"] }, meters: { heat: { max: 30 } } },
    weight: 24,
    cooldown: 14,
    speaker: "okoro",
    background: "bg.precinct",
    text: "{okoro} mentions, folding towels, that Washington has an opening. Her replacement would review every file, and yours is thin. Feeding her more [[draws heat|brings heat|draws the heat]] and [[costs loyalty|costs you loyalty|costs some loyalty]]. Letting her go [[costs money|costs you money|costs cash]]: the new one may want some.",
    left: {
      label: "Give her more to report.",
      meters: { heat: "+m", loyalty: "-s" },
      add: { fed_trust: 1, wire_risk: 1 },
      result: "You give her a captain's schedule and a bookmaker's back room. The file gets thicker. So does the feeling that someone is looking at you."
    },
    right: {
      label: "Wish her luck.",
      meters: { heat: "-s", cash: "-s" },
      result: "You buy her a good pen for Washington. She thanks you. She's the only person in Port Calder who would be sorry to see you dead."
    }
  },

// ---- More of the deck (Milestone 5: 20 cards per origin) ----
  {
    id: "ci_the_new_partner",
    title: "The New Partner",
    tags: ["law", "favors"],
    when: { origin: "ci", flags: { has: ["fed_contact"] }, turn: { min: 10 } },
    weight: { base: 12, mods: [{ when: { turn: { min: 40 } }, mul: 1.5 }] },
    maxPerRun: 1,
    speaker: "agent",
    slots: { agent: { person: "townsman" } },
    background: "bg.street",
    text: "{okoro} is in Washington, and her new partner, {agent}, in a sport coat that says Bureau, wants to talk in his car. Getting in costs loyalty if you're seen. Waiting for Okoro [[costs money|costs cash|costs you money]].",
    left: {
      label: "Wait for Okoro.",
      meters: { cash: "-s", respect: "+s" },
      add: { fed_stalls: 1 },
      result: "You walk past his car without looking at it. He writes you up as uncooperative. {okoro} tears the page out of the file when she gets back."
    },
    right: {
      label: "Get in the car.",
      meters: { heat: "+s", loyalty: "-m" },
      add: { wire_risk: 1, fed_trust: 1 },
      result: "You get in. He talks loudly, parks badly, and asks for names in the first minute. {okoro} comes back early, and doesn't say why."
    }
  },
  {
    id: "ci_the_pat_down",
    title: "Arms Up",
    tags: ["crew", "law"],
    when: { origin: "ci", flags: { has: ["fed_contact"] }, turn: { min: 6 } },
    weight: { base: 12, mods: [{ when: { turn: { min: 40 } }, mul: 1.5 }] },
    cooldown: 18,
    speaker: "soldier",
    slots: { soldier: { person: "wiseguy" } },
    background: "bg.bar",
    text: "Before the sit-down, {soldier} pats everyone down, captains too, because somebody is talking. He gets to you last. Letting him [[costs face|costs you face|costs some face]]. Patting him down first costs loyalty.",
    left: {
      label: "Let him frisk you.",
      meters: { respect: "-m", heat: "-s" },
      result: "You put your arms up and make a joke about his cologne. You're clean tonight. You weren't clean on Tuesday."
    },
    right: {
      label: "Pat him down first.",
      meters: { respect: "+m", loyalty: "-s" },
      add: { style_violent: 1 },
      result: "You pat him down first, slowly, in front of everybody. The room laughs. He doesn't, and he'll remember who laughed."
    }
  },
  {
    id: "ci_the_grand_jury",
    title: "Under Oath",
    tags: ["law", "orders"],
    when: { origin: "ci", flags: { has: ["fed_contact"] }, rank: { min: "soldier" } },
    weight: { base: 12, mods: [{ when: { turn: { min: 40 } }, mul: 1.5 }] },
    maxPerRun: 1,
    speaker: "narrator",
    background: "bg.precinct",
    text: "A grand jury subpoena, for you, in a case {okoro} didn't mention. The family's lawyer says [[to take the Fifth|take the Fifth|to take the Fifth, every time]]. {okoro} says to lie, because the truth would [[end you|end you, and her case|get you killed]], and she can't help with perjury.",
    left: {
      label: "Lie under oath.",
      meters: { heat: "-s", loyalty: "-m" },
      add: { wire_risk: 1 },
      result: "You lie, smoothly, for an hour. Nobody in the family hears about it. It's now a federal crime that only {okoro} knows you did."
    },
    right: {
      label: "Take the Fifth.",
      meters: { loyalty: "+m", heat: "+s" },
      result: "You take the Fifth thirty-one times. The family is proud of you. The prosecutor writes your name on a list of people to try again."
    }
  },
  {
    id: "ci_the_birthday",
    title: "Many Happy Returns",
    tags: ["home", "law"],
    when: { origin: "ci", flags: { has: ["fed_contact"] }, turn: { min: 8 } },
    weight: { base: 10, mods: [{ when: { turn: { min: 40 } }, mul: 1.5 }] },
    maxPerRun: 1,
    speaker: "narrator",
    background: "bg.home",
    text: "An unsigned birthday card [[comes|arrives|turns up]] at your mother's with a laundromat token taped inside. Your [[cousin|aunt]] thinks it's something else. Laughing it off [[costs face|costs you face|costs some face]]. Telling Okoro never again [[draws heat|brings heat|draws attention]].",
    left: {
      label: "Tell Okoro: never again.",
      meters: { heat: "+s", cash: "-s" },
      add: { fed_stalls: 1 },
      result: "You tell her never again, at your mother's house, ever. {okoro} says she's sorry. She says it like someone reading it off a card."
    },
    right: {
      label: "Laugh it off.",
      meters: { respect: "-m", heat: "-s" },
      result: "You say it's from a girl you met at a laundromat. Your mother is thrilled. The family laughs. One of them keeps looking at the token."
    }
  },
  {
    id: "ci_find_the_rat",
    title: "Find the Rat",
    tags: ["orders", "law"],
    when: { origin: "ci", flags: { has: ["fed_contact"] }, rank: { min: "soldier" }, cast: { crumbs: { status: "active" } } },
    weight: { base: 12, mods: [{ when: { turn: { min: 40 } }, mul: 1.5 }] },
    maxPerRun: 1,
    speaker: "crumbs",
    background: "bg.booth",
    text: "{crumbs} has decided somebody is talking, and wants you to find out who, [[quietly|by Sunday|before Christmas]], his hand on your neck like [[a father|an uncle|a priest]]. Naming somebody else [[draws heat|brings heat|draws attention]]. Insisting nobody's talking costs his trust.",
    left: {
      label: "Insist nobody's talking.",
      meters: { loyalty: "-m", heat: "-s" },
      result: "You tell him the crew is clean. {crumbs} nods, slowly. He says that's just what a rat would say, and then he laughs, mostly."
    },
    right: {
      label: "Point at somebody else.",
      meters: { loyalty: "+m", heat: "+s" },
      add: { wire_risk: 1 },
      result: "You give him a name: a man who was already leaving. {crumbs} thanks you. The man leaves faster than he planned, and not for Florida."
    }
  },
  {
    id: "ci_the_setup",
    title: "The Buy",
    tags: ["law", "crew"],
    when: { origin: "ci", flags: { has: ["fed_contact"] }, turn: { min: 12 } },
    weight: { base: 12, mods: [{ when: { turn: { min: 40 } }, mul: 1.5 }] },
    cooldown: 20,
    speaker: "okoro",
    slots: { friend: { person: "wiseguy" } },
    background: "bg.street",
    text: "{okoro} wants {friend} on tape selling something, anything. He stood up at your ceremony, and has two kids and a bad back. Setting him up costs your loyalty. Refusing costs face and [[draws heat|brings heat|draws attention]].",
    left: {
      label: "Refuse to set him up.",
      meters: { heat: "+s", respect: "-m" },
      add: { fed_stalls: 1 },
      cast: { okoro: { bond: -1 } },
      result: "You tell her not him. She says that isn't how this works. She finds somebody else to introduce him, and it takes her a month."
    },
    right: {
      label: "Set it up.",
      meters: { heat: "-m", loyalty: "-m" },
      add: { fed_trust: 1, wire_risk: 1 },
      result: "You introduce them at a bar. {friend.first} sells him a case of radios. He does four years, and sends you a Christmas card from inside."
    }
  },
  {
    id: "ci_the_brochure",
    title: "Somewhere Warm",
    tags: ["law", "home"],
    when: { origin: "ci", flags: { has: ["fed_contact"] }, turn: { min: 24 } },
    weight: { base: 10, mods: [{ when: { turn: { min: 40 } }, mul: 1.5 }] },
    maxPerRun: 1,
    speaker: "narrator",
    background: "bg.street",
    text: "{okoro} leaves a brochure in your [[glove box|mailbox|coat pocket]]: a town in Arizona, a [[hardware store|diner|bait shop]], a new name. It's far from your mother. Keeping it [[costs face|costs you face|costs some face]]. Throwing it out risks a soldier finding it.",
    left: {
      label: "Keep it. Consider leaving.",
      meters: { heat: "-s", respect: "-m" },
      add: { fed_trust: 1 },
      result: "You keep it under the seat. Some nights you read the part about the shop. You like the name she picked. You never say so."
    },
    right: {
      label: "Throw it out.",
      meters: { loyalty: "+m", heat: "+s" },
      result: "You throw it in a dumpster behind the social club. A soldier finds it the next morning and asks who's moving to Arizona."
    }
  },
  {
    id: "ci_the_county_man",
    title: "Two Badges",
    tags: ["law", "favors"],
    when: { origin: "ci", flags: { has: ["fed_contact"] }, turn: { min: 16 }, cast: { prokop: { status: "active" } } },
    weight: { base: 10, mods: [{ when: { turn: { min: 40 } }, mul: 1.5 }] },
    maxPerRun: 1,
    speaker: "prokop",
    background: "bg.precinct",
    text: "{prokop} of the Port Calder police has noticed you, and would like you to inform for him too. He doesn't know about {okoro}. [[Two handlers means twice the questions, and twice the protection.|Two handlers is twice the questions, and twice the cover.|Two handlers means twice the questions.]]",
    left: {
      label: "Work for both.",
      meters: { cash: "+s", heat: "+m" },
      add: { wire_risk: 1 },
      result: "You give each of them half of what you give the other. It works for a while. You start keeping notes, which is the first mistake."
    },
    right: {
      label: "Tell Okoro about him.",
      meters: { loyalty: "-m", heat: "-s" },
      add: { fed_trust: 1 },
      result: "You tell {okoro}. She makes one phone call. {prokop} never speaks to you again, and looks at you in the street like you stole his car."
    }
  },
  {
    id: "ci_the_pay_phone",
    title: "The Pay Phone",
    tags: ["law", "crew"],
    when: { origin: "ci", flags: { has: ["fed_contact"] } },
    weight: { base: 10, mods: [{ when: { turn: { min: 40 } }, mul: 1.5 }] },
    cooldown: 18,
    speaker: "narrator",
    slots: { soldier: { person: "wiseguy" } },
    background: "bg.street",
    text: "The pay phone outside the social club is where you call {okoro}. Tonight {soldier} waits close behind, counting the clicks. Hanging up costs loyalty. Faking a call to your mother [[costs face|costs you face|costs some face]].",
    left: {
      label: "Hang up and walk.",
      meters: { loyalty: "-m", heat: "+s" },
      add: { wire_risk: 1 },
      result: "You hang up before anyone answers and walk away. {soldier.first} picks up the receiver and listens to it, for a long time, for nothing."
    },
    right: {
      label: "Fake it. Call your mother.",
      meters: { cash: "-s", respect: "-s" },
      result: "You call your mother instead and talk for twenty minutes about her hip. {soldier.first} gives up and leaves. Your mother is delighted."
    }
  },

  // ---- Low standing: a way back before the family calls you in (14.16) ----
  {
    id: "ci_the_doubt",
    title: "Somebody Should",
    tags: ["crew", "collections"],
    when: { origin: "ci", rank: { min: "soldier" }, meters: { loyalty: { max: 30 } } },
    weight: 40,
    cooldown: 10,
    speaker: "narrator",
    slots: { soldier: { person: "wiseguy" }, bar: { pool: "bar" }, sum: { pool: "sum" } },
    background: "bg.bar",
    text: "{soldier} says the crew notices how often you [[step out to the pay phone|go for cigarettes|take a walk]] after sit-downs. A [[bookie|fence|shylock]] owes {sum} nobody will collect. Collecting means heat. Leaving it feeds the talk.",
    left: {
      label: "Collect the debt yourself.",
      meters: { loyalty: "+m", heat: "+m" },
      result: "You collect it in an afternoon, in front of [[witnesses|the regulars|his wife]]. {soldier.first} tells the crew. Nobody mentions the pay phone [[again|for a while|that week]]."
    },
    right: {
      label: "Leave the debt to the crew.",
      meters: { loyalty: "-s", heat: "-s" },
      result: "{soldier.first} collects it himself and tells the story [[twice|all week|to anyone]]. You aren't in the story."
    }
  },
  {
    id: "ci_the_impression",
    title: "The Impression",
    tags: ["crew", "disputes"],
    when: { origin: "ci", rank: { min: "soldier" }, meters: { respect: { max: 30 } } },
    weight: 40,
    cooldown: 10,
    speaker: "narrator",
    slots: { soldier: { person: "wiseguy" }, bar: { pool: "bar" }, mark: { person: "townsman" } },
    background: "bg.bar",
    text: "At {bar}, {mark}, a [[dockworker|cab driver|bartender's cousin]], does you [[asking permission|counting change|apologizing to a waiter]], and {soldier} watches. Laughing along costs you face. Hitting him in front of everyone draws heat.",
    left: {
      label: "Laugh along with the room.",
      meters: { respect: "-s", loyalty: "+s" },
      result: "You laugh louder than anyone. {soldier.first} says it was a good sport. [[He doesn't say it kindly.|He means something else.|He tells the crew what he means.]]"
    },
    right: {
      label: "Hit him in front of the room.",
      meters: { respect: "+m", heat: "+s", cash: "-s" },
      result: "You put {mark.first} on the floor and pay for the stool. Nobody does you [[again|after that|that year]]. {soldier.first} buys the next round."
    }
  }
]);
