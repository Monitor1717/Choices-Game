// The Driver's own cards. Overheard secrets, kept as knows_ flags, and the people who
// would pay for them. Three of them form the arc that can end in Wrong Car.
Game.pack("mafia").cards([

  // ---- Arc: Wrong Car ----
  {
    id: "driver_the_gray_sedan",
    title: "The Gray Sedan",
    arc: "driver_wrong_car",
    tags: ["rivals", "crew"],
    when: { origin: "driver", turn: { min: 5 } },
    weight: 34,
    maxPerRun: 1,
    speaker: "deacon",
    background: "bg.street",
    text: "A [[gray|tan|dark green]] sedan has been three cars behind you [[for a week|since Monday|for nine days]]: to the linen plant, to Mass, to the old man's girlfriend's building on [[Kiln Street|Pell Street|Halyard Street]]. Today it parked across from [[the church|the linen plant|the rectory|the funeral home]] and waited.",
    left: {
      label: "Lose it on Dock Road.",
      meters: { respect: "+m", heat: "+s", loyalty: "-s" },
      result: "You lose it in the truck traffic by the piers. The old man sleeps through the whole thing. You never see the sedan again, or not that one."
    },
    right: {
      label: "Tell the old man.",
      meters: { loyalty: "+m", respect: "-s" },
      set: ["arc_wrong_car_told"],
      cast: { deacon: { bond: 1 } },
      result: "{deacon|cap} listens without turning around. “Good,” he says. “You notice things.” He says it like a man writing something down."
    }
  },
  {
    id: "driver_his_coat",
    title: "What Size Coat",
    arc: "driver_wrong_car",
    tags: ["orders", "crew"],
    when: { origin: "driver", flags: { has: ["arc_wrong_car_told"] }, since: { arc_wrong_car_told: { min: 3 } } },
    weight: 65,
    maxPerRun: 1,
    speaker: "deacon",
    background: "bg.night",
    text: "Since you told him about the sedan, the old man takes a different route every day and sometimes a different car. Tonight, at a red light, he asks what size coat you wear. You're about his height.",
    left: {
      label: "Tell him your size.",
      meters: { loyalty: "+m", respect: "-m" },
      set: ["arc_wrong_car_coat"],
      clear: ["arc_wrong_car_told"],
      result: "He nods and looks out the window. “Same as me,” he says. “Huh.” The light turns green and he doesn't say anything else."
    },
    right: {
      label: "Ask why he wants to know.",
      meters: { respect: "+m", loyalty: "-l" },
      clear: ["arc_wrong_car_told"],
      cast: { deacon: { bond: -1 } },
      result: "He laughs and doesn't answer. The next week he rides in the front seat, where he can watch you."
    }
  },
  {
    id: "driver_take_my_car",
    title: "Take My Car",
    arc: "driver_wrong_car",
    tags: ["orders"],
    when: { origin: "driver", flags: { has: ["arc_wrong_car_coat"] }, since: { arc_wrong_car_coat: { min: 3 } } },
    weight: 80,
    maxPerRun: 1,
    speaker: "deacon",
    background: "bg.street",
    text: "{deacon|cap} hands you his keys and his good camel coat. “Take my car home tonight. You work too hard.” He has never let anybody else drive it home. He's getting a ride from {crumbs}.",
    left: {
      label: "Call a cab instead.",
      meters: { loyalty: "-l", respect: "-s" },
      clear: ["arc_wrong_car_coat"],
      result: "You leave the car at the plant with the keys on the seat and the coat folded over them. In the morning both are gone, and so is the warmth in his voice."
    },
    right: {
      label: "Take his car.",
      meters: { loyalty: "+m", heat: "+s" },
      end: "wrong_car",
      result: "The coat fits. The seat is still warm from the old man. You put the key in, and you think, for no reason, about humming."
    }
  },

  // ---- What the driver hears ----
  {
    id: "driver_renzo_asks",
    title: "Does He Mention Me",
    tags: ["crew", "favors"],
    when: { origin: "driver", flags: { has: ["knows_renzo_passed"] }, since: { knows_renzo_passed: { min: 3 } } },
    weight: 24,
    maxPerRun: 1,
    speaker: "renzo",
    background: "bg.bar",
    text: "{renzo} buys [[the round|you a beer|the round at the club]] and then, very casually, asks whether the old man ever mentions him in the car. Good things, bad things. Anything. He has been waiting for his button for [[four|five|six]] years.",
    left: {
      label: "Keep the old man's secrets.",
      meters: { loyalty: "+m", respect: "-s" },
      clear: ["knows_renzo_passed"],
      cast: { renzo: { bond: -1 } },
      result: "{renzo} is passed over in June. He works out who drives the car, and stops saving you a seat."
    },
    right: {
      label: "Tell him he's passed over.",
      meters: { respect: "+m", loyalty: "-l" },
      clear: ["knows_renzo_passed"],
      cast: { renzo: { bond: 1 } },
      result: "{renzo} goes white, then quiet, then busy. By spring he has a second crew no one asked him to start, and you're the only one who knows why."
    }
  },
  {
    id: "driver_the_back_seat",
    title: "The Back Seat",
    tags: ["crew", "rivals"],
    when: { origin: "driver", turn: { min: 3 } },
    weight: 16,
    maxPerRun: 1,
    speaker: "tramontana",
    background: "bg.night",
    text: "{tramontana} rides with the old man to a sit-down. In the back seat they agree on a [[shipment|truckload|cargo]], a pier number, and a Thursday. [[Neither of them lowers his voice.|Neither man lowers his voice.|Nobody lowers his voice.]] You're the driver.",
    left: {
      label: "Remember the pier number.",
      meters: { respect: "+s", heat: "+s" },
      set: ["knows_dock_shipment"],
      result: "Pier eleven, Thursday, after midnight. You write it on the inside of a matchbook later and feel stupid and rich."
    },
    right: {
      label: "Forget what you heard.",
      meters: { loyalty: "+s", respect: "-s" },
      add: { style_quiet: 1 },
      result: "You hum a song you don't know the words to. {tramontana} taps your shoulder on the way out. “Good driver,” he says, as if to a horse."
    }
  },
  {
    id: "driver_the_pier_number",
    title: "Pier Eleven",
    tags: ["money", "rivals"],
    when: { origin: "driver", flags: { has: ["knows_dock_shipment"] }, since: { knows_dock_shipment: { min: 2 } } },
    weight: 24,
    maxPerRun: 1,
    speaker: "buyer",
    slots: { buyer: { person: "wiseguy" } },
    background: "bg.docks",
    text: "{buyer} from a crew out past the airport has heard that the Deacon's driver hears things. He wants to know which pier, which night. He has brought an envelope thick enough to stand up on its own.",
    left: {
      label: "Sell him the pier.",
      meters: { cash: "+l", loyalty: "-m", heat: "+m" },
      clear: ["knows_dock_shipment"],
      add: { style_greedy: 1 },
      result: "Thursday, pier eleven, a truck goes missing. {deacon|cap} and {tramontana} spend a month blaming each other. You buy a new radio."
    },
    right: {
      label: "Refuse. Play dumb.",
      meters: { loyalty: "+m", respect: "-s" },
      clear: ["knows_dock_shipment"],
      result: "{buyer.first} takes the envelope back and tucks it away slowly. “Everybody has a number,” he says. “I'll ask you again.”"
    }
  },
  {
    id: "driver_license_and_registration",
    title: "License and Registration",
    tags: ["law"],
    when: { origin: "driver" },
    weight: 16,
    speaker: "okoro",
    background: "bg.street",
    text: "A patrol car pulls you over on [[Dock Road|the bridge|Kiln Street]] with the back seat empty. The officer stays in the car. {okoro} gets out of the other one, leans on your window, and says, “[[Drivers hear things|Drivers hear everything|You hear things, up front]].” She holds out [[a card|a card|a business card]].",
    left: {
      label: "Hand it back.",
      meters: { heat: "+m", loyalty: "+s", respect: "+s" },
      cast: { okoro: { bond: -1 } },
      result: "She takes it back and writes you a ticket for a taillight that works. You frame the ticket. The old man thinks it's very funny."
    },
    right: {
      label: "Take the card.",
      meters: { heat: "-l", loyalty: "-m" },
      schedule: [{ card: "csq_okoro_calls", in: [4, 10], chance: 0.7 }],
      cast: { okoro: { bond: 1 } },
      result: "You put it in your shoe. It burns through the sole all week. You don't call. You also don't throw it out."
    }
  },
  {
    id: "driver_six_hours",
    title: "Six Hours",
    tags: ["crew"],
    when: { origin: "driver" },
    weight: 16,
    speaker: "narrator",
    slots: { bar: { pool: "bar" } },
    background: "bg.night",
    text: "The old man goes into {bar} at [[eight|seven|nine]] for a quick drink. At midnight he's still in there. You haven't eaten since breakfast, and the place across the street makes a sandwich you can smell from the car.",
    left: {
      label: "Wait in the car.",
      meters: { loyalty: "+s", respect: "-s" },
      result: "He comes out at two in the morning and asks why you look so tired. You say you aren't. He gives you a fifty for the lie, and it's a good one."
    },
    right: {
      label: "Run for the sandwich.",
      meters: { loyalty: "-m", respect: "+s", cash: "-s" },
      result: "You're gone eleven minutes. That's when he comes out. He waits for you in the rain with a look on his face you'll see again."
    }
  },
  {
    id: "driver_the_back_seat_stain",
    title: "The Upholstery",
    tags: ["law", "orders"],
    when: { origin: "driver" },
    weight: 16,
    speaker: "narrator",
    background: "bg.street",
    text: "Somebody rode in the back seat last night who wasn't the Deacon, and left some of himself on the [[upholstery|leather|floor mats]]. [[Nobody tells you anything.|Nobody says a word.|Nobody tells you who.]] The car is due at [[church|a funeral|a christening]] at nine.",
    left: {
      label: "Have the seat replaced.",
      meters: { cash: "-m", heat: "-m" },
      result: "A man on Kiln Street replaces it, no questions, at a price with questions in it."
    },
    right: {
      label: "Scrub it yourself.",
      meters: { loyalty: "+s", heat: "+s" },
      result: "You scrub until six. The old man sits on it at nine and says the car smells like a hospital. You agree that it does."
    }
  },
  {
    id: "driver_what_did_he_say",
    title: "What Did He Say",
    tags: ["crew", "favors"],
    when: { origin: "driver", turn: { min: 4 } },
    weight: 16,
    cooldown: 16,
    speaker: "crumbs",
    background: "bg.bakery",
    text: "{crumbs} buys you a [[coffee|coffee and a pastry|coffee, with cream]], which has never happened, and asks what the old man has been saying about him in the car. Lately. In general. He has his hand on your [[shoulder|shoulder|arm]] the whole time[[| he asks| you talk]].",
    left: {
      label: "Tell him something nice.",
      meters: { loyalty: "+s", respect: "-m" },
      cast: { crumbs: { bond: 1 } },
      result: "You make something up about his cannoli. He believes it completely. He tells the old man you said so, which the old man doesn't believe at all."
    },
    right: {
      label: "Tell him nothing.",
      meters: { respect: "+m", loyalty: "-s" },
      cast: { crumbs: { bond: -1 } },
      result: "{crumbs} takes his hand off your shoulder and finishes your coffee himself."
    }
  },
  {
    id: "driver_the_long_way",
    title: "The Long Way",
    tags: ["money", "favors"],
    when: { origin: "driver", turn: { min: 6 } },
    weight: 16,
    speaker: "narrator",
    background: "bg.street",
    text: "The old man is asleep in the back by [[noon|eleven|lunch]] most days now. A florist on [[Ferry Street|Mercer Street|Kiln Street]] will pay you to park outside his shop for an hour every Tuesday, so people can see whose car it is[[|, and think twice|, and pay on time]].",
    left: {
      label: "Park outside the florist.",
      meters: { cash: "+m", loyalty: "-m" },
      result: "Every Tuesday, one hour, engine running. The florist's rivals close one by one. The old man wakes up once, smells roses, and goes back to sleep."
    },
    right: {
      label: "Keep to the route.",
      meters: { loyalty: "+s", cash: "-s" },
      result: "You keep to the route, as you were told. The florist sends the old man an arrangement, with a card that thanks you by name."
    }
  },

// ---- More of the deck (Milestone 5: 20 cards per origin) ----
  {
    id: "driver_the_wash",
    title: "The Car Wash",
    tags: ["crew", "orders"],
    when: { origin: "driver", cast: { deacon: { status: "active" } } },
    weight: 12,
    cooldown: 16,
    speaker: "narrator",
    background: "bg.yard",
    text: "{deacon|cap} wants the car washed by hand every morning, inside and out, before [[seven|six-thirty|seven sharp]]. This morning, [[under the passenger seat|in the back seat crease|under the floor mat]], you find a woman's [[earring|pearl earring|gold earring]]. His wife wears clip-ons. This isn't a clip-on.",
    left: {
      label: "Leave it out in plain sight.",
      meters: { respect: "+s", loyalty: "-m" },
      result: "You leave it on the passenger seat, where he'll see it. He sees it. He says nothing, and tips you twenty dollars, and watches you in the mirror."
    },
    right: {
      label: "Pocket it. Protect him.",
      meters: { loyalty: "+m", respect: "-s" },
      result: "You put it in your pocket and later in the river. {deacon|cap} never mentions it. Neither does his wife, who rides in the back on Sundays."
    }
  },
  {
    id: "driver_the_shortcut",
    title: "The Shortcut",
    tags: ["rivals", "orders"],
    when: { origin: "driver", cast: { deacon: { status: "active" } }, turn: { min: 6 } },
    weight: 12,
    cooldown: 18,
    speaker: "narrator",
    slots: { rival: { pool: "rival.crew" } },
    background: "bg.street",
    text: "The fastest way to the linen plant runs through blocks that belong to {rival}. You're [[late|ten minutes late|very late|late again]], and the old man hates being late. He also hates being shot at.",
    left: {
      label: "Take the shortcut.",
      meters: { respect: "+m", heat: "+s" },
      result: "You take it. Nobody shoots. Three men on a stoop watch you go by and write down the plate. You're only four minutes late."
    },
    right: {
      label: "Take the long way.",
      meters: { loyalty: "-m", respect: "-s" },
      result: "You take the long way. The old man is twenty minutes late and tells everybody it was the driver's fault, which it was, and wasn't."
    }
  },
  {
    id: "driver_the_engine",
    title: "Under the Hood",
    tags: ["law", "crew"],
    when: { origin: "driver", turn: { min: 10 } },
    weight: 12,
    maxPerRun: 1,
    speaker: "mechanic",
    slots: { mechanic: { person: "townsman" } },
    background: "bg.yard",
    text: "{mechanic}, who services the Deacon's car, says somebody has been under the hood who wasn't him. Nothing is missing. Something might be extra. He'd rather not look too closely, for the price.",
    left: {
      label: "Pay him to look.",
      meters: { cash: "-s", heat: "-s" },
      result: "He looks. It's a fuel line, loose, which could be nothing. You start checking the car yourself every morning, with a flashlight."
    },
    right: {
      label: "Get a new mechanic.",
      meters: { cash: "-s", loyalty: "-s" },
      result: "You switch to a garage across town. {mechanic.first} is insulted. He tells everybody on Kiln Street you think he's a rat, which helps nobody."
    }
  },
  {
    id: "driver_the_girlfriend",
    title: "Kiln Street",
    tags: ["home", "favors"],
    when: { origin: "driver", cast: { deacon: { status: "active" } }, turn: { min: 8 } },
    weight: 12,
    maxPerRun: 1,
    speaker: "girlfriend",
    slots: { girlfriend: { pool: "name.town.f" } },
    background: "bg.street",
    text: "{girlfriend}, the old man's friend on Kiln Street, gets in the front seat while he's upstairs and asks you to drive her to the doctor on Tuesday. She doesn't want him to know. She won't say why.",
    left: {
      label: "Drive her.",
      meters: { loyalty: "-m", heat: "+s" },
      result: "You drive her Tuesday and wait outside for two hours. She comes out with a folder and doesn't cry until she's in the car."
    },
    right: {
      label: "Refuse. Tell her to ask him.",
      meters: { respect: "-m", cash: "-s" },
      result: "You say you only drive for him. She nods and gets out. On Tuesday she takes the bus, and you see her at the stop when you drive past."
    }
  },
  {
    id: "driver_the_new_car",
    title: "The New Car",
    tags: ["money", "crew"],
    when: { origin: "driver", cast: { deacon: { status: "active" } } },
    weight: 12,
    maxPerRun: 1,
    speaker: "deacon",
    background: "bg.yard",
    text: "{deacon|cap} is buying a new car and wants your opinion. The dealer is [[a cousin|a nephew|a brother-in-law]] of {crumbs}, the price is a family price, and the old car, he says, can be yours. It has [[two hundred thousand|a hundred and ninety thousand|two hundred and ten thousand]] miles and a trunk you have cleaned.",
    left: {
      label: "Take the old car.",
      meters: { cash: "+m", heat: "+s" },
      result: "You take it. It runs beautifully. Every cop in Port Calder knows the plate, and they all pull you over once, just to see who's driving."
    },
    right: {
      label: "Take it. Sell it for parts.",
      meters: { cash: "+m", loyalty: "-s" },
      result: "You have it crushed and sell what's left. {deacon|cap} hears and says that was the smartest thing anybody has done with a gift of his."
    }
  },
  {
    id: "driver_the_hospital",
    title: "Visiting Hours",
    tags: ["home", "orders"],
    when: { origin: "driver", flags: { has: ["arc_deacon_health"] }, cast: { deacon: { status: "active" } } },
    weight: 16,
    maxPerRun: 1,
    speaker: "narrator",
    background: "bg.church",
    text: "The old man is in Saint Brendan's for three nights, under another name. Somebody has to sit in the hall and watch the door. Everybody assumes it will be you. Nobody asked.",
    left: {
      label: "Sit in the hall.",
      meters: { loyalty: "+m", cash: "-s" },
      cast: { deacon: { bond: 1 } },
      result: "You sit in the hall for three nights on a plastic chair. On the third night he calls you in and tells you a story about his father."
    },
    right: {
      label: "Send a soldier.",
      meters: { loyalty: "-m", respect: "+s" },
      result: "You send a soldier and go home to sleep. The soldier falls asleep too. Nothing happens, which the old man takes personally anyway."
    }
  },
  {
    id: "driver_the_ticket",
    title: "Parking Ticket",
    tags: ["law", "crew"],
    when: { origin: "driver" },
    weight: 12,
    cooldown: 20,
    speaker: "narrator",
    background: "bg.street",
    text: "[[Forty|Thirty-two|Fifty]] parking tickets, all in your name, all outside places where the old man had meetings. A clerk at City Hall has started [[a folder|a file|a manila folder]]. Someone has asked the clerk for a copy.",
    left: {
      label: "Pay them all.",
      meters: { cash: "-s", heat: "-s" },
      result: "You pay them all, in cash, at the window. The clerk closes the folder. The person who asked for a copy already has one."
    },
    right: {
      label: "Get them fixed. Use pull.",
      meters: { heat: "+s", loyalty: "+m" },
      result: "A captain who knows a councilman makes them disappear. The folder disappears too. The councilman now knows exactly where the old man meets."
    }
  }
]);
