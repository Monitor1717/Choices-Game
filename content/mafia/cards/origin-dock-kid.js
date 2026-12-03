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
    text: "The Local votes on a strike at pier six by [[show of hands|hands, the old way]], {dunleavy} counting. {crumbs} has a [[ship|freighter|banana boat]] due there [[Friday|Thursday]]. Both watch your hand. Voting to strike costs his loyalty. Keeping it down [[costs face|costs you face|costs some face]].",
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
    text: "{dunleavy} pours you tea and asks, kindly, who on the pier talks to the family, the way she asked at nine who broke the hall window. It's you, both times. The truth costs the family's trust. Naming someone [[draws heat|brings heat|draws attention]].",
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
    text: "The Local is on strike, and {crumbs}' ship must come off tonight. He needs a crane man. {dunleavy} stands at the one gate, in the rain, with your father's old picket sign. Crossing [[draws heat|brings heat|draws attention]]. Standing with her costs loyalty and face.",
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
    text: "{crumbs} wants you on [[pier nine|pier four|the coal pier]] Saturday night for [[a delivery|a boat|a pickup]]. {dunleavy} is giving out your father's plaque at the Local's [[dance|dinner dance]] the same night. The dance costs loyalty. The pier job [[costs face|costs you face|costs some face]].",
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
    text: "You help pick the gangs at the hiring hall now[[|, mornings|, at six]]. {crumbs} has [[three nephews|two nephews and a godson|a son-in-law and two cousins]] who want to be longshoremen on payday only. Listing them [[costs face|costs you face|costs some face]] and [[draws heat|brings heat|draws the heat]]. Union men first [[costs loyalty|costs you loyalty|costs some loyalty]].",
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
    text: "{inspector}, the new customs inspector on pier nine, sat behind you in homeroom, and is walking toward the one container you'd rather stayed shut. A round of drinks [[costs money|costs cash|costs you money]]. Letting it open [[draws heat|brings heat|draws attention]].",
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
    text: "{crumbs} wants {swag} to fall off a ship tonight, into the harbor, where his divers will find it at four. You run the crane. Dropping it [[draws heat|brings heat|draws the heat]]. Refusing [[costs loyalty|costs you loyalty|costs some loyalty]].",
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
    text: "{dead} worked pier four forty years. At the wake the Local sits left, the family right behind a huge wreath, and one chair is left in the middle. The Local's side costs loyalty. The family's side [[costs face|costs you face|costs some face]].",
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
    text: "A rival local is organizing [[pier nine|pier four|the coal pier]]. {dunleavy} asks [[if|whether]] your new friends might discourage them, like asking for [[milk|bread|her dry cleaning]]. Asking {crumbs} [[draws heat|brings heat|draws the heat]]. Staying out [[costs face|costs you face|costs some face]] and money.",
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
    text: "{oldman} stops you outside the Anchor Room. Your father ran numbers off pier four and paid on every bet but one, in 1971. {oldman.he|cap} kept the slip. Paying it [[costs money|costs cash|costs you money]]. Refusing [[costs face|costs you face|costs some face]].",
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
    text: "{crumbs} started a [[freight company|trucking company|shipping agency]] and needs a president with a clean name and a union card. He has the papers, your name spelled right. Signing pays and [[draws heat|brings heat|draws attention]]. Your cousin's name instead costs loyalty.",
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
    text: "{cousin}, nineteen, has seen your car and wants what you have: a union card, which takes {dunleavy}'s signature, or {crumbs}, which takes yours. The card [[costs face|costs you face|costs some face]]. {crumbs} [[draws heat|brings heat|draws attention]] on him.",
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
    text: "Your father's cargo hook hangs in your kitchen, the handle worn [[smooth|smooth|pale]]. {crumbs} saw it [[at a card game|when he came for coffee|at your Christmas party]] and wants it for [[the club wall|the wall behind the bar|his office]]. Giving it [[costs face|costs you face|costs some face]]. Keeping it [[costs loyalty|costs you loyalty|costs some loyalty]].",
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
    text: "A pallet came down in hold three and broke {gang}'s legs, because the crane was rushed for a family crate before customs woke. Telling the inspectors costs loyalty. Calling it an accident [[costs face|costs you face|costs some face]].",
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
    text: "Container forty came in with {swag} and a broken seal, and nobody on the manifest claims it. Moving it at night pays and [[draws heat|brings heat|draws attention]]. Reporting it costs loyalty.",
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
    text: "Six a.m. at the shape-up. {old}, who worked beside your father, is sixty-three and slow, and keeps getting passed over. You have one slot. Picking him [[costs money|costs cash|costs you money]]. Picking {crumbs}' nephew [[costs face|costs you face|costs some face]].",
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
    text: "[[Pier nine|Pier four|The coal pier]] walked out without {dunleavy}'s say-so. She wants it stopped by [[Friday|Monday]]. The family wants it to go on, because nobody watches a stopped pier. Letting it run [[draws heat|brings heat|draws attention]]. Stopping it costs loyalty.",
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
    text: "You haven't worked a full pier shift in [[a year|two years]], but someone at the Local still pays your dues. [[{crumbs} asks why you keep it.|Your crew asks why you keep it.]] Letting it lapse [[costs face|costs you face|costs some face]] on the waterfront. Keeping it costs loyalty.",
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
    text: "Fog so thick [[the ships blow horns every minute|you can't see the end of the pier|the gulls are walking]]. {crumbs} calls: a [[boat|trawler|launch]] is coming in dark, and somebody must meet it alone at pier six. Meeting it [[draws heat|brings heat|draws attention]]. Refusing costs loyalty.",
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
