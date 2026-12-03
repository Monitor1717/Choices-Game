// The Street Kid's own cards. Corner work, being tested by everyone, nothing to fall
// back on. Three of them form the arc that can end in Somebody's Example.
Game.pack("mafia").cards([

  // ---- Arc: Somebody's Example ----
  {
    id: "street_kid_air_tax",
    title: "The Air Tax",
    arc: "street_kid_example",
    tags: ["crew", "rivals"],
    when: { origin: "street_kid", turn: { min: 4 } },
    weight: 50,
    maxPerRun: 1,
    speaker: "mazzeo",
    background: "bg.bakery",
    text: "{mazzeo} says half of anything you make on [[Mercer Street|Gantry Street|Ferry Street]] is his, for the air. He says it loudly at [[the bakery counter|the lunch counter|the deli counter]]. Paying him costs money and face. Going to {crumbs} costs loyalty.",
    left: {
      label: "Pay him.",
      meters: { cash: "-m", respect: "-m" },
      result: "[[He counts it against the light, like you printed it yourself.|He counts it twice and pockets it without looking at you.|He counts it slowly, licking his thumb, so everyone can watch.]]"
    },
    right: {
      label: "Send him to {crumbs}.",
      meters: { respect: "+l", loyalty: "-s" },
      set: ["arc_example_refused"],
      cast: { mazzeo: { bond: -1 } },
      result: "He laughs, and keeps laughing a little too long. [[Everyone at the counter finds something to read.|The counterman suddenly needs something from the back.|Nobody at the counter looks up from their coffee.]]"
    }
  },
  {
    id: "street_kid_the_slap",
    title: "The Slap",
    arc: "street_kid_example",
    tags: ["disputes", "crew"],
    when: { origin: "street_kid", flags: { has: ["arc_example_refused"] }, since: { arc_example_refused: { min: 3 } } },
    weight: 70,
    maxPerRun: 1,
    speaker: "mazzeo",
    slots: { bar: { pool: "bar" } },
    background: "bg.night",
    text: "{mazzeo} slaps you outside {bar}, open hand, [[the way you'd correct a dog|like correcting a dog]], with the corner watching. “Now say thank you.” Saying it costs real face. Holding his eye costs loyalty.",
    left: {
      label: "Say thank you.",
      meters: { respect: "-xl", loyalty: "+m" },
      clear: ["arc_example_refused"],
      result: "You say it. He pats the same cheek he hit. The corner goes back to its business, a little embarrassed for you."
    },
    right: {
      label: "Say nothing. Hold his eye.",
      meters: { respect: "+m", loyalty: "-m" },
      set: ["arc_example_stood"],
      clear: ["arc_example_refused"],
      cast: { mazzeo: { bond: -1 } },
      result: "You hold it until he's the one who looks away. He fixes his cuffs. It takes him three tries."
    }
  },
  {
    id: "street_kid_the_example",
    title: "Out Front",
    arc: "street_kid_example",
    tags: ["disputes", "crew"],
    when: { origin: "street_kid", flags: { has: ["arc_example_stood"] }, since: { arc_example_stood: { min: 3 } } },
    weight: 80,
    maxPerRun: 1,
    speaker: "renzo",
    background: "bg.bakery",
    text: "{renzo} finds you in the flour room. {mazzeo} told {crumbs} you put hands on him, and {crumbs} said do what you have to. He's out [[front|front, by the curb|on the corner out front]] for the block to see. Facing him [[draws heat|brings heat|draws attention]]. The back door costs real face.",
    left: {
      label: "Out the back. Find {crumbs}.",
      meters: { respect: "-xl", cash: "-m", loyalty: "+m" },
      clear: ["arc_example_stood"],
      result: "{crumbs} lets you talk, then names a number. You pay it to {mazzeo} in front of everyone. He counts it slowly. You live."
    },
    right: {
      label: "Go out front and face him.",
      meters: { respect: "+l", heat: "+m" },
      end: "somebodys_example",
      result: "You fix your collar and walk out the front. {renzo} doesn't follow. You don't blame him."
    }
  },

  // ---- The rest of the life ----
  {
    id: "street_kid_sandwiches",
    title: "Four Sandwiches",
    tags: ["crew"],
    when: { origin: "street_kid" },
    weight: 16,
    speaker: "narrator",
    slots: { day: { pool: "day" } },
    background: "bg.bakery",
    text: "Four made guys want four [[sandwiches|subs|heroes]] from four [[places|delis|places across town]], and nobody hands you money. It's a test, or it's {day}. Paying yourself [[costs money|costs cash|costs you money]]. Asking for money costs loyalty.",
    left: {
      label: "Hold out your hand for money.",
      meters: { cash: "+s", respect: "+s", loyalty: "-m" },
      result: "A long silence. Then somebody throws a twenty at your chest. You've made a point. You aren't sure which one."
    },
    right: {
      label: "Pay for it yourself.",
      meters: { cash: "-s", loyalty: "+m" },
      add: { style_generous: 1 },
      result: "They eat without looking up. One of them says the bread is wrong."
    }
  },
  {
    id: "street_kid_the_room",
    title: "The Room Upstairs",
    tags: ["home", "money"],
    when: { origin: "street_kid" },
    weight: 16,
    speaker: "owner",
    slots: {
      owner: { person: "civilian" },
      shop:  { pool: "business", tags: ["protected"] },
      sum:   { pool: "sum", tags: ["small"] }
    },
    background: "bg.home",
    text: "You rent a room over {shop}. {owner} wants {sum} by Friday and leaves the radiator off as a comment. Paying [[costs money|costs cash|costs you money]]. Dropping who you work for [[draws heat|brings heat|draws attention]].",
    left: {
      label: "Mention who you work for.",
      meters: { respect: "+s", heat: "+s" },
      schedule: [{ card: "csq_the_landlord", in: [5, 12], chance: 0.5, carry: ["owner", "shop"] }],
      result: "{owner.first} never mentions the rent again. {owner.he|cap} also stops saying good morning, and so does the building."
    },
    right: {
      label: "Pay the rent.",
      meters: { cash: "-m", heat: "-s" },
      result: "The radiator comes back on. When a detective asks about the tenants, {owner.first} says the one upstairs is quiet and pays."
    }
  },
  {
    id: "street_kid_old_corner",
    title: "The Old Corner",
    tags: ["favors", "crew"],
    when: { origin: "street_kid", turn: { min: 3 } },
    weight: 16,
    speaker: "pal",
    slots: { pal: { person: "kid" } },
    background: "bg.street",
    text: "Your old crowd is still on the corner. {pal} asks you to get him in with {crumbs}, and calls you “boss,” mostly as a joke. Vouching costs loyalty if he's trouble. Turning him down [[costs face|costs you face|costs some face]].",
    left: {
      label: "Turn him down.",
      meters: { loyalty: "+s", respect: "-m" },
      result: "{pal.first} nods and looks at your shoes. By night the corner knows you have forgotten where you came from."
    },
    right: {
      label: "Say his name to {crumbs}.",
      meters: { respect: "+s", loyalty: "-m" },
      result: "{crumbs} hears the name and says nothing. He says nothing for so long that you start explaining. That was the mistake."
    }
  },
  {
    id: "street_kid_one_call",
    title: "One Phone Call",
    tags: ["law"],
    when: { origin: "street_kid" },
    weight: 16,
    speaker: "narrator",
    background: "bg.precinct",
    text: "Two nights in the [[Fourth|Ninth|Second]] Precinct for [[standing on a corner|loitering]], and one phone call, with nobody whose job it is to answer. Calling the bakery [[costs money|costs cash|costs you money]] and loyalty. Sitting it out [[draws heat|brings heat|draws attention]].",
    left: {
      label: "Sit it out. Say nothing.",
      meters: { heat: "+s", respect: "+s", loyalty: "+m" },
      add: { style_quiet: 1 },
      result: "You count ceiling tiles for two days. The detectives get bored first. Word gets back that you can sit."
    },
    right: {
      label: "Call the bakery.",
      meters: { heat: "-m", cash: "-m", loyalty: "-s" },
      result: "{crumbs} sends a lawyer and then sends you the bill. “I'm not your mother,” he says. He has checked."
    }
  },
  {
    id: "street_kid_meet_bernie",
    title: "The Gum",
    tags: ["home"],
    when: { origin: "street_kid", turn: { min: 5 }, cast: { bernie: { status: "absent" } } },
    weight: 20,
    cooldown: 16,
    maxPerRun: 2,
    speaker: "bernie",
    slots: { shop: { pool: "business", tags: ["protected"] } },
    background: "bg.street",
    text: "{bernie} works the register at {shop} and has watched you collect for a year. Tonight {bernie} hands you change: “You could ask me to dinner.” Dinner [[costs money|costs you money|costs cash]]. Declining [[costs face|costs you face|costs some face]].",
    left: {
      label: "Just buy the gum. Decline.",
      meters: { loyalty: "+s", respect: "-s" },
      result: "“Suit yourself,” {bernie} says, and rings up the gum. The owner, who heard all of it, laughs until he has to sit down."
    },
    right: {
      label: "Ask {bernie} to dinner.",
      meters: { cash: "-s", heat: "-s" },
      cast: { bernie: { status: "active", bond: 1 } },
      result: "Dinner costs more than you've ever spent on food. {bernie} orders dessert and asks what you actually do. You say collections."
    }
  },
  {
    id: "street_kid_out_of_a_trunk",
    title: "Out of a Trunk",
    tags: ["scores", "money"],
    when: { origin: "street_kid" },
    weight: 16,
    speaker: "renzo",
    slots: { swag: { pool: "swag" } },
    background: "bg.street",
    text: "{renzo} has {swag} in a borrowed truck, to empty by Sunday, and you know every shop that pays you. Selling to the shops pays and [[costs face|costs you face|costs some face]]. Selling on the corner [[draws heat|brings heat|draws attention]].",
    left: {
      label: "Sell it to the shops.",
      meters: { cash: "+l", respect: "-m" },
      result: "Every shop on the route buys some, because of who is asking. They pay. They also stop pretending they're glad to see you."
    },
    right: {
      label: "Sell it on the corner.",
      meters: { cash: "+m", heat: "+s" },
      cast: { renzo: { bond: 1 } },
      result: "You sell it off the tailgate in two days, cash only, no returns. A patrol car slows down twice, and the second time it stops."
    }
  },
  {
    id: "street_kid_the_shoes",
    title: "A Man's Shoes",
    tags: ["money"],
    when: { origin: "street_kid", meters: { cash: { min: 40 } } },
    weight: 16,
    speaker: "renzo",
    background: "bg.street",
    text: "For once you have real money, in [[a coffee can under a floorboard|a sock in the radiator]]. {renzo}, in [[new shoes|new shoes, Italian|new shoes, two-tone]], says a man is judged by his shoes. Buying them [[draws heat|brings heat|draws attention]]. Skipping them [[costs face|costs you face|costs some face]].",
    left: {
      label: "Save it. Skip the shoes.",
      meters: { respect: "-m", heat: "-s" },
      add: { style_quiet: 1 },
      result: "You keep the can and the old shoes. Nobody looks at you twice, which was the idea, and it stings anyway."
    },
    right: {
      label: "Buy the shoes.",
      meters: { cash: "-m", respect: "+m", heat: "+s" },
      result: "Italian leather, two weeks of earnings. People look at your feet and then at your face. So does a detective."
    }
  },
  {
    id: "street_kid_flour_room",
    title: "The Flour Room",
    tags: ["home", "crew"],
    when: { origin: "street_kid", season: "winter" },
    weight: 24,
    maxPerRun: 2,
    speaker: "crumbs",
    background: "bg.bakery",
    text: "Your room has [[no heat|no heat and no lock|a broken radiator]], so you've slept in the bakery's flour room. At [[five|four-thirty]] {crumbs} opens the door and finds you. The truth [[costs face|costs you face|costs some face]]. A lie costs his trust.",
    left: {
      label: "Tell him the truth.",
      meters: { loyalty: "+m", respect: "-m" },
      result: "“You open at four from now on,” he says. “Since you're here.” He doesn't mention it again. He leaves a blanket."
    },
    right: {
      label: "Say you came in early.",
      meters: { respect: "+s", loyalty: "-s" },
      result: "He looks at the flour on your coat. “Early,” he says. He lets you have the lie, and he keeps it."
    }
  },

// ---- More of the deck (Milestone 5: 20 cards per origin) ----
  {
    id: "street_kid_the_envelope_upstairs",
    title: "Upstairs",
    tags: ["money", "crew"],
    when: { origin: "street_kid", rank: "associate", turn: { min: 3 } },
    weight: 14,
    maxPerRun: 1,
    speaker: "crumbs",
    background: "bg.street",
    text: "{crumbs} hands you the week's envelope for the linen plant, sealed, for the first time. It's [[thick|heavy]], the walk is [[eleven|nine|twelve]] blocks, and the seal is only glue. Steaming it open risks real loyalty. Carrying it straight costs nerve.",
    left: {
      label: "Carry it straight there.",
      meters: { loyalty: "+m", cash: "-s" },
      result: "You walk it straight there, every block, without stopping for a light. The man upstairs weighs it in his hand and nods. That's the whole test."
    },
    right: {
      label: "Steam it open first.",
      meters: { cash: "+s", loyalty: "-m" },
      result: "You steam it open over a kettle and count it and seal it again. It was a test. The number was written on the inside of the flap."
    }
  },
  {
    id: "street_kid_the_suit",
    title: "The Suit",
    tags: ["rituals", "crew"],
    when: { origin: "street_kid", rank: "associate" },
    weight: 12,
    maxPerRun: 1,
    speaker: "renzo",
    background: "bg.church",
    text: "A made man died, and the whole crew will be at the wake. You don't own a suit. {renzo}'s is two sizes wrong and smells of cigars. Buying one on credit [[costs money|costs cash|costs you money]]. Wearing his [[costs face|costs you face|costs some face]].",
    left: {
      label: "Buy one on credit.",
      meters: { cash: "-m", respect: "+s" },
      result: "You buy a black suit on credit from a tailor who pays the crew. It fits. The tailor adds the payments to his envelope, which is funny to everyone but you."
    },
    right: {
      label: "Wear Renzo's suit.",
      meters: { respect: "-m", loyalty: "+s" },
      cast: { renzo: { bond: 1 } },
      result: "You wear it with the cuffs pinned. Somebody at the wake recognizes it and tells you a long story about {renzo}'s father. You listen to all of it."
    }
  },
  {
    id: "street_kid_the_lookout",
    title: "Lookout",
    tags: ["scores", "law"],
    when: { origin: "street_kid", rank: "associate" },
    weight: 14,
    cooldown: 16,
    speaker: "narrator",
    slots: { business: { pool: "business" } },
    background: "bg.street",
    text: "You're lookout while two of the crew empty {business}. A patrol car turns onto the block, window down. You have a whistle and four seconds. Whistling [[draws heat|brings heat|draws attention]]. Distracting them [[costs face|costs you face|costs some face]].",
    left: {
      label: "Ask the cops for directions.",
      meters: { heat: "-s", respect: "-m" },
      result: "You step out and ask the patrolmen how to get to the bus station. They take a long time to explain. The crew gets away. Nobody thanks you."
    },
    right: {
      label: "Blow the whistle.",
      meters: { loyalty: "+s", heat: "+m" },
      result: "You whistle and run. Everyone gets away but you, because you ran the wrong way. You spend a night in the Fourth and say nothing, which is noticed."
    }
  },
  {
    id: "street_kid_twenty_one",
    title: "Twenty-One",
    tags: ["crew", "rituals"],
    when: { origin: "street_kid", age: { min: 21, max: 22 } },
    weight: 20,
    maxPerRun: 1,
    speaker: "narrator",
    background: "bg.bar",
    slots: { bar: { pool: "bar" } },
    text: "You turn twenty-one, and the crew takes you [[out to celebrate|to {bar} to celebrate|out on the town]], which means they drink and you pay and everybody watches to see what you say when you've had a few.",
    left: {
      label: "Drink with them.",
      meters: { loyalty: "+s", cash: "-m" },
      result: "You drink with them until the bar closes and say nothing worth repeating, which is the point. {crumbs} learns your name that night, finally."
    },
    right: {
      label: "Stay sober. Nurse one beer.",
      meters: { respect: "+m", loyalty: "-s" },
      result: "You nurse one beer all night and watch them get loud. You learn more about the crew in one evening than in a year of holding doors."
    }
  },
  {
    id: "street_kid_the_little_brother",
    title: "The Little Brother",
    tags: ["crew", "home"],
    when: { origin: "street_kid", turn: { min: 6 } },
    weight: 12,
    maxPerRun: 1,
    speaker: "kid",
    slots: { kid: { person: "kid" } },
    background: "bg.street",
    text: "{kid}, fourteen, a schoolmate's little brother, wants to run numbers for you. He's seen your shoes. Putting him to work pays and [[draws heat|brings heat|draws attention]]. Sending him home [[costs face|costs you face|costs some face]].",
    left: {
      label: "Send him home.",
      meters: { respect: "-m", cash: "-s" },
      result: "You buy him a soda and send him home. He finds somebody else to run for, on the next block, for a man with worse shoes."
    },
    right: {
      label: "Put him to work.",
      meters: { cash: "+m", heat: "+s" },
      result: "You give {kid.first} a route of six slips a day. He's fast and honest and proud. His mother finds out in a month and comes to see you."
    }
  },
  {
    id: "street_kid_hold_this",
    title: "Hold This",
    tags: ["crew", "law"],
    when: { origin: "street_kid", rank: "associate", turn: { min: 4 } },
    weight: 12,
    maxPerRun: 1,
    speaker: "soldier",
    slots: { soldier: { person: "wiseguy" } },
    background: "bg.bar",
    text: "{soldier} hands you a paper bag, heavier than it should be, to keep at your place for a week. He doesn't say what it is. You can guess. Holding it [[draws heat|brings heat|draws attention]]. Refusing costs loyalty.",
    left: {
      label: "Hold it at your place.",
      meters: { loyalty: "+m", heat: "+s" },
      result: "You keep it under the floorboard, next to the coffee can. You don't sleep well for a week. {soldier.first} picks it up and calls you kid, warmly."
    },
    right: {
      label: "Refuse to keep it.",
      meters: { loyalty: "-m", respect: "+s" },
      result: "You tell him you have a landlord with a key. He takes the bag back, annoyed. He also decides you aren't stupid, which is something."
    }
  },
  {
    id: "street_kid_your_mother",
    title: "Your Mother Knows",
    tags: ["home", "money"],
    when: { origin: "street_kid", turn: { min: 8 } },
    weight: 12,
    maxPerRun: 1,
    speaker: "narrator",
    background: "bg.home",
    text: "Your mother works nights at [[a laundry|a bakery|a hospital laundry]]. You leave money in her coat every [[Sunday|week]]. This [[Sunday|week]] it's still there, with a note: where did you get this. The truth [[costs face|costs you face|costs some face]]. A lie costs money to keep up.",
    left: {
      label: "Say it's a job at the docks.",
      meters: { cash: "-m", heat: "-s" },
      result: "You say you load trucks. She takes the money. Every week after that, she asks how the trucks are, and you have to make something up."
    },
    right: {
      label: "Tell her the truth.",
      meters: { respect: "-m", loyalty: "+s" },
      result: "You tell her. She listens, and puts the money back in her pocket, and says to wear a coat in the winter. She never asks again."
    }
  }
]);
