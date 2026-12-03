// The Deacon's arc, "The Chair" (DESIGN.md 11.3). The first audience, an order you
// will not like, his health, and the succession. Wait for his blessing, or move. A
// move can be discovered (Forgiven), and a boss who moved is watched by his own
// underboss (Your Own Medicine). Either way the arc can set chair_empty before the
// seat fallback in promotions.js would. Memories are in cast.js. Flags:
// arc_deacon_audience, arc_deacon_order, arc_deacon_health, arc_deacon_blessing,
// arc_deacon_moving, arc_deacon_moved.
Game.pack("mafia").cards([

  {
    id: "deacon_first_audience",
    title: "The Audience",
    arc: "deacon",
    tags: ["rituals", "orders"],
    when: { rank: { min: "soldier" }, cast: { deacon: { status: "active" } }, flags: { lacks: ["arc_deacon_audience"] } },
    weight: 45,
    maxPerRun: 1,
    speaker: "deacon",
    slots: { day: { pool: "day" } },
    background: "bg.linen",
    text: "One {day} after Mass, your first [[audience|sit-down|real meeting]] with {deacon} as one of his own, in the [[back office|boiler room|loading dock]] of the linen plant. He holds out his hand, palm down. Kissing the ring costs you [[some pride|a little pride|your pride]]. Shaking it costs you his warmth.",
    left: {
      label: "Kiss his ring.",
      meters: { loyalty: "+s", respect: "-s" },
      set: ["arc_deacon_audience"],
      cast: { deacon: { bond: 1 } },
      result: "You kiss his ring. It tastes like starch. {deacon|cap} says you were raised right and asks after your mother by her first name."
    },
    right: {
      label: "Shake his hand.",
      meters: { respect: "+s", loyalty: "-s" },
      set: ["arc_deacon_audience"],
      result: "You shake it. His grip is soft and doesn't let go for a while. “Modern,” he says, and smiles, and writes nothing down that you can see."
    }
  },
  {
    id: "deacon_the_order",
    title: "Something You Built",
    arc: "deacon",
    tags: ["orders", "money"],
    when: { flags: { has: ["arc_deacon_audience"], lacks: ["arc_deacon_order"] }, since: { arc_deacon_audience: { min: 3 } },
            rank: { min: "soldier" }, cast: { deacon: { status: "active" } } },
    weight: 60,
    maxPerRun: 1,
    speaker: "deacon",
    background: "bg.church",
    text: "[[After Mass|At the linen plant|Over espresso]], {deacon} tells you to close the Thursday card game on Ferry Street. You built that game from [[one table|nothing|scratch]]. A cousin of the Table's [[wants the night|wants Thursdays|wants that night]]. Closing it costs you [[the money|the income|the take]]. Moving it costs the Deacon's patience.",
    left: {
      label: "Close the game.",
      meters: { cash: "-m", loyalty: "+m" },
      set: ["arc_deacon_order"],
      cast: { deacon: { bond: 1, remember: "obeyed" } },
      result: "You fold the last table yourself. The cousin's game opens the next Thursday, and it's worse. {deacon|cap} lights a candle for your trouble."
    },
    right: {
      label: "Keep it. Move it to Wednesday.",
      meters: { cash: "+s", loyalty: "-m" },
      set: ["arc_deacon_order"],
      cast: { deacon: { bond: -1, remember: "defied" } },
      result: "You move the game to Wednesday and three blocks over. It's technically obedience. {deacon|cap} hears about it, and lets you know he heard."
    }
  },
  {
    id: "deacon_his_health",
    title: "Saint Brendan's Ward",
    arc: "deacon",
    tags: ["rituals", "crew"],
    when: { flags: { has: ["arc_deacon_order"], lacks: ["arc_deacon_health"] }, since: { arc_deacon_order: { min: 3 } },
            rank: { min: "capo" }, cast: { deacon: { status: "active" } } },
    weight: 60,
    maxPerRun: 1,
    speaker: "narrator",
    background: "bg.church",
    text: "{deacon|cap} has a fall [[in the linen plant|on the church steps|in his kitchen]] and spends [[two weeks|ten days|three weeks]] at Saint Brendan's with a tube in his arm. The family sends [[flowers|flowers|fruit baskets]]. The family also starts counting, very quietly, who would sit where.",
    left: {
      label: "Start lining up support.",
      meters: { respect: "+m", loyalty: "-m" },
      set: ["arc_deacon_health"],
      cast: { deacon: { bond: -1, remember: "counted_early" } },
      result: "You count. Four captains with you, two against, one who wants to be asked. Somebody tells the nurse, and the nurse tells {deacon}."
    },
    right: {
      label: "Sit with him at night.",
      meters: { loyalty: "+m", cash: "-s" },
      set: ["arc_deacon_health"],
      cast: { deacon: { bond: 1, remember: "sat_with_him" } },
      result: "You sit with him every night. He talks about [[his first communion|his mother's kitchen|the old neighborhood]] and calls you by his brother's name. In the morning he remembers all of it."
    }
  },

  // ---- Succession: wait for his blessing, or move ----
  {
    id: "deacon_succession",
    title: "Succession",
    arc: "deacon",
    tags: ["orders", "rivals"],
    when: { flags: { has: ["arc_deacon_health"], lacks: ["arc_deacon_blessing", "arc_deacon_moving", "chair_empty"] },
            since: { arc_deacon_health: { min: 2 } }, rank: "underboss", cast: { deacon: { status: "active" } } },
    weight: 80,
    maxPerRun: 1,
    speaker: "deacon",
    background: "bg.linen",
    text: [
      { when: { cast: { deacon: { remembers: "sat_with_him" } } },
        say: "{deacon|cap} is back at the plant, slower now. He says he'll name his successor at Easter. Moving now could win the chair or lose his blessing. Waiting keeps his blessing and gives him the credit." },
      "{deacon|cap} is back at the plant, slower now. He says he will name his successor when God tells him to. God, so far, has not mentioned a date. Some of the captains are tired of waiting."
    ],
    left: {
      label: "Make your move.",
      meters: { respect: "+m", loyalty: "-m", heat: "+s" },
      set: ["arc_deacon_moving"],
      cast: { deacon: { bond: -2 } },
      schedule: [
        { card: "deacon_forgiven", in: [2, 4], note: "Somebody you counted on can count too." },
        { card: "deacon_the_vote", in: [5, 8], note: "The captains are deciding." }
      ],
      result: "You talk to the captains one at a time, in cars. Four of them say yes. One says he'll think about it, and drives straight home."
    },
    right: {
      label: "Wait for his blessing.",
      meters: { respect: "-m", loyalty: "+m" },
      set: ["arc_deacon_blessing"],
      schedule: [{ card: "deacon_the_blessing", in: [3, 6], note: "The Deacon is deciding." }],
      result: "You wait. You run the family day to day and let him take the credit at the Sunday table, which he does, every Sunday."
    }
  },
  {
    id: "deacon_the_blessing",
    kind: "scheduled",
    title: "Easter",
    tags: ["rituals", "orders"],
    when: { flags: { lacks: ["chair_empty"] }, cast: { deacon: { status: "active" } } },
    speaker: "deacon",
    background: "bg.church",
    warning: "{renzo} says the Deacon has asked to stand on the church steps after Easter Mass.",
    text: "After Easter Mass, {deacon} puts his hand on your shoulder and says he's moving to Florida. He doesn't say who gets the chair. Kissing his cheek gives the photographers a picture. Asking for the chair risks his goodwill.",
    left: {
      label: "Kiss his cheek.",
      meters: { loyalty: "+s", cash: "-s" },
      set: ["chair_empty"],
      cast: { deacon: { status: "away", bond: 1 } },
      result: "You kiss his cheek on the steps, and the photographers across the street get it from three angles. He gives you his fountain pen."
    },
    right: {
      label: "Ask him to say your name.",
      meters: { respect: "+s", loyalty: "-s" },
      set: ["chair_empty"],
      cast: { deacon: { status: "away" } },
      result: "He laughs and says you never could wait. Then he says your name to the Table, once, which is all it takes."
    }
  },
  {
    id: "deacon_the_vote",
    kind: "scheduled",
    title: "The Vote",
    tags: ["rivals", "orders"],
    when: { flags: { has: ["arc_deacon_moving"], lacks: ["chair_empty"] }, cast: { deacon: { status: "active" } } },
    speaker: "narrator",
    background: "bg.booth",
    warning: "{renzo} says four captains have booked a restaurant for a night it's closed.",
    text: "Four captains meet {deacon} in a closed restaurant and tell him, with great respect, that it's time for Florida. He asks for his coat. Helping him with it looks soft to the captains. Letting him fetch it shames him in front of them all.",
    left: {
      label: "Help him with his coat.",
      meters: { loyalty: "+s", respect: "-s" },
      set: ["chair_empty", "arc_deacon_moved"],
      clear: ["arc_deacon_moving"],
      cast: { deacon: { status: "away", remember: "took_his_chair" } },
      result: "You hold his coat for him. He thanks you, buttons it to the neck, and leaves for Florida without another word to anyone."
    },
    right: {
      label: "Let him find it himself.",
      meters: { respect: "+m", loyalty: "-m" },
      set: ["chair_empty", "arc_deacon_moved"],
      clear: ["arc_deacon_moving"],
      cast: { deacon: { status: "away", remember: "took_his_chair" } },
      result: "He finds his own coat. Everybody in the room watches him do it, which was the point, and which everybody will remember about you."
    }
  },
  {
    id: "deacon_forgiven",
    kind: "scheduled",
    title: "Mass",
    tags: ["orders", "rituals"],
    when: { flags: { has: ["arc_deacon_moving"], lacks: ["chair_empty"] }, cast: { deacon: { status: "active" } } },
    speaker: "deacon",
    background: "bg.church",
    warning: "{renzo} says one of your captains has been to the Deacon's house, after dark.",
    text: "{deacon|cap} calls at six in the morning. He'd like you to drive him to Mass, just the two of you. One of your four captains has stopped answering his phone. Going alone with him could be forgiveness or a trap. Striking first ends it, loudly.",
    left: {
      label: "Drive him to Mass.",
      meters: { loyalty: "+s", respect: "-s" },
      end: "forgiven",
      result: "You drive him to Mass. He holds your hand during the sign of peace and says he forgives you, and he means every word."
    },
    right: {
      label: "Strike first, tonight.",
      meters: { heat: "+l", loyalty: "-l", respect: "+m" },
      set: ["chair_empty", "arc_deacon_moved"],
      clear: ["arc_deacon_moving"],
      cast: { deacon: { status: "dead", remember: "took_his_chair" } },
      add: { style_violent: 1 },
      result: "You don't drive him to Mass. {deacon|cap} is buried from Saint Brendan's that Saturday, and you carry the front left corner."
    }
  },

  // ---- After the chair: the example you set ----
  {
    id: "deacon_your_own_medicine",
    title: "Your Underboss",
    tags: ["crew", "rivals"],
    when: { rank: "boss", flags: { has: ["arc_deacon_moved"] }, since: { arc_deacon_moved: { min: 6 } } },
    weight: 40,
    maxPerRun: 1,
    speaker: "kid",
    slots: { kid: { person: "wiseguy" } },
    background: "bg.booth",
    text: "{kid}, your underboss, has started meeting captains one at a time, in cars. You drove that route yourself, the year you took the chair. Trusting him could cost you the chair. Moving first costs blood.",
    left: {
      label: "Trust your underboss.",
      meters: { loyalty: "+s", respect: "-s" },
      end: "your_own_medicine",
      result: "You trust him. It's the one thing nobody ever did for you, and you'd like to know how it feels."
    },
    right: {
      label: "Strike first.",
      meters: { heat: "+l", loyalty: "-l" },
      add: { style_violent: 1 },
      result: "You move first. {kid.first} goes to Florida, in the way that people from Port Calder go to Florida. Your new underboss is very careful."
    }
  },
  {
    id: "deacon_the_postcard",
    title: "A Postcard",
    tags: ["favors", "home"],
    when: { flags: { has: ["chair_empty"] }, rank: { min: "underboss" }, cast: { deacon: { status: "away", bond: { min: 1 } } } },
    weight: 14,
    cooldown: 16,
    speaker: "narrator",
    background: "bg.home",
    text: "A postcard from Florida. On the back, in fountain pen, {deacon} has written the name of a captain, and nothing else. Watching the captain [[costs money|costs cash|costs you money]] and his goodwill. Tossing it bets the Deacon was wrong, for once.",
    left: {
      label: "Watch the captain.",
      meters: { loyalty: "+s", cash: "-s" },
      result: "You have the captain watched. Three months later he's meeting a man from out past the airport. The Deacon was right again."
    },
    right: {
      label: "Toss the postcard.",
      meters: { respect: "+s", loyalty: "-s" },
      result: "You toss it. Some advice you have to stop taking. The captain turns out to be fine, which doesn't make you feel better."
    }
  }
]);
