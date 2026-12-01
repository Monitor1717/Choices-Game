// The Hitter's own cards. Names on slips of paper, people who want it done cheaper,
// and people who want to know what you know. Three of them form the arc that can end
// in The Name You Knew.
Game.pack("mafia").cards([

  // ---- Arc: The Name You Knew ----
  {
    id: "hitter_a_name_you_know",
    title: "A Name You Know",
    arc: "hitter_name",
    tags: ["orders"],
    when: { origin: "hitter", turn: { min: 5 } },
    weight: 50,
    maxPerRun: 1,
    speaker: "crumbs",
    slots: { changed: { pool: "changed" } },
    background: "bg.bakery",
    text: "The slip {crumbs} hands you has a name on it you know. He [[ran the gym|ran the boxing gym|owned the gym]] on [[Kiln Street|Pell Street|Halyard Street]] where you learned to throw a punch, and let you sleep on the mats the winter your [[father left|mother got sick|father went inside]].",
    left: {
      label: "Ask {crumbs} for a week.",
      meters: { loyalty: "-m", respect: "-s" },
      set: ["arc_name_delayed"],
      result: "{crumbs} looks at you for the first time [[in a year|in months|since spring]]. “A week,” he says. He writes the date on the slip, under the name."
    },
    right: {
      label: "Do the hit.",
      meters: { loyalty: "+m", heat: "+m" },
      add: { style_violent: 1 },
      result: "You do it quickly, the way he'd have wanted it done if anyone had asked him. Nobody did. The gym is {changed} now."
    }
  },
  {
    id: "hitter_the_week",
    title: "Seven Days",
    arc: "hitter_name",
    tags: ["orders", "disputes"],
    when: { origin: "hitter", flags: { has: ["arc_name_delayed"] }, since: { arc_name_delayed: { min: 3 } } },
    weight: 70,
    maxPerRun: 1,
    speaker: "crumbs",
    background: "bg.bakery",
    text: "The week is up. {crumbs} doesn't ask. He just puts the slip back on the counter with the date circled and goes to wash his hands. The old man at the gym is still opening up at six every morning.",
    left: {
      label: "Do it tonight.",
      meters: { loyalty: "+m", heat: "+l" },
      clear: ["arc_name_delayed"],
      add: { style_violent: 1 },
      result: "You do it at six, when he opens. He says your name like he is glad to see you. That part stays with you longer than the rest."
    },
    right: {
      label: "Refuse the job.",
      meters: { respect: "+m", loyalty: "-l" },
      set: ["arc_name_refused"],
      clear: ["arc_name_delayed"],
      cast: { deacon: { bond: -1 } },
      result: "{crumbs} takes the slip back and folds it into his apron. “Somebody else,” he repeats, the way you repeat an address."
    }
  },
  {
    id: "hitter_somebody_younger",
    title: "Somebody Younger",
    arc: "hitter_name",
    tags: ["orders", "crew"],
    when: { origin: "hitter", flags: { has: ["arc_name_refused"] }, since: { arc_name_refused: { min: 3 } } },
    weight: 80,
    maxPerRun: 1,
    speaker: "kid",
    slots: { kid: { person: "kid" } },
    background: "bg.night",
    text: "{kid}, whom you taught to hold a gun so it wouldn't jump, is on your stoop with a box of pastries. He wants to go for a drive and talk about the old days. He's holding the box in the wrong hand.",
    left: {
      label: "Run. Out the back, for good.",
      meters: { cash: "-xl", loyalty: "-m", heat: "-m" },
      clear: ["arc_name_refused"],
      result: "You leave by the kitchen window with what is in your pockets. You come back a season later, and the slip has been torn up. So has your standing."
    },
    right: {
      label: "Open the door. Go with him.",
      meters: { loyalty: "+m", heat: "+s" },
      end: "the_name_you_knew",
      result: "You open the door and take a pastry. {kid.first} is very polite. You taught him that too."
    }
  },

  // ---- The rest of the life ----
  {
    id: "hitter_across_the_bridge",
    title: "A Better Rate",
    tags: ["rivals", "money"],
    when: { origin: "hitter", flags: { has: ["did_full_price"] }, since: { did_full_price: { min: 4 } } },
    weight: 24,
    maxPerRun: 1,
    speaker: "tramontana",
    background: "bg.bar",
    text: "Since you held out for full price, people have been talking about your price[[| in other places| in the Flats]]. {tramontana} sends [[a man|a kid|his driver]] across the bridge with an envelope, a name, and a figure higher than anything the Vescaris have paid.",
    left: {
      label: "Turn the offer down.",
      meters: { loyalty: "+m", cash: "-s" },
      clear: ["did_full_price"],
      cast: { tramontana: { bond: -1 } },
      result: "You pay for the cab. {deacon|cap} hears about it and sends you a bottle of something old. You'd rather have had the envelope."
    },
    right: {
      label: "Take his money.",
      meters: { cash: "+l", loyalty: "-l" },
      clear: ["did_full_price"],
      cast: { tramontana: { bond: 1 } },
      result: "It's a man nobody on your side will miss, probably. {crumbs} hears about it on Thursday and doesn't say anything on Friday."
    }
  },
  {
    id: "hitter_family_rate",
    title: "The Family Rate",
    tags: ["orders", "disputes"],
    when: { origin: "hitter" },
    weight: 16,
    speaker: "wiseguy",
    slots: { wiseguy: { person: "wiseguy" }, sum: { pool: "sum", tags: ["small"] } },
    background: "bg.booth",
    text: "{wiseguy} wants a neighbor dealt with over a parking space. He offers you {sum} and calls it the family rate. He has thought about this a lot. He has drawn a map.",
    left: {
      label: "Refuse. It's a parking space.",
      meters: { respect: "+m", loyalty: "-m" },
      result: "{wiseguy.first} folds the map very small. He tells people you've gone soft. Nobody believes him, but they enjoy hearing it."
    },
    right: {
      label: "Break the neighbor's car.",
      meters: { cash: "+m", heat: "+s", respect: "-m" },
      result: "You do the car, not the neighbor. {wiseguy.first} gets his space and complains about the price for a year."
    }
  },
  {
    id: "hitter_the_waitress",
    title: "Coffee, Black",
    tags: ["law"],
    when: { origin: "hitter" },
    weight: 16,
    speaker: "narrator",
    background: "bg.booth",
    slots: { wname: { pool: "name.first.f" } },
    text: "{wname}, the waitress at [[the diner on Dock Road|the Harbor Diner|the all-night diner on Kiln Street]], poured your coffee the night of the job on Tannery Row. Now there's a detective in the [[third|corner|back]] booth, and she keeps [[looking|glancing]] from him to you.",
    left: {
      label: "Leave a big tip.",
      meters: { cash: "-s", heat: "+s" },
      add: { style_generous: 1 },
      result: "You leave [[a hundred|two hundred|a fifty]] under the cup. She remembers the money much better than the face, and says so, to the detective."
    },
    right: {
      label: "Stare her into silence.",
      meters: { heat: "-l", respect: "+s", loyalty: "-s" },
      schedule: [{ card: "csq_the_letter_from_ohio", in: [10, 20], chance: 0.4, note: "The waitress saw your face every day for a week." }],
      add: { style_violent: 1 },
      result: "You eat there every day for a week, same booth, saying nothing. On Friday she moves to her [[sister's in Ohio|mother's in Florida|cousin's in Scranton]]."
    }
  },
  {
    id: "hitter_the_river",
    title: "Out of the River",
    tags: ["law", "favors"],
    when: { origin: "hitter" },
    weight: 16,
    speaker: "prokop",
    background: "bg.precinct",
    slots: { dead: { person: "townsman" } },
    text: "They pulled {dead} out of the river [[by the ferry slip|under the Kiln Street bridge|off pier six]] [[this morning|last night|at dawn]]. {prokop} buys you [[a coffee|a cruller|breakfast]] you didn't ask for and wonders aloud whether a person in your line of work hears things.",
    left: {
      label: "Claim you heard nothing.",
      meters: { heat: "+s", loyalty: "+m" },
      add: { style_quiet: 1 },
      result: "You drink the coffee and hear nothing. {prokop} writes your name in a notebook, under some other names."
    },
    right: {
      label: "Pay him to stop wondering.",
      meters: { cash: "-s", heat: "-m" },
      cast: { prokop: { bond: 1 } },
      result: "{prokop} stops wondering for a month. Then he starts again, around the first of the month."
    }
  },
  {
    id: "hitter_the_apprentice",
    title: "Teach Me",
    tags: ["crew"],
    when: { origin: "hitter", turn: { min: 4 } },
    weight: 16,
    speaker: "kid",
    slots: { kid: { person: "kid" } },
    background: "bg.street",
    text: "{kid} has been following you for a month at a respectful distance. Today he catches up. He wants to learn the work. He says it like other kids say they want to be a fireman.",
    left: {
      label: "Send him home.",
      meters: { loyalty: "+s", respect: "-s" },
      result: "You walk him home to his mother and tell her what he asked. {kid.first} doesn't speak to you again, which was the idea."
    },
    right: {
      label: "Teach him.",
      meters: { respect: "+m", heat: "+s", loyalty: "-s" },
      schedule: [{ card: "csq_the_apprentice_works", in: [8, 16], chance: 0.6, carry: ["kid"], note: "You taught {kid.first} everything you know. Everything." }],
      result: "He's a quick study and a little too eager. By spring he can do most of what you do. You try not to think about the rest."
    }
  },
  {
    id: "hitter_the_funeral",
    title: "Paying Respects",
    tags: ["rituals", "law"],
    when: { origin: "hitter" },
    weight: 16,
    speaker: "narrator",
    background: "bg.church",
    text: "The family of the man from the Tannery Row job is holding the [[wake|funeral|rosary]] at [[the church on Ferry Street|Saint Brendan's|Our Lady of the Harbor]]. [[The whole crew is expected to go.|{crumbs} expects the whole crew there.|Everybody in the crew is going.]] You're the one person in the crew who shouldn't.",
    left: {
      label: "Send flowers.",
      meters: { cash: "-s", respect: "-m" },
      result: "[[Lilies|White roses|Carnations]], no card. {crumbs} notices you were missing. So does everybody who noticed {crumbs} noticing."
    },
    right: {
      label: "Go. Sign the book.",
      meters: { loyalty: "+m", heat: "+s" },
      result: "You sign the book and kneel. The widow thanks you for coming. A man with a camera across the street takes [[eleven|nine|fourteen]] pictures of the door."
    }
  },
  {
    id: "hitter_the_gun",
    title: "A Good Gun",
    tags: ["law", "scores"],
    when: { origin: "hitter" },
    weight: 16,
    speaker: "narrator",
    background: "bg.home",
    text: "The rule is that the gun goes in the river the same night. You kept this one[[|. Just this one|. For once]]. It's a good gun, it fits your hand, and it has been under your sink for [[a month|six weeks|a month]], next to the [[drain cleaner|dish soap|bleach]].",
    left: {
      label: "Throw it in the river.",
      meters: { heat: "-l", respect: "-s" },
      result: "You throw it off [[the ferry slip|the Dock Road pier|the Kiln Street bridge]] at [[two|three|four]] in the morning. You miss it more than some people you've known."
    },
    right: {
      label: "Keep it. It's a good gun.",
      meters: { heat: "+m", respect: "+s", cash: "+s" },
      result: "You keep it, and the price of a new one. Somewhere in a file there's a bullet that would like to meet it."
    }
  },
  {
    id: "hitter_nobody_sits",
    title: "The Empty Chair",
    tags: ["crew", "home"],
    when: { origin: "hitter", turn: { min: 6 } },
    weight: 16,
    cooldown: 18,
    speaker: "renzo",
    background: "bg.bar",
    text: "Friday at {bar}. The crew has pushed [[two|three]] tables together, and there's a space at the end with nobody near it. {renzo} waves you over. Then he looks at the others, and nobody moves.",
    slots: { bar: { pool: "bar" } },
    left: {
      label: "Drink at the bar alone.",
      meters: { respect: "+s", loyalty: "-m" },
      result: "You drink at the bar with your back to them. Every one of them knows exactly where you are, all night."
    },
    right: {
      label: "Sit at the end.",
      meters: { loyalty: "+m", respect: "-s" },
      cast: { renzo: { bond: 1 } },
      result: "You sit at the end and {renzo} slides down to keep you company. It costs him something with the others. He pays it."
    }
  },
  {
    id: "hitter_payday",
    title: "Paid in Full",
    tags: ["money", "orders"],
    when: { origin: "hitter", turn: { min: 3 } },
    weight: 16,
    speaker: "crumbs",
    slots: { sum: { pool: "sum", tags: ["big"] } },
    background: "bg.bakery",
    text: "The slip from last month was for somebody the old man had been waiting on for [[a long time|a long time|years]]. The envelope {crumbs} slides across the counter holds {sum}, and he doesn't count it first, which is [[a first|new|a first, for him]].",
    left: {
      label: "Bank all of it.",
      meters: { cash: "+l", heat: "+s" },
      add: { style_greedy: 1 },
      result: "It goes in a coffee can, then a second coffee can. A teller at the savings bank on Ferry Street starts asking about your line of work."
    },
    right: {
      label: "Kick some back upstairs.",
      meters: { cash: "+s", loyalty: "+m", respect: "-s" },
      add: { style_generous: 1 },
      result: "You send a third of it back up to the old man with your thanks. {crumbs} carries it up like it might bite him."
    }
  },
  {
    id: "hitter_half_price",
    title: "Half Price",
    tags: ["orders", "money"],
    when: { origin: "hitter", turn: { min: 8 } },
    weight: 16,
    speaker: "crumbs",
    background: "bg.bakery",
    text: "Money is [[tight|short|slow]] upstairs, so the slips have started coming with smaller figures on them. {crumbs} says it's temporary. The last thing he said was temporary was his [[first marriage|second marriage|hairpiece]].",
    left: {
      label: "Refuse work at that rate.",
      meters: { cash: "-s", respect: "+m", loyalty: "-l" },
      result: "You go to [[the shore|the Poconos|your cousin's]] for two weeks. While you're gone, a kid from Ferry Street does a slip for a third of your price. He does it badly."
    },
    right: {
      label: "Work at the new rate.",
      meters: { cash: "-m", loyalty: "+m" },
      result: "You work at the new rate. The work doesn't get smaller to match. {crumbs} says thank you, which he has never said before, which worries you."
    }
  },

// ---- More of the deck (Milestone 5: 20 cards per origin) ----
  {
    id: "hitter_the_hands",
    title: "Steady",
    tags: ["home", "crew"],
    when: { origin: "hitter", age: { min: 40 } },
    weight: 14,
    maxPerRun: 1,
    speaker: "narrator",
    background: "bg.home",
    text: "Your hands have started to shake in the mornings, a little, until the [[second coffee|second coffee|first drink]]. Nobody has noticed[[| yet|. So far]]. In your line of work, somebody always notices eventually.",
    left: {
      label: "See a doctor.",
      meters: { cash: "-m", respect: "-s" },
      result: "The doctor gives you pills and a lecture about stress. You laugh at the lecture. The pills work. The prescription has your name on it."
    },
    right: {
      label: "Hide it.",
      meters: { heat: "+s", loyalty: "-m" },
      result: "You hide it. You take every job after noon now. {crumbs} notices the schedule, and starts sending the morning work to somebody younger."
    }
  },
  {
    id: "hitter_the_photograph",
    title: "Wrong Man",
    tags: ["orders", "law"],
    when: { origin: "hitter", turn: { min: 8 } },
    weight: 12,
    maxPerRun: 1,
    speaker: "crumbs",
    background: "bg.booth",
    text: "The photograph {crumbs} gives you is blurry. The man in it could be the one on the slip, or he could be his brother, who [[sells insurance and coaches Little League|sells insurance|teaches shop at the high school|drives a bread truck]]. {crumbs} says [[close enough|close enough|it's him]].",
    left: {
      label: "Make sure first.",
      meters: { loyalty: "-m", cash: "-s" },
      result: "You spend two weeks making sure. It was the brother in the photo. {crumbs} is annoyed at the delay, and doesn't thank you for being right."
    },
    right: {
      label: "Do it. Close enough.",
      meters: { loyalty: "+s", heat: "+m" },
      add: { style_violent: 1 },
      result: "You do the job. It was the right man. You check the paper every morning for a week anyway, looking for a Little League coach."
    }
  },
  {
    id: "hitter_the_dog",
    title: "The Dog",
    tags: ["orders", "home"],
    when: { origin: "hitter" },
    weight: 12,
    maxPerRun: 1,
    speaker: "narrator",
    background: "bg.street",
    text: "The man on the slip has a [[dog|beagle|German shepherd|mutt]], an old one, that waits for him on the porch every night. [[The job is tonight.|The slip says tonight.|It has to be tonight.]] The dog will wait on the porch tomorrow night too, and the night after.",
    left: {
      label: "Do it. Take the dog after.",
      meters: { heat: "+s", respect: "-m" },
      result: "You come back for the dog two days later. Nobody stops you. It sleeps at the foot of your bed. The crew thinks it's the funniest thing they ever heard."
    },
    right: {
      label: "Call the pound, anonymously.",
      meters: { cash: "-m", loyalty: "-s" },
      result: "You call from a pay phone and say there's a dog alone on a porch. The pound picks it up. You don't ask what happens after that."
    }
  },
  {
    id: "hitter_the_retired_one",
    title: "The Old Pro",
    tags: ["crew", "rivals"],
    when: { origin: "hitter", turn: { min: 12 } },
    weight: 12,
    maxPerRun: 1,
    speaker: "oldpro",
    slots: { oldpro: { person: "wiseguy" } },
    background: "bg.bar",
    text: "{oldpro} did your work for the family for thirty years before you. Now he drinks at the end of the bar and tells anyone who will listen that you're sloppy. He isn't entirely wrong.",
    left: {
      label: "Buy him a drink.",
      meters: { cash: "-m", respect: "-s" },
      result: "You buy him a drink and ask what you do wrong. He tells you, for three hours. Two of the things are useful. He tells the bar you have manners."
    },
    right: {
      label: "Have him warned to shut up.",
      meters: { respect: "+m", loyalty: "-s" },
      result: "You have {crumbs} tell him to stop. He stops. He also stops coming to the bar, and the bar is quieter, and everybody knows why."
    }
  },
  {
    id: "hitter_the_alibi",
    title: "Alibi",
    tags: ["law", "favors"],
    when: { origin: "hitter", turn: { min: 6 } },
    weight: 12,
    cooldown: 20,
    speaker: "witness",
    slots: { witness: { person: "townie" } },
    background: "bg.booth",
    text: "{witness}, who runs the late counter at the diner, will swear you were there all night eating pie, every night you need. {witness.he|cap} has a price, which is reasonable, and a memory, which is long.",
    left: {
      label: "Find your own alibis.",
      meters: { heat: "+s", respect: "+m" },
      result: "You tell {witness.him} you don't need pie. You need a better plan. Your plans get better. Your nights get much longer."
    },
    right: {
      label: "Pay for the alibi.",
      meters: { cash: "-m", heat: "-m" },
      result: "You pay, every month. You're at the diner eating pie whenever anybody asks. {witness.he|cap} remembers every single slice, and the dates."
    }
  }
]);
