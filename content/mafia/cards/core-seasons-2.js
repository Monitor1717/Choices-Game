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
    text: "You rented a house at the shore for August. So did three FBI agents, two doors down, who also rented for August. They wave every morning. Your grandchildren wave back.",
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
    text: "Ninety-eight degrees, nine days running. {one} and {two} have stopped arguing over a parking space and started using a tire iron, by a fire hydrant, in daylight.",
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
    text: "The feast committee wants the other family's captain to carry the statue this year. It's the first time in forty years it wouldn't be one of yours. The whole neighborhood will be watching who carries it.",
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
    text: "The power goes out across Port Calder at [[nine|ten|eight]] on a {day} night. [[Every alarm in the city|Every alarm in town|Every burglar alarm|Every alarm on Mercer Street|Every alarm for miles]] is dead. Your crew is calling, all of them at once, asking what you want them to do.",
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
    text: "Judge {judge} would love to see a ballgame from your box seats, with his grandson. He has a case on his docket next month with one of your captains in it. He hasn't mentioned the case.",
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
    text: "Every Fourth of July, a barge full of fireworks goes off over the harbor. This year the barge is yours, and the fireworks fell off a truck in [[Pennsylvania|Ohio|South Carolina]], and some of them aren't technically fireworks.",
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
    text: "Your family wants a swimming pool. A contractor who owes you will build it for nothing. The IRS will notice a pool that cost nothing, and so will the captains who don't have pools.",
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
    text: "Every captain's nephew wants a summer job, and every captain is asking you. There are [[four|three|five]] no-show jobs left on the [[airport|county|sanitation]] payroll and [[eleven|nine|twelve]] nephews.",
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
    text: "A hurricane takes the roofs off half the waterfront. The city needs roofers, trucks, and lumber by Monday. You own most of the roofers, trucks, and lumber in Port Calder.",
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
    text: "Your grandson's new teacher assigned an essay about what his grandparent does for a living. He wrote four pages. The teacher would like to meet you, and so, it turns out, would her husband, who's a prosecutor.",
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
    text: "The council race in your ward is close. The candidate who owes you is [[four hundred|three hundred|five hundred]] votes behind. Your crew knows that many people who could be persuaded, and a few who could be invented.",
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
    text: "{capo} has invited you on a hunting trip upstate, just the two of you, in a cabin with no phone. He has never hunted before. He has recently bought a very nice rifle.",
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
    text: "Thanksgiving. Your [[family|mother|whole family]] wants you home all day. Your crew is [[short-handed|short two men|down a driver]], and the boss expects his envelope on Friday, holiday or no holiday. The turkey goes in at [[six|five|seven]].",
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
    text: "A Senate committee is holding hearings on organized crime in Port Calder, on television, every afternoon. They have a chart with your photograph at the top. They'd like you to testify.",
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
    text: "The grape festival on Ferry Street: [[wine in the gutters|sausage smoke|zeppole grease]], [[a band on a flatbed|a brass band|an accordion on every corner]], and every booth paying somebody. This year the man taking the booth money is [[new|young and new|somebody you've never seen]], and he works for the other family.",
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
    text: "Your doctor says the cold is bad for your heart. Your family has picked out a condo in Florida, near the water, with a view of other people's boats. The family would let you go, with a party.",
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
    text: "On Halloween your block gives out full-size candy bars, because you do. The kids come from [[six|five|eight]] neighborhoods. A boy knocks dressed as a G-man, with a [[little|cardboard|tin]] badge. His father is the agent who sits in the gray car down the block.",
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
    text: "The state is building a new bridge over the harbor, the biggest contract in Port Calder in thirty years. {rival|cap} wants in. So do two other families. The bidding is at a restaurant on [[Saturday|Friday|Sunday|Monday]].",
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
