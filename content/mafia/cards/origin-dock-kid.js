// The Dock Kid's own cards (DESIGN.md 19.5). The port from the inside, and two
// bosses who both think you are theirs. Three of them form the arc that can end
// in Scab. Company Man is the loyalty ceiling, set in origins.js.
Game.pack("mafia").cards([

  // ---- Arc: the line ----
  {
    id: "dockkid_the_strike_vote",
    title: "Show of Hands",
    arc: "dockkid_line",
    tags: ["rivals", "crew"],
    when: { origin: "dock_kid", turn: { min: 4 }, cast: { dunleavy: { status: "active" } } },
    weight: 26,
    maxPerRun: 1,
    speaker: "dunleavy",
    background: "bg.docks",
    text: "The Local votes on a strike at pier six, by [[show of hands|a show of hands|hands, the old way]], with {dunleavy} counting from the stage. {crumbs} has a [[ship|freighter|banana boat]] due at pier six on [[Friday|Thursday|the weekend]]. Both of them are looking at your hand.",
    left: {
      label: "Vote to strike.",
      meters: { loyalty: "-m", respect: "+s" },
      cast: { dunleavy: { bond: 1 } },
      result: "Your hand goes up with four hundred others. {crumbs}'s ship sits at anchor for nine days, and he sends you the bill for every one."
    },
    right: {
      label: "Keep your hand down.",
      meters: { respect: "-s", loyalty: "+s" },
      set: ["arc_dockkid_hand_down"],
      cast: { dunleavy: { bond: -1 } },
      result: "Your hand stays down. The strike passes anyway. {dunleavy} counts the hands that stayed down twice, and the second time she does it slowly."
    }
  },
  {
    id: "dockkid_who_is_talking",
    title: "Somebody on the Pier",
    arc: "dockkid_line",
    tags: ["rivals", "favors"],
    when: { origin: "dock_kid", flags: { has: ["arc_dockkid_hand_down"] }, since: { arc_dockkid_hand_down: { min: 3 } },
            cast: { dunleavy: { status: "active" } } },
    weight: 55,
    maxPerRun: 1,
    speaker: "dunleavy",
    background: "bg.docks",
    text: "{dunleavy} pours you tea and asks who on the pier is talking to the family. She asks it kindly, the way she asked when you were nine who broke the hall window. You broke the window. You're the one talking.",
    left: {
      label: "Tell her it's you.",
      meters: { loyalty: "-m", respect: "+s" },
      cast: { dunleavy: { bond: 1 } },
      result: "You tell her. She puts down the pot. “I know,” she says. “I wanted to see if you'd say it.” She pours you more tea."
    },
    right: {
      label: "Name somebody else.",
      meters: { loyalty: "+s", heat: "+s" },
      set: ["arc_dockkid_lied"],
      cast: { dunleavy: { bond: -1 } },
      result: "You name a checker from pier two who drinks. {dunleavy} thanks you. He loses his card on Monday. You help him carry out his locker."
    }
  },
  {
    id: "dockkid_the_line",
    title: "The Picket Line",
    arc: "dockkid_line",
    tags: ["rivals", "orders"],
    when: { origin: "dock_kid", flags: { has: ["arc_dockkid_lied"] }, since: { arc_dockkid_lied: { min: 3 } },
            cast: { dunleavy: { status: "active" } } },
    weight: 65,
    maxPerRun: 1,
    speaker: "crumbs",
    background: "bg.docks",
    text: "The Local is on strike, and {crumbs}'s ship has to come off tonight. He needs somebody who can run a crane. There's one gate, and {dunleavy} is standing at it, in the rain, with your father's old picket sign.",
    left: {
      label: "Cross the line.",
      meters: { loyalty: "+s", heat: "+m" },
      end: "scab",
      result: "You walk through the gate. {dunleavy} doesn't say a word. Nobody on the line says a word. That's how you know."
    },
    right: {
      label: "Stand on the line.",
      meters: { loyalty: "-s", respect: "-s" },
      cast: { crumbs: { bond: -1 } },
      result: "You take a sign and stand next to her. {crumbs} finds a crane operator from Jersey at triple scale, and sends you the difference."
    }
  },

  // ---- The port from the inside ----
  {
    id: "dockkid_two_bosses",
    title: "Saturday Night",
    tags: ["crew", "favors"],
    when: { origin: "dock_kid", cast: { dunleavy: { status: "active" } } },
    weight: { base: 16, mods: [{ when: { turn: { min: 40 } }, mul: 2 }] },
    cooldown: 12,
    speaker: "narrator",
    background: "bg.street",
    text: "{crumbs} wants you on [[pier nine|pier four|the coal pier]] Saturday night for [[a delivery|a boat|a pickup]]. {dunleavy} wants you at the union hall Saturday night for the Local's [[dance|dinner dance|anniversary dance]], where she's giving out your father's plaque.",
    left: {
      label: "Go to the dance.",
      meters: { respect: "+s", loyalty: "-m" },
      cast: { dunleavy: { bond: 1 } },
      result: "You accept the plaque and dance with {dunleavy}, badly. {crumbs}'s delivery goes fine without you, which he makes sure you notice."
    },
    right: {
      label: "Do the pier job.",
      meters: { loyalty: "+s", respect: "-s" },
      cast: { dunleavy: { bond: -1 } },
      result: "You work the delivery. Somebody else accepts your father's plaque. {dunleavy} mails it to you, with a stamp, which is worse."
    }
  },
  {
    id: "dockkid_the_hiring_hall",
    title: "The Shape-Up",
    tags: ["crew", "money"],
    when: { origin: "dock_kid" },
    weight: 16,
    cooldown: 12,
    speaker: "crumbs",
    background: "bg.docks",
    text: "You help pick the gangs at the hiring hall now[[|, mornings|, at six]]. {crumbs} has [[three nephews|two nephews and a godson|a son-in-law and two cousins]] who would like to be longshoremen, at least on paper, at least on payday. None of them has ever lifted anything heavier than a [[sandwich|racing form|beer]].",
    left: {
      label: "Put them on the list.",
      meters: { loyalty: "+m", respect: "-s", heat: "+s" },
      cast: { crumbs: { bond: 1 } },
      result: "The nephews go on the list. They never once show up. Their checks do, every week, and somebody at the Local starts writing down their names."
    },
    right: {
      label: "Union men first.",
      meters: { respect: "+s", loyalty: "-m" },
      result: "You pick the men who have waited longest. The old-timers buy you a drink. {crumbs} asks after his nephews' careers for a month."
    }
  },
  {
    id: "dockkid_the_inspector",
    title: "Customs",
    tags: ["law", "money"],
    when: { origin: "dock_kid" },
    weight: { base: 16, mods: [{ when: { turn: { min: 40 } }, mul: 2 }, { when: { turn: { min: 70 } }, mul: 2 }] },
    cooldown: 10,
    speaker: "inspector",
    slots: { inspector: { person: "civilian" } },
    background: "bg.docks",
    text: "{inspector}, the new customs inspector on pier nine, sat behind you in homeroom at Saint Brendan's. Now {inspector.he} has a seal-cutter, and is walking toward the one container you'd rather nobody opened.",
    left: {
      label: "Buy a round. Distract {inspector.him}.",
      meters: { cash: "-m", heat: "-s" },
      result: "You buy {inspector.him} a beer, and then several. {inspector.first} talks about homeroom for an hour. The container ships while {inspector.he} is in the restroom."
    },
    right: {
      label: "Let him open it.",
      meters: { heat: "+m", respect: "+s" },
      result: "{inspector.he|cap} opens it. It's televisions, as far as {inspector.he} looks. {inspector.he|cap} writes something down and stops there, this time."
    }
  },
  {
    id: "dockkid_overboard",
    title: "Overboard",
    tags: ["scores", "crew"],
    when: { origin: "dock_kid" },
    weight: 14,
    cooldown: 14,
    speaker: "crumbs",
    slots: { swag: { pool: "swag" } },
    background: "bg.night",
    text: "{crumbs} would like {swag} to fall off a ship tonight, into the harbor, where some divers he knows will find it at four in the morning. You run the crane. Cranes, he says, have accidents.",
    left: {
      label: "Refuse. Not off your crane.",
      meters: { loyalty: "-m", respect: "+s" },
      result: "You say not off your crane. {crumbs} finds another crane. The container goes over anyway, and the operator gets your cut."
    },
    right: {
      label: "Drop it in the harbor.",
      meters: { cash: "+m", heat: "+s" },
      cast: { crumbs: { bond: 1 } },
      result: "The container goes over at two. The divers find it at four. The harbor patrol finds the divers at five, but by then it's just three men swimming."
    }
  },
  {
    id: "dockkid_the_wake",
    title: "A Wake at the Hall",
    tags: ["rituals", "rivals"],
    when: { origin: "dock_kid", cast: { dunleavy: { status: "active" } } },
    weight: 14,
    cooldown: 16,
    speaker: "narrator",
    slots: { dead: { person: "townsman" } },
    background: "bg.docks",
    text: "{dead} worked pier four for forty years, and his wake is at the union hall. The Local sits on the left. The family sends a wreath the size of a car and sits on the right. There's one chair left in the middle.",
    left: {
      label: "Sit with the Local.",
      meters: { respect: "+s", loyalty: "-s" },
      cast: { dunleavy: { bond: 1 } },
      result: "You sit with the men you grew up with. {dunleavy} squeezes your arm. The right side of the room watches you do it."
    },
    right: {
      label: "Sit with the family.",
      meters: { loyalty: "+s", respect: "-s" },
      cast: { dunleavy: { bond: -1 } },
      result: "You sit on the right. Men you've known since you were six look at you over the coffin. Nobody on the left asks you for a light."
    }
  },
  {
    id: "dockkid_the_rival_local",
    title: "Pier Nine",
    tags: ["rivals", "favors"],
    when: { origin: "dock_kid", cast: { dunleavy: { status: "active", bond: { min: 1 } } }, turn: { min: 6 } },
    weight: 16,
    maxPerRun: 1,
    speaker: "dunleavy",
    background: "bg.docks",
    text: "A rival local from across the river is trying to organize [[pier nine|pier four|the coal pier]]. {dunleavy} asks [[if|whether]] your new friends might be willing to discourage them. She asks it like she is asking you to pick up [[milk|bread|her dry cleaning]].",
    left: {
      label: "Keep the family out of it.",
      meters: { respect: "-s", cash: "-s" },
      cast: { dunleavy: { bond: -1 } },
      result: "You keep the family out of the Local's business. {dunleavy} says that's very wise, and very unlike your father."
    },
    right: {
      label: "Ask {crumbs} for men.",
      meters: { loyalty: "-s", heat: "+s" },
      cast: { dunleavy: { bond: 1 }, crumbs: { bond: -1 } },
      result: "{crumbs} lends you four men and a speech about who owes whom now. The rival local goes back across the river, with fewer teeth."
    }
  },
  {
    id: "dockkid_fathers_debt",
    title: "Your Father's Tab",
    tags: ["money", "home"],
    when: { origin: "dock_kid" },
    weight: 12,
    maxPerRun: 1,
    speaker: "oldman",
    slots: { oldman: { person: "townie" } },
    background: "bg.bar",
    text: "{oldman} stops you outside the Anchor Room. Your father ran numbers off pier four, {oldman.he} says, and paid out on everything but one bet in 1971. {oldman.he|cap} kept the slip, for this.",
    left: {
      label: "Pay the slip.",
      meters: { cash: "-m", respect: "+s" },
      result: "You pay it, with interest, in front of the Anchor Room. {oldman.first} cries. Everybody on the waterfront hears that the kid pays a father's debts."
    },
    right: {
      label: "Refuse. Your father's dead.",
      meters: { cash: "+s", respect: "-m" },
      result: "You tell {oldman.him} your father is dead. {oldman.he|cap} says so is the bet, then, and tears up the slip slowly, and tells everybody on the pier."
    }
  },
  {
    id: "dockkid_the_manifest",
    title: "Your Name Here",
    tags: ["money", "law"],
    when: { origin: "dock_kid", turn: { min: 8 } },
    weight: { base: 14, mods: [{ when: { turn: { min: 40 } }, mul: 2 }] },
    cooldown: 14,
    speaker: "crumbs",
    background: "bg.office",
    text: "{crumbs} has started a [[freight company|trucking company|shipping agency]]. It needs a president, and the president needs a clean name and a union card. He has the papers [[ready|ready, in triplicate|in his coat]]. He has already spelled your name right, which is how you know he planned it.",
    left: {
      label: "Sign as president.",
      meters: { cash: "+m", heat: "+m", loyalty: "+s" },
      result: "You sign. Every container the family moves now goes through a company with your name on the door. The office has a very nice chair."
    },
    right: {
      label: "Use your cousin's name.",
      meters: { loyalty: "-m", cash: "-s" },
      result: "You give him your cousin's name instead. {crumbs} says it's a smaller name. He uses it anyway, and remembers that you had a reason."
    }
  },
  {
    id: "dockkid_the_cousin",
    title: "Your Cousin",
    tags: ["home", "crew"],
    when: { origin: "dock_kid", turn: { min: 5 } },
    weight: 12,
    maxPerRun: 1,
    speaker: "cousin",
    slots: { cousin: { person: "kid" } },
    background: "bg.home",
    text: "{cousin}, your cousin, is nineteen and has seen your car. He wants what you have. Either a union card, which takes {dunleavy}'s signature, or an introduction to {crumbs}, which takes yours.",
    left: {
      label: "Get him a union card.",
      meters: { cash: "-s", respect: "-s" },
      cast: { dunleavy: { bond: 1 } },
      result: "{dunleavy} signs his card without asking a single question, which is a question. {cousin.first} works pier four and complains about it forever."
    },
    right: {
      label: "Introduce him to {crumbs}.",
      meters: { loyalty: "+s", heat: "+s" },
      cast: { dunleavy: { bond: -1 } },
      result: "You bring {cousin.first} to the bakery. {crumbs} likes him right away. Your aunt hasn't spoken to you since."
    }
  },

// ---- More of the deck (Milestone 5: 20 cards per origin) ----
  {
    id: "dockkid_the_hook",
    title: "Your Father's Hook",
    tags: ["home", "rituals"],
    when: { origin: "dock_kid" },
    weight: 12,
    maxPerRun: 1,
    speaker: "narrator",
    background: "bg.docks",
    text: "Your father's cargo hook still hangs in your kitchen, the handle worn [[smooth|smooth|pale]] where his hand went. {crumbs} saw it [[at a card game|when he came for coffee|at your Christmas party]] and wants it for [[the club wall|the wall behind the bar|his office]]. He says it would [[mean something|mean something to the men|be an honor]].",
    left: {
      label: "Give it to the club.",
      meters: { loyalty: "+m", respect: "-s" },
      result: "You hang it up yourself. The crew toasts your father, whom none of them knew. The Local hears where the hook is now."
    },
    right: {
      label: "Keep it home.",
      meters: { loyalty: "-m", respect: "+s" },
      result: "You tell him it isn't a decoration. {crumbs} shrugs. At the union hall, an old longshoreman shakes your hand and doesn't say why."
    }
  },
  {
    id: "dockkid_the_accident",
    title: "Hold Three",
    tags: ["crew", "law"],
    when: { origin: "dock_kid", turn: { min: 4 } },
    weight: 12,
    maxPerRun: 1,
    speaker: "narrator",
    slots: { gang: { person: "townsman" } },
    background: "bg.docks",
    text: "A pallet came down in hold three and broke {gang}'s legs. It came down because the crane was rushed, because the crate on it was the family's, and they wanted it off before customs woke up.",
    left: {
      label: "Tell the inspectors.",
      meters: { loyalty: "-m", heat: "+s" },
      result: "You tell the safety inspector what happened. The crane operator is fired. {crumbs} asks you, very calmly, which side of the pier you work for."
    },
    right: {
      label: "Call it an accident.",
      meters: { respect: "-m", cash: "-s" },
      result: "You sign the report that says accident and send {gang.first}'s wife an envelope. She sends the envelope back, unopened, and the pier remembers."
    }
  },
  {
    id: "dockkid_the_container",
    title: "Container Forty",
    tags: ["scores", "money"],
    when: { origin: "dock_kid", turn: { min: 6 } },
    weight: 12,
    cooldown: 18,
    speaker: "narrator",
    slots: { swag: { pool: "swag" } },
    background: "bg.docks",
    text: "Container forty came in with {swag} and a seal that's already broken. Nobody on the manifest wants to claim it. It will sit on pier six until someone does, or until someone moves it at night.",
    left: {
      label: "Move it at night.",
      meters: { cash: "+m", heat: "+m" },
      result: "You move it at three in the morning with two forklifts and a borrowed truck. {crumbs} is pleased. The harbor police are curious."
    },
    right: {
      label: "Report it to customs.",
      meters: { loyalty: "-m", cash: "-s" },
      result: "You report it. Customs impounds it. A week later you find out it was {crumbs}'s, and he had been waiting for the pier to go quiet."
    }
  },
  {
    id: "dockkid_the_shape_up",
    title: "The Shape-Up",
    tags: ["favors", "crew"],
    when: { origin: "dock_kid" },
    weight: 12,
    cooldown: 16,
    speaker: "narrator",
    slots: { old: { person: "townsman" } },
    background: "bg.docks",
    text: "Six in the morning at the shape-up. {old}, who worked beside your father, is sixty-three and slow, and the gangs keep passing him over. He's looking at you. You have one slot left.",
    left: {
      label: "Pick him.",
      meters: { cash: "-s", respect: "+s" },
      result: "You pick him. He's slow all day and you cover for him. At lunch he tells you a story about your father you never heard, and it's a good one."
    },
    right: {
      label: "Pick a nephew of Crumbs.",
      meters: { loyalty: "+s", respect: "-m" },
      result: "You pick one of {crumbs}'s nephews, who doesn't show up. {old.first} goes home. The gang remembers who you picked, and why."
    }
  },
  {
    id: "dockkid_the_wildcat",
    title: "Wildcat",
    tags: ["rivals", "orders"],
    when: { origin: "dock_kid", cast: { dunleavy: { status: "active" } }, turn: { min: 10 } },
    weight: 12,
    maxPerRun: 1,
    speaker: "dunleavy",
    background: "bg.docks",
    text: "[[Pier nine|Pier four|The coal pier]] has walked out without {dunleavy}'s say-so, a wildcat strike. She wants it stopped by [[Friday|the weekend|Monday]]. The family wants it to go on, because a stopped pier is a pier nobody is watching.",
    left: {
      label: "Let it run.",
      meters: { loyalty: "+m", heat: "+s" },
      cast: { dunleavy: { bond: -1 } },
      result: "You let it run. The pier is empty and dark for nine days, and the family uses all nine. {dunleavy} knows exactly whose idea it was."
    },
    right: {
      label: "Talk them back to work.",
      meters: { loyalty: "-m", respect: "+s" },
      cast: { dunleavy: { bond: 1 } },
      result: "You talk them back to work in one long night at the union hall. {dunleavy} kisses your forehead. {crumbs} loses a very quiet week."
    }
  },
  {
    id: "dockkid_the_card",
    title: "Dues",
    tags: ["money", "rituals"],
    when: { origin: "dock_kid", rank: { min: "soldier" } },
    weight: 12,
    maxPerRun: 1,
    speaker: "narrator",
    background: "bg.docks",
    text: "You haven't worked a full shift on the piers in [[a year|over a year|two years]]. Your union dues are still paid, every month, by someone at the Local. Your card is the last thing tying you to the waterfront. [[People ask why you keep it.|{crumbs} asks why you keep it.|Your crew asks why you keep it.]]",
    left: {
      label: "Let it lapse.",
      meters: { loyalty: "+m", respect: "-s" },
      result: "You let it lapse. The card goes in a drawer. The family is pleased. You feel lighter, and then, on certain mornings, much heavier."
    },
    right: {
      label: "Keep paying.",
      meters: { cash: "-s", loyalty: "-s" },
      result: "You start paying the dues yourself, in person, at the window. The woman at the window calls you by your father's name, every time."
    }
  },
  {
    id: "dockkid_the_fog",
    title: "Fog",
    tags: ["scores", "law"],
    when: { origin: "dock_kid", turn: { min: 8 } },
    weight: 12,
    cooldown: 20,
    speaker: "narrator",
    background: "bg.docks",
    text: "Fog so thick on the harbor that [[the ships are blowing horns every minute|you can't see the end of the pier|the gulls are walking]]. {crumbs} calls: a [[boat|trawler|launch]] is coming in without lights, and somebody has to meet it at the end of pier six, alone, [[now|now|right now]].",
    left: {
      label: "Refuse. Too much fog.",
      meters: { loyalty: "-m", heat: "-s" },
      result: "You tell him nobody meets anything in this fog. He sends someone else. The someone else walks off the end of the pier, and is fine, and is wet."
    },
    right: {
      label: "Meet the boat.",
      meters: { loyalty: "+m", heat: "+s" },
      result: "You stand at the end of the pier in the fog for an hour. A rowboat comes out of nowhere. Two men hand up four bags and row away without a word."
    }
  }
]);
