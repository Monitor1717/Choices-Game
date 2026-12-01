// Short cards that allow twists (DESIGN.md 20.3). Each keeps its own text to 160
// characters so a twist line fits after it, and puts the restrained choice on the
// left and the forceful choice on the right.
Game.pack("mafia").cards([

  // ---- collections ----
  {
    id: "short_the_florist",
    title: "Roses Are Up",
    tags: ["collections"],
    twists: true,
    weight: 8,
    speaker: "owner",
    slots: { owner: { person: "civilian" } },
    background: "bg.street",
    text: "{owner} at the flower stall says roses went up, so the envelope went down. {owner.he|cap} hands you a rose to make up the difference.",
    left: {
      label: "Take the rose.",
      meters: { cash: "-s", respect: "-s" },
      result: "You walk the rest of the route holding a rose. Three people ask who it's for."
    },
    right: {
      label: "Take the stall's whole bucket.",
      meters: { cash: "+s", respect: "+m", heat: "+s" },
      result: "You carry the bucket back to the bakery. {crumbs} puts roses on every table and charges for them."
    }
  },
  {
    id: "short_the_dentist",
    title: "Open Wide",
    tags: ["collections", "money"],
    twists: true,
    weight: 8,
    speaker: "narrator",
    background: "bg.office",
    text: "The dentist on [[Ferry Street|Mercer Street|Kiln Street]] owes the book [[two thousand|eighteen hundred|three grand]] and [[offers to pay it|wants to pay it|offers to settle up|would like to pay]] in fillings. You have a molar that has been talking to you [[all winter|since Easter|for a month]].",
    left: {
      label: "Take the fillings.",
      meters: { cash: "-m", loyalty: "+s" },
      result: "Four fillings and a cleaning. The book is short, and your mouth has never been better."
    },
    right: {
      label: "Take the cash. Then the chair.",
      meters: { cash: "+m", respect: "+s", heat: "+s" },
      result: "He pays in cash, shaking, and then does the molar anyway. He doesn't use quite enough numbing."
    }
  },
  {
    id: "short_the_bartender",
    title: "On the House",
    tags: ["collections", "crew"],
    twists: true,
    weight: 8,
    speaker: "narrator",
    slots: { bar: { pool: "bar" } },
    background: "bg.bar",
    text: "The bartender at {bar} has been pouring the crew free drinks and calling it the envelope. The crew drinks [[a lot|plenty|freely]]. The math doesn't work.",
    left: {
      label: "Let the crew drink.",
      meters: { loyalty: "+m", cash: "-m" },
      result: "The crew drinks the envelope every Friday and loves you for it. {crumbs} asks where the envelope went."
    },
    right: {
      label: "Cash from now on.",
      meters: { cash: "+m", loyalty: "-m" },
      result: "The bartender pays in cash. The crew pays for its own drinks and remembers who made it happen."
    }
  },

  // ---- scores ----
  {
    id: "short_the_cigarettes",
    title: "Forty Cases",
    tags: ["scores"],
    twists: true,
    weight: 8,
    speaker: "narrator",
    background: "bg.docks",
    text: "Forty cases of [[cigarettes|Canadian cigarettes|menthols]] are sitting in a container at [[the docks|pier six|the rail yard]] with the seal already cut. Somebody cut it for [[somebody|someone|a reason]]. Maybe you.",
    left: {
      label: "Walk past.",
      meters: { cash: "-s", heat: "-m" },
      result: "You walk past. On Tuesday the container is empty, and somebody on [[Halyard Street|Kiln Street|Pell Street]] has new [[shoes|tires|teeth]]."
    },
    right: {
      label: "Back a truck up.",
      meters: { cash: "+l", heat: "+m" },
      schedule: [{ card: "csq_the_crane_operator", in: [3, 8], chance: 0.5 }],
      result: "Forty cases in eleven minutes. A crane operator watches the whole thing and goes back to his [[sandwich|thermos|newspaper]]."
    }
  },
  {
    id: "short_the_coin_room",
    title: "The Coin Room",
    tags: ["scores", "law"],
    twists: true,
    weight: 8,
    speaker: "narrator",
    background: "bg.night",
    text: "[[The parking authority|The city parking office|The meter department]] counts its meter coins in a room with [[one guard|one old guard|one bored guard]] and [[a radio|a transistor radio|a radio and a sandwich]]. The guard listens to the ballgame [[very loudly|at full volume|with the door open|all afternoon]].",
    left: {
      label: "Pass. Not worth it.",
      meters: { respect: "-s", heat: "-m" },
      result: "You let it go. Somebody else takes it and then has to spend nine thousand dollars in quarters."
    },
    right: {
      label: "Rob it during the ballgame.",
      meters: { cash: "+m", heat: "+m" },
      result: "You take it during the seventh. It weighs more than you thought money could. You roll quarters for a month."
    }
  },

  // ---- disputes ----
  {
    id: "short_the_fender",
    title: "A Small Dent",
    tags: ["disputes"],
    twists: true,
    weight: 8,
    speaker: "other",
    slots: { other: { person: "wiseguy" } },
    background: "bg.street",
    text: "{other} backed into your car outside the bakery and is now explaining, at length, that your car was parked aggressively.",
    left: {
      label: "Let him pay for it.",
      meters: { respect: "-s", cash: "+s" },
      result: "He pays for the dent and tells people you were very understanding. It doesn't sound like a compliment."
    },
    right: {
      label: "Ram his car back.",
      meters: { respect: "+m", heat: "+s", loyalty: "-s" },
      result: "You back into his, twice, very carefully. The bakery comes out to watch. {crumbs} sells coffee."
    }
  },
  {
    id: "short_the_card_cheat",
    title: "A Card Up There",
    tags: ["disputes", "vice"],
    twists: true,
    weight: 8,
    speaker: "narrator",
    background: "bg.booth",
    slots: { day: { pool: "day" } },
    text: "A man at your {day} game has a card up his sleeve. You know it, he knows it, and the [[man|dentist|butcher]] he's beating doesn't know it [[yet|so far|yet, or ever|yet, quite|yet, at least]].",
    left: {
      label: "Take him outside. Quietly.",
      meters: { respect: "+s", cash: "-s" },
      result: "You walk him out and give back what he won. Nobody at the table finds out. That's the point, and also the problem."
    },
    right: {
      label: "Shake out his sleeve.",
      meters: { respect: "+m", heat: "+s", loyalty: "-s" },
      add: { style_violent: 1 },
      result: "You shake it out over the table. Three aces fall out. He leaves the game without the arm working right."
    }
  },

  // ---- orders ----
  {
    id: "short_the_package",
    title: "Don't Open It",
    tags: ["orders"],
    twists: true,
    weight: 8,
    speaker: "crumbs",
    background: "bg.bakery",
    text: "{crumbs} gives you a [[shoebox|hatbox|cake box]] tied with string and an address in [[the Flats|the Heights|Quarry Hill]]. “Don't open it,” he says. The box is [[warm|heavier than it looks|damp]].",
    left: {
      label: "Deliver it. Don't ask.",
      meters: { loyalty: "+m", heat: "+s" },
      result: "You deliver it to a woman who says thank you and closes the door. You never find out. You wonder for years."
    },
    right: {
      label: "Open it in the car.",
      meters: { respect: "+s", loyalty: "-m" },
      result: "It's a lasagna. It's still warm. You tie the string back badly, and the woman notices."
    }
  },
  {
    id: "short_the_wake_up",
    title: "Four in the Morning",
    tags: ["orders", "crew"],
    twists: true,
    weight: 8,
    speaker: "crumbs",
    background: "bg.night",
    text: "{crumbs} calls at [[four|three|five]] in the morning. A man needs a ride from [[the hospital|a vet's office|a dentist's office]], [[and no questions|no questions asked|and no talking|and no questions, please]]. He has [[a towel|a dish towel|somebody's shirt]] around his hand.",
    left: {
      label: "Drive him. Ask nothing.",
      meters: { loyalty: "+m", heat: "+s" },
      result: "You drive him to the Flats. He bleeds on your seat and apologizes for it. Nobody ever explains."
    },
    right: {
      label: "Refuse. Get him a cab.",
      meters: { loyalty: "-m", respect: "+s" },
      result: "You go back to sleep. The cab driver talks to a detective the next morning. {crumbs} remembers it was you."
    }
  },

  // ---- crew ----
  {
    id: "short_the_birthday",
    title: "Thirty-Nine Again",
    tags: ["crew"],
    twists: true,
    weight: 8,
    speaker: "narrator",
    background: "bg.bakery",
    text: "It's {crumbs}'s birthday. He has been [[thirty-nine for six years|forty for five years|thirty-nine since you met him]]. The crew has bought [[a cake|a cannoli cake|a rum cake]] and needs [[someone|somebody|a volunteer]] to carry it in.",
    left: {
      label: "Carry the cake.",
      meters: { loyalty: "+m", respect: "-s" },
      result: "You carry it in singing. {crumbs} cries a little. He also remembers the voice you sang in."
    },
    right: {
      label: "Give a cash gift instead.",
      meters: { loyalty: "+s", cash: "-m" },
      result: "You give him an envelope, which he prefers to cake. He counts it at the table. Everybody watches him count."
    }
  },
  {
    id: "short_the_new_kid",
    title: "Your Old Job",
    tags: ["crew"],
    twists: true,
    weight: 8,
    speaker: "kid",
    slots: { kid: { person: "kid" } },
    background: "bg.bakery",
    text: "{kid} has your old job holding the door and is doing it badly. He holds it for everybody, including a meter maid.",
    left: {
      label: "Show him how.",
      meters: { loyalty: "+s", respect: "-s" },
      result: "You spend an afternoon showing him which people get the door. He learns most of them. He thanks you every morning now."
    },
    right: {
      label: "Let him learn the hard way.",
      meters: { respect: "+s", loyalty: "-s" },
      result: "{crumbs} teaches him the hard way, in the alley. He holds the door perfectly after that, and never looks at you."
    }
  },

  // ---- home ----
  {
    id: "short_the_neighbor",
    title: "The Neighbor's Dog",
    tags: ["home"],
    twists: true,
    weight: 8,
    speaker: "narrator",
    background: "bg.home",
    text: "[[Your neighbor's dog|The dog next door|The upstairs dog]] barks every night from [[eleven until two|midnight until four|ten until three]]. [[The neighbor|Its owner|The owner]] says that's your problem. The neighbor doesn't know what you do.",
    left: {
      label: "Buy earplugs.",
      meters: { respect: "-s", cash: "-s" },
      result: "Earplugs work, mostly. You hear the dog anyway, in your sleep, for a year."
    },
    right: {
      label: "Threaten the neighbor.",
      meters: { respect: "+s", heat: "+s" },
      result: "The neighbor moves the dog inside. Then he moves himself, to [[Florida|Ohio|his sister's]]. The new neighbors are very quiet."
    }
  },
  {
    id: "short_the_furnace",
    title: "The Furnace",
    tags: ["home", "money"],
    twists: true,
    weight: 8,
    speaker: "narrator",
    background: "bg.home",
    text: "The furnace dies in [[January|February|the first cold snap]]. The repairman wants [[eleven hundred|nine hundred|twelve hundred]], [[cash|cash only|in cash|cash, up front]], and says the part is coming from [[Ohio|Buffalo|the factory]], slowly.",
    left: {
      label: "Pay the man.",
      meters: { cash: "-m", heat: "-s" },
      result: "You pay, and the house is warm by Thursday. The repairman writes you a receipt, which nobody in your life has ever done."
    },
    right: {
      label: "Get a stolen part.",
      meters: { cash: "-s", heat: "+s", respect: "+s" },
      result: "A friend of a friend finds a furnace, the whole thing, still in plastic. You don't ask what building it was meant for."
    }
  },

  // ---- law ----
  {
    id: "short_the_parking_tickets",
    title: "Forty-One Tickets",
    tags: ["law"],
    twists: true,
    weight: 8,
    speaker: "narrator",
    slots: { day: { pool: "day" } },
    background: "bg.precinct",
    text: "Your car has [[forty-one|thirty-eight|fifty-two]] unpaid parking tickets. [[A city marshal|A marshal|A city marshal in a parka]] has put a boot on it outside the bakery, [[in front of everyone|at lunch hour|on a {day}]].",
    left: {
      label: "Pay every ticket.",
      meters: { cash: "-m", heat: "-s" },
      result: "You pay at a window downtown, behind a nun. The clerk stamps each ticket separately. It takes the afternoon."
    },
    right: {
      label: "Rip the boot off.",
      meters: { respect: "+m", heat: "+s" },
      result: "You take the boot off with a hacksaw and leave it on the marshal's car. The bakery applauds."
    }
  },
  {
    id: "short_the_subpoena",
    title: "Served",
    tags: ["law"],
    twists: true,
    weight: 8,
    speaker: "narrator",
    background: "bg.street",
    text: "A process server in a [[good|tan|wet]] raincoat is waiting outside your [[building|mother's building|club]] with [[an envelope|a fat envelope|a long envelope|a brown envelope]] with your name on it. He has a very [[patient|kind|forgettable]] face.",
    left: {
      label: "Accept the subpoena.",
      meters: { heat: "-s", respect: "-s" },
      result: "You take it. It's a subpoena for a case about somebody else. Your lawyer says that's how they start."
    },
    right: {
      label: "Dodge it. Hide a month.",
      meters: { heat: "+m", loyalty: "+s" },
      result: "You use the back door until spring. The process server waits, patiently, and serves your mother instead."
    }
  },

  // ---- vice ----
  {
    id: "short_the_horse",
    title: "A Sure Thing",
    tags: ["vice", "money"],
    twists: true,
    weight: 8,
    speaker: "narrator",
    background: "bg.booth",
    text: "[[A trainer|A groom|A jockey's agent]] at the track says a horse called [[Second Mortgage|Alimony Pending|Father's Pension]] will win [[the fourth|the sixth|the second race]] tomorrow. He says it's fixed. He says this to [[everyone|everyone|anyone]].",
    left: {
      label: "Bet a little.",
      meters: { cash: "-s", loyalty: "+s" },
      result: "The horse finishes third. You lose a little. Everybody you know loses more, and you buy the drinks."
    },
    right: {
      label: "Bet a month's money.",
      meters: { cash: "+l", respect: "-m" },
      result: "The horse wins by a nose. Nobody believes you didn't know. The state racing board doesn't believe it either."
    }
  },
  {
    id: "short_the_after_hours",
    title: "Last Call",
    tags: ["vice"],
    twists: true,
    weight: 8,
    speaker: "narrator",
    slots: { bar: { pool: "bar" } },
    background: "bg.bar",
    text: "{bar} wants to stay open after hours and sell [[the good bottles|the top shelf|the good scotch]] to people who should go home. They want you to stand at the door.",
    left: {
      label: "Turn the bar down.",
      meters: { cash: "-s", heat: "-m" },
      result: "You say no. They find somebody else for the door. He's bigger than you and worse at it."
    },
    right: {
      label: "Stand at the door.",
      meters: { cash: "+m", heat: "+m" },
      result: "You stand at the door until five, every Saturday. The money is good. The people aren't."
    }
  },

  // ---- rivals ----
  {
    id: "short_the_new_bakery",
    title: "The Other Bakery",
    tags: ["rivals"],
    twists: true,
    weight: 8,
    speaker: "narrator",
    background: "bg.street",
    text: "Somebody has opened a [[bakery|pastry shop|bakery and café]] [[two blocks|three blocks|a block]] from {crumbs}'s, and it's better. He's taking it personally. So are the [[cannoli|sfogliatelle|zeppole]].",
    left: {
      label: "Scout it. Report back.",
      meters: { loyalty: "+s", cash: "-s" },
      result: "It's very good. You tell {crumbs} it's dry. He's so happy that he gives you a raise."
    },
    right: {
      label: "Close it down.",
      meters: { respect: "+m", heat: "+s", loyalty: "+s" },
      add: { style_violent: 1 },
      result: "The new bakery has a small fire in the back. Nobody is hurt. The neighborhood goes back to the old pastry, sadly."
    }
  },
  {
    id: "short_the_poacher",
    title: "Your Pickups",
    tags: ["rivals", "collections"],
    twists: true,
    weight: 8,
    speaker: "narrator",
    slots: { rival: { pool: "rival.crew" } },
    background: "bg.street",
    text: "[[Two|Three]] of your shops say they already paid this week, to {rival}. The shops look [[embarrassed for you|sorry for you|embarrassed|apologetic]].",
    left: {
      label: "Tell {crumbs}.",
      meters: { loyalty: "+m", respect: "-m" },
      result: "{crumbs} takes it upstairs. It gets fixed above your head. Your shops know it got fixed above your head."
    },
    right: {
      label: "Collect it back yourself.",
      meters: { respect: "+m", heat: "+s" },
      add: { style_violent: 1 },
      result: "You collect it back from them, with interest, on their own corner. The shops are less embarrassed for you."
    }
  },

  // ---- favors ----
  {
    id: "short_the_school",
    title: "A Better School",
    tags: ["favors"],
    twists: true,
    weight: 8,
    speaker: "narrator",
    background: "bg.church",
    text: "A [[widow|mother|grandmother]] from the parish wants her son in [[the good Catholic school|Saint Brendan's school|the Jesuit school]]. There's a [[waiting list|long waiting list|list, and a fee]]. The monsignor owes the family a favor.",
    left: {
      label: "Ask the monsignor.",
      meters: { loyalty: "-s", respect: "+m" },
      schedule: [{ card: "csq_the_monsignor_asks", in: [5, 12], chance: 0.7, note: "The monsignor got the boy in. He'll want a favor back." }],
      result: "The boy starts in September. The monsignor asks the family for a favor in October. It's a large one."
    },
    right: {
      label: "Pay the tuition yourself.",
      meters: { cash: "-m", respect: "+s" },
      add: { style_generous: 1 },
      result: "You pay, and the boy gets in like anyone else, which costs more. The boy's family lights a candle for you every Sunday."
    }
  },
  {
    id: "short_the_license",
    title: "A Liquor License",
    tags: ["favors", "money"],
    twists: true,
    weight: 8,
    speaker: "narrator",
    background: "bg.office",
    text: "A cousin of a cousin wants a liquor license for a [[restaurant|bar and grill|steakhouse]] on [[Ferry Street|Mercer Street|Gantry Street]]. [[The city clerk|The deputy clerk|The man at City Hall]] who issues them [[likes to fish|loves to fish|lives to fish|fishes a lot]].",
    left: {
      label: "Let it go through the city.",
      meters: { loyalty: "-s", heat: "-s" },
      result: "It goes through the city. It takes eight months. The cousin's cousin tells everyone you were no help."
    },
    right: {
      label: "Take the clerk fishing.",
      meters: { cash: "-s", loyalty: "+m", heat: "+s" },
      result: "You catch nothing and the clerk catches a license fee. The restaurant opens in three weeks."
    }
  },

  // ---- money ----
  {
    id: "short_the_car_wash",
    title: "Clean Money",
    tags: ["money"],
    twists: true,
    weight: 8,
    speaker: "narrator",
    background: "bg.street",
    text: "A car wash on [[Dock Road|Pell Street|Gantry Street]] is for sale, [[cheap|for a song|with the hoses]]. A car wash takes cash, and nobody counts the [[cars|vans|trucks]]. Nobody ever counts the cars.",
    left: {
      label: "Pass on the car wash.",
      meters: { cash: "-s", heat: "-s" },
      result: "Somebody else buys it. Every car in the neighborhood is very clean, and so is their money."
    },
    right: {
      label: "Buy it.",
      meters: { cash: "+m", heat: "+s" },
      result: "You buy it. The car wash has its best year ever, in the rain. An accountant from the state takes an interest in the weather."
    }
  },
  {
    id: "short_the_savings_bond",
    title: "Under the Mattress",
    tags: ["money", "home"],
    twists: true,
    weight: 8,
    speaker: "narrator",
    background: "bg.home",
    slots: { sum: { pool: "sum", tags: ["big"] } },
    text: "There's {sum} in [[your mattress|a coffee can|the freezer]] and [[a man|a nice man|a young man in a bow tie]] at the bank who says it [[could be earning|ought to be earning|should be earning]] four percent.",
    left: {
      label: "Leave it where it is.",
      meters: { cash: "-s", heat: "-s" },
      result: "It earns nothing. It also asks nothing. You sleep on it fine."
    },
    right: {
      label: "Put it in the bank.",
      meters: { cash: "+m", heat: "+s" },
      result: "It earns four percent. The bank also files a form about you, which earns somebody else a promotion."
    }
  },

  // ---- rituals ----
  {
    id: "short_the_feast",
    title: "The Feast",
    tags: ["rituals"],
    twists: true,
    weight: 8,
    speaker: "narrator",
    background: "bg.church",
    slots: { day: { pool: "day" } },
    text: "The feast of the patron saint is {day}. The crew carries [[the statue|the saint|the statue, as always|the big statue|the saint again]]. People pin [[money|dollars|twenties]] to it as it goes by.",
    left: {
      label: "Carry the statue.",
      meters: { loyalty: "+m", cash: "-s" },
      result: "You carry it for six blocks in the heat. People pin dollars to the saint and look at you while they do it."
    },
    right: {
      label: "Skim the pinned money.",
      meters: { cash: "+m", loyalty: "-m" },
      add: { style_greedy: 1 },
      result: "The church gets most of it. The saint doesn't complain. The monsignor counts a second time and frowns."
    }
  }
]);
