// Promotions (DESIGN.md 8.3, 8.4, and 14.7). One card per rank, named by that rank's
// offer in pack.js. The accepting side has promote: true. Only the first refusal's
// cost is written here; the engine raises it for each refusal after that.
// Also here: the two seat fallbacks, the brother from The Books Open, and the
// passed-over cards that join the deck after two refusals.
Game.pack("mafia").cards([

  // ---- The four offers ----
  {
    id: "promo_the_books_open",
    kind: "promotion",
    title: "The Books Open",
    tags: ["rituals", "orders"],
    speaker: "crumbs",
    slots: { mark: { person: "wiseguy" } },
    background: "bg.bakery",
    text: [
      { when: { cast: { renzo: { status: "active", remembers: "took_his_button" } } },
        say: "The books are open, and the name {crumbs} put forward is yours. First, a piece of work: {mark}, who has been stealing from the Deacon. {renzo} offers to drive. He says it very nicely." },
      { when: { cast: { renzo: { status: "active", remembers: "stepped_aside" } } },
        say: "The books are open, and this time {crumbs} has your name. First, a piece of work: {mark}, who has been stealing from the Deacon. {renzo}, made a year already, says it gets easier. He's lying." },
      "{crumbs} walks you along the seawall and says the books are open. Your name is on the list. First there is a piece of work: {mark}, who has been stealing from the Deacon and does not know that anybody knows."
    ],
    left: {
      label: "Decline. Not ready yet.",
      meters: { loyalty: "-l" },
      result: "{crumbs} says nobody is ever ready, and walks back alone. The books close without your name in them. They open again, eventually, for people who are."
    },
    right: {
      label: "Do the hit. Get made.",
      promote: true,
      meters: { heat: "+m" },
      schedule: [{ card: "csq_the_dead_mans_brother", in: [24, 48], chance: 0.6, carry: ["mark"],
                   note: "The dead man had a brother." }],
      result: "You do it on a Tuesday. On Sunday, in a basement on Kiln Street, a saint burns in your cupped hands and you're made. By Monday you have a new name."
    }
  },
  {
    id: "promo_the_crew",
    kind: "promotion",
    title: "The Crew",
    tags: ["crew", "orders"],
    speaker: "deacon",
    background: "bg.linen",
    text: [
      { when: { cast: { renzo: { status: "active", remembers: "stepped_aside" } } },
        say: "{deacon|cap} [[offers you|hands you|gives you]] the crew on [[Gantry Street|Gantry Street and the docks|Gantry Street, all of it]], and the envelope that goes up every week. {renzo} was made first, because you stepped aside. He has been waiting for this seat [[for years|a long time|since the day he was made]]. Now he'll work for you." },
      { when: { cast: { renzo: { status: "active", remembers: "took_his_button" } } },
        say: "{deacon|cap} [[offers you|hands you|gives you]] the crew on [[Gantry Street|Gantry Street and the docks|Gantry Street, all of it]], and the envelope that goes up [[every week|every Friday|to him every week]]. {renzo} is in the crew. You took his button[[| once| years ago]]. Now you'll be taking his envelope too." },
      "{deacon|cap} [[offers you|hands you|gives you]] the crew on [[Gantry Street|Gantry Street and the docks|Gantry Street, all of it]]: [[eleven|nine|twelve]] men, [[two card games, a parking lot|a card game, two parking lots|a dice game, a car wash]], and the envelope that goes up to him every week, [[good week or not|rain or shine|good week or bad]]."
    ],
    left: {
      label: "Turn the crew down.",
      meters: { respect: "-l" },
      result: "{deacon|cap} gives it to a man from Ferry Street who parts his hair in the middle. You report to him now. He calls you “pal.”"
    },
    right: {
      label: "Take the crew.",
      promote: true,
      meters: { cash: "-m" },
      result: [
        { when: { cast: { renzo: { status: "active", bond: { max: -1 } } } },
          say: "The first envelope is light, and you make it up yourself. {renzo} shakes your hand at the bar, in front of everybody, a beat too long." },
        { when: { cast: { renzo: { status: "active" } } },
          say: "The first envelope is light, and you make it up yourself. {renzo} buys the crew a round and toasts you. He means it, mostly." },
        "The first envelope is light, and you make it up yourself. The whole crew stops talking when you walk in, which takes some getting used to."
      ]
    }
  },
  {
    id: "promo_the_right_hand",
    kind: "promotion",
    title: "The Right Hand",
    tags: ["orders", "law"],
    speaker: "deacon",
    background: "bg.church",
    text: [
      { when: { flags: { has: ["fed_contact"] } },
        say: "After the [[eleven o'clock|seven o'clock|Christmas]] Mass, {deacon|cap} asks you, [[on the church steps|in the sacristy|over coffee]], to be his right hand. Somewhere in a federal building, {okoro} will have to move your photograph up [[her wall|her wall|the wall]]. You wonder if she'll [[smile|smile|need a bigger wall|be pleased]]." },
      "After the [[eleven o'clock|seven o'clock|Christmas]] Mass, {deacon|cap} asks you, [[on the church steps|in the sacristy|over coffee]], to be his right hand. Somewhere in a federal building, your photograph would move up a wall, to the row [[just under his|right under his|under his]]."
    ],
    left: {
      label: "Decline. Stay where you are.",
      meters: { loyalty: "-l" },
      result: "{deacon|cap} pats your cheek. “Humble,” he says, not as a compliment. He gives the job to a man who wanted it more."
    },
    right: {
      label: "Accept. Become underboss.",
      promote: true,
      meters: { heat: "+l" },
      result: "You run the family day to day now. Within a month there's a van outside your house with no plumber in it, and a new photograph on a wall."
    }
  },
  {
    id: "promo_the_chair",
    kind: "promotion",
    title: "The Chair",
    tags: ["orders", "rivals"],
    speaker: "table",
    background: "bg.booth",
    text: "The chair is empty, and the Table meets in the back of [[a restaurant that closed for the night|a restaurant closed for a private party|a social club with the shades down]]. [[Four|Five]] captains say your name. [[Two|Two|Three]] don't, and they don't look away when you notice.",
    left: {
      label: "Turn down the chair.",
      meters: { loyalty: "-xl" },
      result: "A captain from out past the airport takes the chair. He keeps you on, and never once in his life turns his back to you."
    },
    right: {
      label: "Take the chair. Become boss.",
      promote: true,
      meters: { heat: "+l", loyalty: "-m" },
      result: "You sit. The chair is less comfortable than it looked. The ones who didn't say your name are at your first meeting, smiling, and very helpful."
    }
  },

  // ---- Seat fallbacks: someone else's bad luck (8.4) ----
  {
    id: "seat_the_gantry_street_crew",
    kind: "scheduled",
    title: "An Open Seat",
    tags: ["crew", "rituals"],
    when: { flags: { lacks: ["capo_seat_open"] } },
    speaker: "crumbs",
    slots: { capo: { person: "wiseguy" } },
    background: "bg.church",
    warning: "{renzo} says the old capo on Gantry Street has been looking gray at the track.",
    text: "{capo}, who ran the crew on Gantry Street for nineteen years, has a stroke at the track with a winning ticket in his hand. At the wake {crumbs} says the seat is open, and looks at you while he says it.",
    left: {
      label: "Send flowers. Don't ask.",
      meters: { cash: "-s" },
      set: ["capo_seat_open"],
      result: "You send the biggest wreath in the room. The widow notices. So does {crumbs}, who notices everything."
    },
    right: {
      label: "Ask about the seat.",
      meters: { respect: "+s", loyalty: "-s" },
      set: ["capo_seat_open"],
      result: "You ask at the wake. {crumbs} says that's very forward of you, in a voice that means he'd have thought less of you if you hadn't."
    }
  },
  {
    id: "seat_the_deacon_retires",
    kind: "scheduled",
    title: "Florida",
    tags: ["orders", "rituals"],
    when: { flags: { lacks: ["chair_empty"] } },
    speaker: "deacon",
    background: "bg.linen",
    warning: "{renzo} says the Deacon has been seeing a heart doctor, and asking about Florida.",
    text: "{deacon|cap}'s doctor has told him his heart has [[one more winter|one more year|a winter, maybe two]] in it, maybe. He's going to his [[sister's|brother's|cousin's]] in Florida to find out. The chair will be empty by Easter. The Table is already counting.",
    left: {
      label: "Help him pack.",
      meters: { cash: "-s", loyalty: "+s" },
      set: ["chair_empty"],
      cast: { deacon: { status: "away" } },
      result: "You carry his boxes down three flights. He gives you his good fountain pen and says to sign nothing with it."
    },
    right: {
      label: "Start counting votes.",
      meters: { respect: "+s", loyalty: "-s" },
      set: ["chair_empty", "arc_deacon_moved"],
      cast: { deacon: { status: "away", bond: -1 } },
      result: "You count votes before his car is out of the driveway. He hears about it in Florida, and sends you a postcard of an alligator."
    }
  },

  // ---- The Books Open, years later ----
  {
    id: "csq_the_dead_mans_brother",
    kind: "scheduled",
    title: "The Brother",
    tags: ["rivals", "crew"],
    speaker: "narrator",
    slots: { mark: { person: "wiseguy" } },
    background: "bg.bar",
    warning: "{renzo} says a man with {mark.first}'s nose has been asking who did {mark.first}.",
    text: "A man at the end of the bar has {mark.first}'s nose and {mark.first}'s way of holding a glass. It's the brother. He has been asking for years who did {mark.first}, and tonight he's asking you.",
    left: {
      label: "Leave by the back.",
      meters: { respect: "-m" },
      result: "You leave by the kitchen. He finishes his drink and pays for yours. He knows. Now he knows that you know he knows."
    },
    right: {
      label: "Buy him a drink.",
      meters: { respect: "+s", heat: "+m" },
      add: { style_violent: 1 },
      result: "You buy him a drink and tell him a story about {mark.first} that's mostly true. He drives into the river on the way home. Everybody says how sad."
    }
  },

  // ---- Passed over (8.4): after two refusals ----
  {
    id: "passed_get_the_car",
    title: "Get the Car",
    tags: ["crew", "orders"],
    when: { count: { refusals: { min: 2 } } },
    weight: { base: 24, mods: [{ when: { count: { refusals: { min: 3 } } }, mul: 2 }, { when: { turn: { min: 60 } }, mul: 2 }, { when: { turn: { min: 90 } }, mul: 2 }, { when: { turn: { min: 105 } }, mul: 2 }] },
    cooldown: 10,
    speaker: "kid",
    slots: { kid: { person: "wiseguy" } },
    background: "bg.street",
    text: "{kid}, made last spring and younger than your shoes, tosses you his keys outside the Anchor Room and tells you to bring the car around. Everybody on the sidewalk waits to see what you do.",
    left: {
      label: "Drop the keys in the sewer.",
      meters: { respect: "+s", loyalty: "-l" },
      result: "The keys go down the grate with a nice little splash. {kid.first} complains to his captain, who complains to yours."
    },
    right: {
      label: "Bring the car around.",
      meters: { respect: "-l", loyalty: "+s" },
      result: "You bring it around. He tips you a dollar. You keep the dollar, for reasons you'll understand later."
    }
  },
  {
    id: "passed_the_mule",
    title: "The Mule",
    tags: ["orders", "money"],
    when: { count: { refusals: { min: 2 } } },
    weight: { base: 24, mods: [{ when: { count: { refusals: { min: 3 } } }, mul: 2 }, { when: { turn: { min: 60 } }, mul: 2 }, { when: { turn: { min: 90 } }, mul: 2 }, { when: { turn: { min: 105 } }, mul: 2 }] },
    cooldown: 10,
    speaker: "boss",
    slots: { boss: { role: "superior" } },
    background: "bg.bakery",
    text: "{boss|cap} has you carrying the envelopes again, from the same seven stops, with men who weren't born when you started. He calls it trust. Everybody else calls it what it is.",
    left: {
      label: "Refuse. Send a kid.",
      meters: { respect: "+s", loyalty: "-l" },
      result: "{boss|cap} sends one of the kids. The kid comes back short. Somehow that becomes your fault too."
    },
    right: {
      label: "Carry the envelopes.",
      meters: { respect: "-s", cash: "+s", loyalty: "+s" },
      result: "Seven stops. The new men talk about cars the whole way. You count every envelope twice, because you're the one they'd blame."
    }
  },
  {
    id: "passed_the_young_captain",
    title: "Your Captain",
    tags: ["crew", "orders"],
    when: { count: { refusals: { min: 2 } } },
    weight: { base: 24, mods: [{ when: { count: { refusals: { min: 3 } } }, mul: 2 }, { when: { turn: { min: 60 } }, mul: 2 }, { when: { turn: { min: 90 } }, mul: 2 }, { when: { turn: { min: 105 } }, mul: 2 }] },
    cooldown: 10,
    speaker: "kid",
    slots: { kid: { person: "wiseguy" } },
    background: "bg.bakery",
    text: "{kid} was made six years after you and is your captain now, because he said yes when you said no. At his first meeting he asks you to get the coffee. He asks nicely, which is worse.",
    left: {
      label: "Refuse to get coffee.",
      meters: { respect: "+s", loyalty: "-l" },
      result: "{kid.first} gets it himself and brings you one too. The room decides that was a win for him."
    },
    right: {
      label: "Get the coffee.",
      meters: { respect: "-l", loyalty: "+s" },
      result: "You get the coffee. You remember how everybody takes it, which is the most useful thing anyone in the room knows about you."
    }
  },
  {
    id: "passed_the_shove",
    title: "The Shove",
    tags: ["crew", "disputes"],
    when: { count: { refusals: { min: 2 } } },
    weight: { base: 24, mods: [{ when: { count: { refusals: { min: 3 } } }, mul: 2 }, { when: { turn: { min: 60 } }, mul: 2 }, { when: { turn: { min: 90 } }, mul: 2 }, { when: { turn: { min: 105 } }, mul: 2 }] },
    cooldown: 10,
    speaker: "kid",
    slots: { kid: { person: "wiseguy" } },
    background: "bg.bar",
    text: "{kid}, made last year, bumps you at the bar and doesn't say sorry. Then he does it again, to see what you'll do. Everybody in the Anchor Room has heard you turned the button down. Twice.",
    left: {
      label: "Put him on the floor.",
      meters: { respect: "+s", heat: "+s", loyalty: "-l" },
      add: { style_violent: 1 },
      result: "He goes down hard and gets up slow. His captain calls yours. You're told to apologize, and you do, to the floor."
    },
    right: {
      label: "Laugh it off.",
      meters: { respect: "-l", heat: "-s" },
      result: "You laugh. He laughs. The bartender doesn't, because he has seen how these things go when the laugh is the wrong one."
    }
  },
  {
    id: "passed_florida_talk",
    title: "Have You Thought About Florida",
    tags: ["orders", "home"],
    when: { count: { refusals: { min: 2 } }, turn: { min: 30 } },
    weight: { base: 24, mods: [{ when: { count: { refusals: { min: 3 } } }, mul: 2 }, { when: { turn: { min: 60 } }, mul: 2 }, { when: { turn: { min: 90 } }, mul: 2 }, { when: { turn: { min: 105 } }, mul: 2 }] },
    cooldown: 12,
    speaker: "boss",
    slots: { boss: { role: "superior" } },
    background: "bg.booth",
    text: "Over lunch {boss} asks, very kindly, whether you've ever thought about Florida. The weather. The fishing. Somebody who doesn't want to move up, he says, sometimes wants to move out.",
    left: {
      label: "Say you'll think about it.",
      meters: { respect: "-l", loyalty: "+s" },
      result: "You say you'll think about it. He picks up the check, which he has never done, and which feels like a going away present."
    },
    right: {
      label: "Refuse to retire.",
      meters: { respect: "+s", loyalty: "-l" },
      result: "{boss|cap} nods and says nobody is making you go anywhere. He says it twice, and the second time it sounds like a schedule."
    }
  },
  {
    id: "passed_the_kids_table",
    title: "The Kids' Table",
    tags: ["rituals", "crew"],
    when: { count: { refusals: { min: 2 } } },
    weight: { base: 24, mods: [{ when: { count: { refusals: { min: 3 } } }, mul: 2 }, { when: { turn: { min: 60 } }, mul: 2 }, { when: { turn: { min: 90 } }, mul: 2 }, { when: { turn: { min: 105 } }, mul: 2 }] },
    cooldown: 12,
    speaker: "narrator",
    background: "bg.church",
    text: "At the christening the place cards put you at the table by the kitchen door, with the drivers, a cousin from out of town, and a man nobody has ever seen sober. The made men eat by the window.",
    left: {
      label: "Sit where they put you.",
      meters: { respect: "-l", loyalty: "+s" },
      result: "You sit by the kitchen door. The food comes to you first, and hot. It's the best seat in the room, and everybody knows it isn't."
    },
    right: {
      label: "Take a seat by the window.",
      meters: { respect: "+s", loyalty: "-l" },
      result: "You move your place card yourself. Nobody says anything. Somebody's wife has to sit by the kitchen, and she tells everybody why."
    }
  },
  {
    id: "passed_bingo",
    title: "Bingo",
    tags: ["favors", "orders"],
    when: { count: { refusals: { min: 2 } } },
    weight: { base: 24, mods: [{ when: { count: { refusals: { min: 3 } } }, mul: 2 }, { when: { turn: { min: 60 } }, mul: 2 }, { when: { turn: { min: 90 } }, mul: 2 }, { when: { turn: { min: 105 } }, mul: 2 }] },
    cooldown: 12,
    speaker: "boss",
    slots: { boss: { role: "superior" } },
    background: "bg.street",
    text: "{boss|cap} needs somebody to drive his mother to bingo at Saint Brendan's every Thursday. Somebody reliable. Somebody, he says, who isn't going anywhere.",
    left: {
      label: "Refuse. Send a kid.",
      meters: { loyalty: "-l", respect: "+s" },
      result: "He sends a kid. His mother complains about the kid's driving to everybody at Saint Brendan's, and mentions your name every time."
    },
    right: {
      label: "Drive her to bingo.",
      meters: { respect: "-l", cash: "-s" },
      result: "Every Thursday. She wins twice in a year and gives you a dollar each time. She calls you by your father's name."
    }
  },
  {
    id: "passed_lost_his_nerve",
    title: "Lost His Nerve",
    tags: ["crew", "rivals"],
    when: { count: { refusals: { min: 2 } } },
    weight: { base: 24, mods: [{ when: { count: { refusals: { min: 3 } } }, mul: 2 }, { when: { turn: { min: 60 } }, mul: 2 }, { when: { turn: { min: 90 } }, mul: 2 }, { when: { turn: { min: 105 } }, mul: 2 }] },
    cooldown: 12,
    speaker: "narrator",
    background: "bg.night",
    text: "The word in the Anchor Room is that you lost your nerve. That's why you keep saying no. Nobody says it to your face, which is how you know it's everywhere.",
    left: {
      label: "Let them talk.",
      meters: { respect: "-l", heat: "-s" },
      result: "You let them talk. Talk is cheap, and it keeps getting cheaper, and eventually it's all anybody will pay you in."
    },
    right: {
      label: "Prove it. Hurt someone.",
      meters: { respect: "+s", heat: "+m", loyalty: "-s" },
      add: { style_violent: 1 },
      result: "You do something loud on Ferry Street on a Saturday night. The word changes. The new word isn't much better."
    }
  }
]);
