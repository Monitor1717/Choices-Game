// The Underboss and Boss decks (DESIGN.md 8.2). The underboss runs the family day to
// day for somebody else. The boss runs it for himself, answers to the Table, and is
// on every wall in the federal building.
Game.pack("mafia").cards([

  // ---- Underboss ----
  {
    id: "ub_the_captains_meeting",
    title: "Seven Captains",
    tags: ["crew", "disputes"],
    when: { rank: "underboss" },
    speaker: "narrator",
    slots: { capo: { person: "wiseguy" } },
    background: "bg.booth",
    text: "Seven captains, one back room, cold calamari. {capo} wants the Ferry Street route, and three others want it too. Giving it to him costs the other six. Leaving it costs his respect.",
    left: {
      label: "Leave it where it is.",
      meters: { respect: "-m", loyalty: "+s" },
      result: "Nothing moves. Everybody leaves unhappy and equal. {capo.first} eats the calamari on his way out, cold, as a statement."
    },
    right: {
      label: "Give it to {capo.first}.",
      meters: { respect: "+m", loyalty: "-m" },
      result: "{capo.first} gets the route and kisses both your cheeks. The other six captains form opinions and keep them in a safe place."
    }
  },
  {
    id: "ub_the_old_mans_mood",
    title: "A Bad Day at the Plant",
    tags: ["orders", "crew"],
    when: { rank: "underboss" },
    cooldown: 12,
    speaker: "boss",
    slots: { boss: { role: "superior" } },
    background: "bg.linen",
    text: "{boss|cap} wants a captain demoted for being late to a christening. Doing it costs you with the captains. Talking him out of it risks his patience with you.",
    left: {
      label: "Make him forget.",
      meters: { loyalty: "-m", respect: "+s" },
      result: "You bring up his grandson's baseball team for forty minutes. By the end he has forgotten the captain, and is suspicious of you instead."
    },
    right: {
      label: "Demote the captain.",
      meters: { loyalty: "+m", respect: "-m" },
      result: "You invent a demotion. The captain is moved to a smaller table at every dinner for a year. He knows exactly who moved him."
    }
  },
  {
    id: "ub_the_wall",
    title: "The Wall",
    tags: ["law"],
    when: { rank: { min: "underboss" } },
    cooldown: 16,
    speaker: "narrator",
    background: "bg.precinct",
    text: "A lawyer says the feds moved your photograph up a row, with strings to the Deacon and to [[a florist|a dentist|a dry cleaner]] you've never met. Digging into it [[draws heat|brings heat|draws attention]]. Going quiet [[costs money|costs cash|costs you money]].",
    left: {
      label: "Find out about the florist.",
      meters: { heat: "+s", respect: "+s" },
      result: "The florist turns out to be a cousin of a captain who has been using your name to sell lilies. You explain to him that lilies are over."
    },
    right: {
      label: "Go quiet for a while.",
      meters: { heat: "-m", cash: "-s" },
      result: "You stop going to the Anchor Room, stop calling anybody, and take up gardening, loudly. The tomatoes come in beautifully."
    }
  },
  {
    id: "ub_the_city_councilman",
    title: "Zoning",
    tags: ["money", "favors"],
    when: { rank: { min: "underboss" } },
    cooldown: 14,
    speaker: "pol",
    slots: { pol: { person: "townsman" } },
    background: "bg.office",
    text: "{pol} on the city council can rezone the family's waterfront warehouses to eight times their worth, for cash, in a paper bag. Filling the bag [[draws heat|brings heat|draws the heat]]. No politicians [[costs money|costs you money|costs cash]], and loyalty.",
    left: {
      label: "Fill the bag.",
      meters: { cash: "+l", heat: "+s" },
      add: { style_greedy: 1 },
      result: "The warehouses are rezoned on a Tuesday night with two people in the gallery. Both are yours. One of them falls asleep."
    },
    right: {
      label: "No politicians.",
      meters: { cash: "-s", loyalty: "-s" },
      result: "You turn him down. He gets his bag from someone else, and the zoning goes to a supermarket chain. The family notes the lost money."
    }
  },
  {
    id: "ub_a_contract",
    title: "Authorization",
    tags: ["orders", "rivals"],
    when: { rank: "underboss" },
    cooldown: 16,
    speaker: "capo",
    slots: { capo: { person: "wiseguy" }, target: { person: "wiseguy" } },
    background: "bg.night",
    text: "{capo} wants permission to deal with {target}, who robs the family's card games in a stocking mask, with a famous limp. A hit costs heat and some loyalty. A beating looks soft.",
    left: {
      label: "Approve the hit.",
      meters: { respect: "+m", heat: "+s", loyalty: "-s" },
      add: { style_violent: 1 },
      result: "{target.first} stops robbing card games. {capo.first} reports this to you in a single word, in the back of a church."
    },
    right: {
      label: "Have him beaten.",
      meters: { respect: "-s", heat: "+s" },
      result: "{target.first} is beaten and sent to his mother's in Delaware. His limp is worse now. He sends a Christmas card to the whole crew."
    }
  },
  {
    id: "ub_the_tribute",
    title: "Christmas Envelopes",
    tags: ["money", "rituals"],
    when: { rank: { min: "underboss" }, season: "winter" },
    speaker: "narrator",
    background: "bg.linen",
    text: "This year's Christmas envelopes: three thick, three correct, and one thin, from a popular captain. Sending it back costs his friends' loyalty. Accepting it invites thinner ones.",
    left: {
      label: "Accept it. Say nothing.",
      meters: { cash: "-s", respect: "-s" },
      result: "You say nothing and wish everybody a merry Christmas. The thin envelope gets thinner the next year, and two more join it."
    },
    right: {
      label: "Send it back. Demand more.",
      meters: { cash: "+m", loyalty: "-m" },
      result: "You send it back with a candy cane in it. It comes back the next morning, fat, with an apology. The other captains hear about the candy cane."
    }
  },

  // ---- Boss ----
  {
    id: "boss_the_table",
    title: "The Table",
    tags: ["rivals", "orders"],
    when: { rank: "boss" },
    cooldown: 10,
    speaker: "table",
    background: "bg.booth",
    text: "The Table meets in a town with no restaurants. Two families want the airport freight, and the new man has to pick. Taking a third for yourself pays and makes enemies. Splitting it [[looks weak|looks soft|reads as weak]].",
    left: {
      label: "Take a third for yourself.",
      meters: { respect: "+m", cash: "+m", heat: "+s", loyalty: "-m" },
      add: { style_greedy: 1 },
      result: "You split it three ways, and the third way is yours. The two families shake on it, and look at each other across your soup."
    },
    right: {
      label: "Split the airport.",
      meters: { respect: "-m", loyalty: "+m" },
      result: "You split it down the middle, by terminal. Everybody calls it fair. Nobody calls it strong. The calamari, at least, is good here."
    }
  },
  {
    id: "boss_the_reporter",
    title: "A Profile",
    tags: ["law", "rituals"],
    when: { rank: "boss" },
    maxPerRun: 1,
    speaker: "reporter",
    slots: { reporter: { person: "townsman" } },
    background: "bg.street",
    text: "{reporter} from the Ledger is writing a profile of you, with or without you, and has your yearbook and a nun. Sitting for it makes you famous to the feds. [[Refusing|Saying no|Turning it down]] lets him write it alone.",
    left: {
      label: "Refuse to talk.",
      meters: { respect: "-s", heat: "+s" },
      result: "The profile runs on a Sunday, three pages, with the yearbook photo. The nun says you were quiet. Everybody agrees that's ominous."
    },
    right: {
      label: "Sit for the interview.",
      meters: { respect: "+m", heat: "+s" },
      result: "You give him veal and charm for three hours. The profile is almost affectionate. The FBI frames it and hangs it in a break room."
    }
  },
  {
    id: "boss_the_grandson",
    title: "Your Grandson",
    tags: ["home"],
    when: { rank: "boss" },
    maxPerRun: 1,
    speaker: "narrator",
    background: "bg.home",
    text: "Your grandson is eleven, very smart, and asking what you do. His father, your son the dentist, wants you to tell him something. Not the truth. A little truth risks heat and loyalty. A lie [[costs face|costs you face|costs some face]].",
    left: {
      label: "Tell him a little.",
      meters: { respect: "+s", heat: "+s", loyalty: "-s" },
      result: "You tell him a little, very carefully. He keeps it to himself, every word. That's the part that frightens you."
    },
    right: {
      label: "Lie. Say you're in linens.",
      meters: { loyalty: "+s", respect: "-s" },
      result: "You tell him linens. He looks up linens at the library and comes back with questions about thread counts. He has your eyes."
    }
  },
  {
    id: "boss_the_ceremony",
    title: "Your Ceremony",
    tags: ["rituals", "crew"],
    when: { rank: "boss" },
    cooldown: 16,
    speaker: "kid",
    slots: { kid: { person: "wiseguy" } },
    background: "bg.church",
    text: "You run the ceremony now. {kid} kneels in a basement on Kiln Street, holding a burning saint. The full old ceremony wins the old-timers and risks a microphone. A short one [[costs respect|costs you respect|loses respect]].",
    left: {
      label: "Do the full old ceremony.",
      meters: { loyalty: "+m", heat: "+s" },
      result: "You say every word the old way, slowly. {kid.first} repeats them perfectly. Somewhere a microphone in a light fixture gets every word too."
    },
    right: {
      label: "Keep the ceremony short.",
      meters: { respect: "-m", heat: "-s" },
      result: "You keep it short: a handshake, a drink, back to work. The old-timers grumble that nothing is sacred. They're right, and it's safer."
    }
  },
  {
    id: "boss_the_grand_jury",
    title: "A Grand Jury",
    tags: ["law"],
    when: { rank: "boss", meters: { heat: { min: 50 } } },
    cooldown: 14,
    speaker: "lindqvist",
    background: "bg.office",
    text: "A grand jury has sat eight months, and {lindqvist} has counted who goes in: two captains, a driver, a pastry chef. His bigger retainer [[costs money|costs cash|costs you money]]. Dealing with the chef yourself [[draws heat|brings heat|draws attention]].",
    left: {
      label: "Pay the retainer.",
      meters: { cash: "-m", heat: "-m" },
      result: "{lindqvist} files motions until the grand jury's term expires out of sheer boredom. He sends you a fruit basket with the bill."
    },
    right: {
      label: "Find out about the pastry chef.",
      meters: { heat: "+s", respect: "+m" },
      add: { style_violent: 1 },
      result: "The pastry chef develops a terrible memory and opens a bakery in Ohio. The grand jury goes on sitting, but with less to eat."
    }
  },
  {
    id: "boss_the_successor",
    title: "Who Comes After",
    tags: ["crew", "orders"],
    when: { rank: "boss", turn: { min: 40 } },
    cooldown: 20,
    speaker: "narrator",
    slots: { one: { person: "wiseguy" }, two: { person: "wiseguy" } },
    background: "bg.linen",
    text: "Who comes after you: {one}, who earns, or {two}, who's loved? Name nobody, and they'll start naming themselves. Name somebody, and he'll start waiting.",
    left: {
      label: "Name {two.first}.",
      meters: { loyalty: "+m", respect: "-m" },
      result: "You name {two.first}. He thanks you with tears in his eyes. {one.first} thanks you too, with something else in his."
    },
    right: {
      label: "Name nobody.",
      meters: { loyalty: "-m", respect: "+s" },
      result: "You name nobody. {one.first} and {two.first} start being very nice to each other, which is the most dangerous thing two men can do."
    }
  }
]);
