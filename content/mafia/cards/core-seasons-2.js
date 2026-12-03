// Seasonal cards, summer and autumn (DESIGN.md 8.2 and 14.2). Most are for the
// Underboss and the Boss, with bigger swings than the street ranks: a long reign
// should be a dangerous one, so careers at the top end before old age does.
Game.pack("mafia").cards([

  // ---- Summer ----
  {
    id: "season_the_shore_house",
    title: "The Shore House",
    tags: ["home", "law"],
    when: { season: "summer", rank: { min: "underboss" } },
    cooldown: 16,
    speaker: "narrator",
    background: "bg.home",
    text: "You rented a shore house for August, and so did three FBI agents, two doors down. They wave every morning, and your grandchildren wave back. Meeting on the beach shows nerve, on film. Going home early [[costs face|costs you face|costs some face]].",
    left: {
      label: "Hold meetings on the beach.",
      meters: { respect: "+m", heat: "+m" },
      result: "You hold court under an umbrella, every day, in a bathing suit. The photographs are unflattering, and very clear."
    },
    right: {
      label: "Go home early.",
      meters: { respect: "-m", heat: "-m" },
      result: "You pack up in the second week. The agents stay through Labor Day, on the government's dime, and get very tan."
    }
  },
  {
    id: "season_the_heat_wave",
    title: "Ninety-Eight Degrees",
    tags: ["disputes", "crew"],
    when: { season: "summer", rank: { min: "capo" } },
    cooldown: 16,
    speaker: "narrator",
    slots: { one: { person: "wiseguy" }, two: { person: "wiseguy" } },
    background: "bg.street",
    text: "Ninety-eight degrees for nine days, and {one} and {two} took a tire iron to a card debt in daylight. Letting them settle it brings heat. Sending both away costs loyalty.",
    left: {
      label: "Let them settle it.",
      meters: { respect: "+m", heat: "+m" },
      add: { style_violent: 1 },
      result: "They settle it. One of them is in Saint Brendan's for a month. The fire hydrant is on the front page of the Ledger."
    },
    right: {
      label: "Send both of them away.",
      meters: { loyalty: "-m", heat: "-m" },
      result: "You send one to Florida and one to his mother's in the Catskills. They're furious, and cool, and alive."
    }
  },
  {
    id: "season_the_feast_fight",
    title: "The Feast Committee",
    tags: ["rituals", "rivals"],
    when: { season: "summer", rank: { min: "underboss" } },
    cooldown: 20,
    speaker: "narrator",
    background: "bg.church",
    text: "The feast committee wants the other family's captain to carry the statue, the first time in forty years it isn't one of yours. Carrying it yourself starts a feud. Letting him carry it [[costs face|costs you face|costs some face]].",
    left: {
      label: "Carry it yourself.",
      meters: { respect: "+l", heat: "+m", loyalty: "-m" },
      result: "You carry the statue, the whole route, in the heat. The other family stands on the curb and doesn't clap."
    },
    right: {
      label: "Let him carry it.",
      meters: { respect: "-l", loyalty: "+m" },
      result: "He carries it, and the crowd cheers him. The old women on the stoops talk about it until Christmas."
    }
  },
  {
    id: "season_the_blackout",
    title: "The Blackout",
    tags: ["scores", "orders"],
    when: { season: "summer" },
    cooldown: 20,
    speaker: "narrator",
    slots: { day: { pool: "day" } },
    background: "bg.night",
    text: "The power goes out across Port Calder on a {day} night, and every alarm is dead. Your crew is calling, [[all at once|every one of them|all of them at once]]. Turning them loose is [[a fortune|a fortune in goods|big money]], and heat. Keeping them home [[costs their loyalty|loses their loyalty|costs you their loyalty]].",
    left: {
      label: "Keep them home.",
      meters: { loyalty: "-m", heat: "-s" },
      result: "Your crew sits on their stoops in the dark. The other crews clean out half of Mercer Street. Your men won't forget the night they sat out."
    },
    right: {
      label: "Turn them loose.",
      meters: { cash: "+l", heat: "+m" },
      result: "By morning your crew has a warehouse full of televisions and the police have a list of names. Some of the names are yours."
    }
  },
  {
    id: "season_the_ballgame",
    title: "Box Seats",
    tags: ["favors", "law"],
    when: { season: "summer", rank: { min: "underboss" } },
    cooldown: 16,
    speaker: "narrator",
    slots: { judge: { person: "townsman" } },
    background: "bg.street",
    text: "Judge {judge} would love your box seats for a ballgame with his grandson. One of your captains is on his docket next month. Giving him the box [[draws heat|brings heat|draws the heat]]. Other seats cost face.",
    left: {
      label: "Find him other seats.",
      meters: { respect: "-m", heat: "-m" },
      result: "You find him seats through a friend of a friend, nowhere near your box. The judge enjoys the game. The case goes badly for your captain."
    },
    right: {
      label: "Give him the box.",
      meters: { loyalty: "+m", heat: "+m" },
      result: "The judge and his grandson sit in your box and eat your hot dogs. Your captain's case is dismissed. A photographer was at the game."
    }
  },
  {
    id: "season_the_fireworks_barge",
    title: "The Fourth",
    tags: ["rituals", "money"],
    when: { season: "summer", rank: { min: "capo" } },
    cooldown: 20,
    speaker: "narrator",
    background: "bg.docks",
    text: "The Fourth of July barge is yours this year, and its fireworks fell off a truck, and some aren't technically fireworks. Setting it all off is a show, and heat. Only the real ones [[costs money|costs cash|costs you money]].",
    left: {
      label: "Set off everything.",
      meters: { respect: "+l", heat: "+m" },
      result: "The show is the loudest in Port Calder history. Windows break in three neighborhoods. The fire marshal wants a word."
    },
    right: {
      label: "Only the real fireworks.",
      meters: { cash: "-m", respect: "+s" },
      result: "You set off only the real ones and sell the rest at a loss. The show is short. The crowd cheers anyway."
    }
  },
  {
    id: "season_the_pool",
    title: "The Swimming Pool",
    tags: ["home", "money"],
    when: { season: "summer", rank: "boss" },
    maxPerRun: 1,
    speaker: "narrator",
    background: "bg.home",
    text: "Your family wants a pool, and a contractor who owes you will build it free. The IRS will notice a free pool, and so will captains without pools. Free [[costs face|costs you face|costs some face]] and [[draws heat|brings heat|draws the heat]]. Full price costs a lot of money.",
    left: {
      label: "Let him build it.",
      meters: { respect: "-m", heat: "+m", loyalty: "-s" },
      result: "The pool goes in for nothing. The captains swim in it on Sundays and talk about how much it must have cost. So does the IRS."
    },
    right: {
      label: "Pay full price.",
      meters: { cash: "-l", heat: "-m" },
      result: "You pay full price, with receipts. The pool is beautiful. Your accountant frames the receipts and hangs them in his office."
    }
  },
  {
    id: "season_summer_job",
    title: "Summer Jobs",
    tags: ["crew", "favors"],
    when: { season: "summer", rank: { min: "capo" } },
    cooldown: 16,
    speaker: "narrator",
    background: "bg.yard",
    text: "Every captain wants a summer job for a nephew. There are [[four|three|five]] no-show jobs left and [[eleven|nine|twelve]] nephews. A hat looks fair, and weak. Picking the useful captains costs the rest.",
    left: {
      label: "Draw names from a hat.",
      meters: { respect: "-m", loyalty: "+s" },
      result: "You draw names from a fedora. It's fair, which makes most captains angry and a few very grateful."
    },
    right: {
      label: "Pick the useful captains.",
      meters: { respect: "+m", loyalty: "-m" },
      result: "The nephews of useful captains get paid to sit all summer. The other captains start being less useful."
    }
  },
  {
    id: "season_the_hurricane",
    title: "The Hurricane",
    tags: ["money", "favors"],
    when: { season: "summer", rank: { min: "underboss" } },
    cooldown: 24,
    speaker: "narrator",
    background: "bg.docks",
    text: "A hurricane takes the roofs off half the waterfront, and you own most of the roofers, trucks, and lumber in town. Fixing it at cost wins the city. Naming your price wins money, and heat.",
    left: {
      label: "Fix it at cost.",
      meters: { cash: "-m", respect: "+l" },
      result: "Your crews fix every roof on the waterfront at cost. The mayor thanks a company with your cousin's name on it, in public."
    },
    right: {
      label: "Name your price.",
      meters: { cash: "+l", heat: "+m", respect: "-m" },
      add: { style_greedy: 1 },
      result: "The price is very high and the work is very slow. A reporter at the Ledger starts a series about roofs."
    }
  },

  // ---- Autumn ----
  {
    id: "season_back_to_school",
    title: "Back to School",
    tags: ["home", "law"],
    when: { season: "autumn", rank: { min: "underboss" } },
    cooldown: 20,
    speaker: "narrator",
    background: "bg.home",
    text: "Your grandson wrote four pages on what his grandparent does for a living. The teacher would like to meet you, and so would her husband, a prosecutor. Charming them [[draws heat|brings heat|draws the heat]]. Skipping it [[costs face|costs you face|costs some face]].",
    left: {
      label: "Charm the teacher.",
      meters: { respect: "+m", heat: "+m" },
      result: "You charm her for an hour and donate a computer lab. The essay gets an A. Her husband opens a file."
    },
    right: {
      label: "Skip the meeting.",
      meters: { respect: "-m", heat: "-s" },
      result: "You send your daughter instead. The essay gets a B. The prosecutor reads it anyway, at dinner, out loud."
    }
  },
  {
    id: "season_election_day",
    title: "Election Day",
    tags: ["favors", "law"],
    when: { season: "autumn", rank: { min: "capo" } },
    cooldown: 16,
    speaker: "narrator",
    background: "bg.street",
    text: "The council race in your ward is close, and the candidate who owes you is [[four hundred|three hundred|five hundred]] votes behind. Inventing a few voters [[draws heat|brings heat|draws the heat]]. Getting out the real vote [[costs money|costs you money|costs cash]].",
    left: {
      label: "Invent a few.",
      meters: { respect: "+m", heat: "+m" },
      result: "Your candidate wins by forty votes, nine of them cast by men buried in Saint Brendan's. The newspaper counts the graves."
    },
    right: {
      label: "Get out the real vote.",
      meters: { cash: "-m", respect: "+s" },
      result: "Buses, sandwiches, and rides for grandmothers. Your candidate loses by twelve votes and thanks you anyway."
    }
  },
  {
    id: "season_the_hunting_trip",
    title: "Deer Season",
    tags: ["crew", "orders"],
    when: { season: "autumn", rank: { min: "underboss" } },
    cooldown: 20,
    speaker: "narrator",
    slots: { capo: { person: "wiseguy" } },
    background: "bg.night",
    text: "{capo} invites you hunting upstate, just the two of you, in a cabin with no phone. He has never hunted, and just bought a very nice rifle. [[Refusing|Saying no|Turning it down]] insults him. Going is a risk, even with a bodyguard.",
    left: {
      label: "Send your regrets.",
      meters: { respect: "-m", loyalty: "-m" },
      result: "You send regrets and a bottle of whiskey. {capo.first} goes alone and shoots nothing. The two of you never mention it again."
    },
    right: {
      label: "Go, but bring a bodyguard.",
      meters: { respect: "+m", heat: "+m" },
      add: { style_violent: 1 },
      result: "You go, with a friend who also has a rifle. It's a tense weekend. Only one of the three of you comes back with a deer."
    }
  },
  {
    id: "season_thanksgiving",
    title: "Thanksgiving",
    tags: ["home", "crew"],
    when: { season: "autumn", rank: { min: "capo" } },
    cooldown: 20,
    speaker: "narrator",
    background: "bg.home",
    text: "Thanksgiving. Your [[family|mother|whole family]] wants you home, and the crew is [[short-handed|short two men|down a driver]] with the envelope due Friday. The turkey goes in at [[six|five|seven]]. Staying home makes the envelope light. Working means they carve without you.",
    left: {
      label: "Stay home all day.",
      meters: { loyalty: "-m", cash: "-m" },
      result: "You carve the turkey and fall asleep in your chair. Friday's envelope is light. Upstairs says nothing, which says a lot."
    },
    right: {
      label: "Work through dinner.",
      meters: { cash: "+m", loyalty: "+s", respect: "-m" },
      result: "You eat cold turkey in a car at midnight. The envelope is full. Your family stops setting a place for you."
    }
  },
  {
    id: "season_the_hearings",
    title: "Senate Hearings",
    tags: ["law", "rituals"],
    when: { season: "autumn", rank: "boss" },
    cooldown: 24,
    speaker: "narrator",
    background: "bg.office",
    text: "A Senate committee is holding televised hearings on Port Calder, with your photograph atop their chart, and wants you to testify. Taking the Fifth looks guilty. Testifying puts your face on every set.",
    left: {
      label: "Take the Fifth.",
      meters: { respect: "-m", heat: "+s" },
      result: "You take the Fifth forty-one times in one afternoon. The senators look stern. The audience at home counts along."
    },
    right: {
      label: "Testify, and charm them.",
      meters: { respect: "+l", heat: "+m" },
      result: "You testify for three hours about your vending company. The senators are charmed. The prosecutors take very good notes."
    }
  },
  {
    id: "season_the_harvest_festival",
    title: "The Grape Festival",
    tags: ["rituals", "money"],
    when: { season: "autumn" },
    cooldown: 20,
    speaker: "narrator",
    background: "bg.street",
    text: "At the Ferry Street grape festival every booth pays somebody, and this year the man collecting is [[new|young and new|a stranger]], and works for the other family. Beating him to it [[brings heat|draws heat|brings the police]]. Letting him [[costs face|costs you face|costs some face]].",
    left: {
      label: "Beat him to the booth money.",
      meters: { cash: "+m", heat: "+m", respect: "+s" },
      result: "Your men collect at dawn, before the band sets up. The other family's man arrives at noon to empty pockets and a lot of smiles."
    },
    right: {
      label: "Let him have it.",
      meters: { respect: "-m", cash: "-s" },
      result: "He collects from every booth. The vendors look at you, and then at him, and then decide whose festival it is."
    }
  },
  {
    id: "season_the_retirement",
    title: "Florida",
    tags: ["home", "orders"],
    when: { season: "autumn", rank: { min: "underboss" }, turn: { min: 60 } },
    cooldown: 24,
    speaker: "narrator",
    background: "bg.home",
    text: "Your doctor says the cold is bad for your heart, and the family has picked out a condo in Florida. Staying [[costs money|costs you money|costs cash]] and loyalty. Leaving [[costs face|costs you face|costs some face]] for good.",
    left: {
      label: "Refuse to retire.",
      meters: { respect: "+s", loyalty: "-m", cash: "-m" },
      result: "You tell them not yet. The condo goes to somebody else. Your doctor writes something on your chart and underlines it."
    },
    right: {
      label: "One more year, then Florida.",
      meters: { loyalty: "+m", respect: "-l" },
      result: "You say one more year. Everybody hears it. Every captain starts acting like it is already over, because for them, it is."
    }
  },
  {
    id: "season_halloween",
    title: "Halloween",
    tags: ["home", "favors"],
    when: { season: "autumn" },
    cooldown: 20,
    speaker: "narrator",
    background: "bg.street",
    text: "On Halloween your block gives out full-size candy bars. A boy comes as a G-man with a [[cardboard|tin]] badge. His father is the agent in the gray car down the block. Being kind [[looks soft|looks weak|reads as soft]]. The door makes a story.",
    left: {
      label: "Give the little G-man two bars.",
      meters: { cash: "-s", respect: "+s" },
      result: "You give him two and admire the badge. Down the block, his father writes something in a notebook and doesn't find it funny."
    },
    right: {
      label: "Shut the door on him.",
      meters: { respect: "-s", heat: "-s" },
      result: "You close the door and turn off the porch light. The whole block hears that you were scared of a seven-year-old."
    }
  },
  {
    id: "season_the_bridge",
    title: "The New Bridge",
    tags: ["money", "rivals"],
    when: { season: "autumn", rank: { min: "underboss" } },
    cooldown: 24,
    speaker: "narrator",
    slots: { rival: { pool: "rival.crew" } },
    background: "bg.docks",
    text: "The new harbor bridge is the biggest contract in thirty years, and {rival} and two other families want in. Bidding is at a restaurant on [[Saturday|Friday|Sunday]]. Splitting it [[costs money|costs cash|costs you money]]. Taking it all starts a war.",
    left: {
      label: "Split it four ways.",
      meters: { cash: "+m", respect: "-m" },
      result: "Four families, four pieces, one bridge. It goes up two years late. Everyone is a little richer and nobody is happy."
    },
    right: {
      label: "Take the whole bridge.",
      meters: { cash: "+l", heat: "+m", loyalty: "-m" },
      result: "The bridge is yours, every bolt. The other families shake your hand at the ribbon cutting and don't let go for a while."
    }
  }
]);
