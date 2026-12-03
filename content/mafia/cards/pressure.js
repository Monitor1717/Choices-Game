// Pressure cards. Each one only appears while a meter is in the danger zone
// (20 or below, 80 or above). One choice pulls back from the edge at a price.
// The other leans in.
Game.pack("mafia").cards([

  // ---- Heat, high ----
  {
    id: "press_heat_the_van",
    kind: "pressure",
    title: "The Van",
    tags: ["law"],
    when: { meters: { heat: { min: 80 } } },
    weight: 40,
    cooldown: 10,
    maxPerRun: 3,
    speaker: "narrator",
    slots: { van: { pool: "van" } },
    background: "bg.street",
    text: [
      { when: { count: { again_heat_the_van: { min: 2 } } },
        say: "A third van this year, and the block parks around it like a hydrant. Lying low once more costs money, and the crew is counting how often you hide. Taunting them again [[adds heat|draws heat]] you don't have room for." },
      { when: { count: { again_heat_the_van: { min: 1 } } },
        say: "The {van} van is back across from [[the bakery|the club|your mother's building]], with a new driver and still nothing to deliver. Lying low again [[costs money and face|costs cash and face]]. Bringing coffee again [[adds heat|draws heat]], and they know how you take yours." },
      "The same {van} van has sat across from [[the bakery|the club|your mother's building]] for [[nine days|a week|eleven days]]. Nobody on the block has had {van.need} in a year. Lying low [[costs money and face|costs cash and face|costs money and pride]]. Taunting them [[adds heat|draws heat|brings more heat]]."
    ],
    left: {
      label: "Close the game. Lie low.",
      add: { again_heat_the_van: 1 },
      meters: { heat: "-l", cash: "-s", respect: "-m" },
      result: "You spend a month being boring. It's the hardest work you've ever done."
    },
    right: {
      label: "Taunt them. Bring coffee.",
      add: { again_heat_the_van: 1 },
      meters: { respect: "+m", heat: "+m" },
      result: "They take the coffee. They write down that you brought it."
    }
  },
  {
    id: "press_heat_grand_jury",
    kind: "pressure",
    title: "Billed as Travel",
    tags: ["law"],
    when: { meters: { heat: { min: 80 } } },
    weight: 30,
    cooldown: 10,
    maxPerRun: 3,
    speaker: "lindqvist",
    slots: { day: { pool: "day" }, place: { pool: "business" } },
    background: "bg.office",
    text: [
      { when: { count: { again_heat_grand_jury: { min: 2 } } },
        say: "A third call from {lindqvist} this year. Grand juries are like weather, he says, but this one keeps coming back for you. The calls cost what they cost, and then some. Finding who's talking again leaves [[a pattern|a trail|a habit]] a jury can see." },
      { when: { count: { again_heat_grand_jury: { min: 1 } } },
        say: "{lindqvist} calls again from {place}, sounding tired. The grand jury has [[new names|a new witness|more questions]], and yours is still on the list. More calls [[cost money|cost cash]], and his rate went up. Finding the talker [[adds heat|draws heat]]." },
      { when: { origin: "fresh_out" },
        say: "{lindqvist} calls from [[a payphone outside|a booth at|the back of]] {place}, which he bills as travel. Your parole officer has asked for your file twice this month. His calls cost money. Finding who's talking [[adds heat|draws heat]]." },
      "{lindqvist} calls from [[a payphone outside|a booth at|the back of]] {place}, billed as travel. [[A grand jury is sitting|The grand jury is back|A grand jury sits {day}s]], and your name has come up [[twice|three times|more than once]]. His calls cost money. Finding who's talking [[adds heat|draws heat]]."
    ],
    left: [
      { when: { flags: { has: ["did_pay_retainer"] } },
        label: "Have him make the calls.",
        add: { again_heat_grand_jury: 1 },
        meters: { heat: "-l", cash: "-s" },
        result: "The retainer covers most of it. He bills the rest as photocopies. Your name comes up less." },
      { label: "Pay him to make the calls.",
        add: { again_heat_grand_jury: 1 },
        meters: { heat: "-xl", cash: "-l" },
        result: "It costs what a car costs. Your name comes up less. He sends a card at Christmas, itemized." }
    ],
    right: {
      label: "Find out who's talking.",
      meters: { heat: "+m", respect: "+m" },
      add: { again_heat_grand_jury: 1, style_violent: 1 },
      result: "You find one of them, and he stops remembering things. The others hear about it. So does the grand jury."
    }
  },

  // ---- Heat, low ----
  {
    id: "press_heat_too_quiet",
    kind: "pressure",
    title: "Not Even a Ticket",
    tags: ["crew", "law"],
    when: { meters: { heat: { max: 20 } } },
    weight: 40,
    cooldown: 10,
    maxPerRun: 1,
    speaker: "renzo",
    background: "bg.bar",
    text: "Nobody has looked at you in [[a year|eleven months|over a year]]. {renzo} jokes about it at [[the club|the bakery|a card game]], and {crumbs} files it away. Making noise [[brings heat|draws heat|brings the police]]. Buying a round [[costs money|costs cash|costs you money]] and doesn't stop the talk.",
    left: {
      label: "Make some noise tonight.",
      meters: { heat: "+l", respect: "+s" },
      result: "You put a trash can through a windshield on Dock Road, with witnesses. Two detectives pick you up by midnight. The crew relaxes."
    },
    right: {
      label: "Buy a round. Change the subject.",
      meters: { cash: "-m", loyalty: "-m" },
      result: "They drink the round. The subject doesn't change. It just goes somewhere you can't hear it."
    }
  },

  // ---- Cash, low ----
  {
    id: "press_cash_the_book_lends",
    kind: "pressure",
    title: "Three Points a Week",
    tags: ["money", "vice"],
    when: { meters: { cash: { max: 20 } }, flags: { lacks: ["owes_decimal"] } },
    weight: 40,
    cooldown: 10,
    maxPerRun: 3,
    speaker: "decimal",
    slots: { sum: { pool: "sum", tags: ["mid"] } },
    background: "bg.office",
    text: [
      { when: { count: { again_cash_the_book_lends: { min: 2 } } },
        say: "Broke a third time, and {decimal} has stopped pretending to be surprised: {sum} at [[five|six]] points, take it or don't. The loan costs face and interest. Selling costs the last things worth selling, and more face." },
      { when: { count: { again_cash_the_book_lends: { min: 1 } } },
        say: "Broke again. {decimal} doesn't ask where the money went. He puts {sum} on the table at [[four|five]] points and waits. The loan costs face and interest. Selling what's left costs more face, and there's less left to sell." },
      "You're down to [[the coins in the ashtray|what's in your left shoe]]. {decimal} will put {sum} in your hand at [[three|four|five]] points a week, no questions. The loan [[costs face|costs you face|costs some face]] and interest. Selling your things costs more face."
    ],
    left: {
      label: "Take the loan.",
      add: { again_cash_the_book_lends: 1 },
      meters: { cash: "+l", respect: "-s" },
      set: ["owes_decimal"],
      result: "He writes your name on the sheet in pencil. “Pencil is for people I expect to erase,” he says. It's his idea of warmth."
    },
    right: {
      label: "Sell something instead.",
      add: { again_cash_the_book_lends: 1 },
      meters: { cash: "+m", respect: "-m" },
      result: "You sell the watch, then the television, to a man who knows exactly why. He's polite about it. That's the worst part."
    }
  },
  {
    id: "press_cash_friday",
    kind: "pressure",
    title: "Friday Is Coming",
    tags: ["money", "scores"],
    when: { meters: { cash: { max: 20 } } },
    weight: 30,
    cooldown: 10,
    maxPerRun: 3,
    speaker: "narrator",
    background: "bg.night",
    slots: { mark: { pool: "business" } },
    text: [
      { when: { count: { again_cash_friday: { min: 2 } } },
        say: "A third week with nothing in the envelope, and the crew has started asking each other about you. Showing up empty costs trust you won't get back. Robbing {mark} [[brings heat|draws heat]], and the police know your habits." },
      { when: { count: { again_cash_friday: { min: 1 } } },
        say: "[[Friday|Saturday|Sunday night]] again, and the envelope is short again. {mark|cap} has [[a new clerk|a dog now|a new bolt]] but the same back room. Showing up empty-handed costs trust you're running out of. Robbing it [[brings heat|draws heat]]." },
      { when: { origin: "street_kid" },
        say: "The envelope is due [[Friday|Saturday|Sunday night]] and you don't have it, or [[rent|rent|the rent]]. {mark|cap} has [[one clerk|one old man|one tired kid]] at night and a back door that doesn't lock. Showing up empty costs trust. Robbing it [[brings heat|draws heat]]." },
      "The envelope is due [[Friday|Saturday|Sunday night]] and you do not have it. {mark|cap} keeps cash in back, with [[one clerk|one old man|one tired kid]] at night and a door that does not lock. Showing up empty costs trust. Robbing it [[brings heat|draws heat]]."
    ],
    left: {
      label: "Show up empty-handed.",
      add: { again_cash_friday: 1 },
      meters: { loyalty: "-m", heat: "-s" },
      result: "You turn out your pockets on the table. The room is quiet in the way a room is when it's doing arithmetic about you."
    },
    right: {
      label: "Rob the place.",
      meters: { cash: "+l", heat: "+m" },
      add: { again_cash_friday: 1, style_violent: 1 },
      result: "The night man at {mark} gives you the register and, without being asked, his watch. You leave the watch. You aren't an animal."
    }
  },

  // ---- Cash, high ----
  {
    id: "press_cash_loud",
    kind: "pressure",
    title: "How Do You Spell That",
    tags: ["money"],
    when: { meters: { cash: { min: 80 } } },
    weight: 40,
    cooldown: 10,
    maxPerRun: 1,
    speaker: "narrator",
    slots: { shop: { pool: "business", tags: ["protected"] } },
    background: "bg.home",
    text: "You've run out of places to put it: the [[dropped ceiling|attic|crawl space]], the dryer vent, a [[bowling bag|suitcase|cooler]]. A bank teller asked your occupation. Spreading it to the crew [[costs a lot|costs plenty|costs a great deal]]. A business leaves a paper trail.",
    left: {
      label: "Spread it around the crew.",
      meters: { cash: "-l", loyalty: "+m", respect: "+s" },
      add: { style_generous: 1 },
      result: "Envelopes for everyone, christenings paid for, a headstone for a man you barely knew. They love you. That's a number too."
    },
    right: {
      label: "Put it into a business.",
      meters: { cash: "-m", heat: "+m" },
      result: "You now own a third of {shop}, on paper, with a lawyer. Paper is a thing people can read."
    }
  },

  // ---- Respect, low ----
  {
    id: "press_respect_the_stool",
    kind: "pressure",
    title: "Waiting for a Bus",
    tags: ["disputes", "rivals"],
    when: { meters: { respect: { max: 20 } } },
    weight: 40,
    cooldown: 10,
    maxPerRun: 3,
    speaker: "punk",
    slots: {
      punk: { person: "kid" },
      bar:  { pool: "bar" }
    },
    background: "bg.bar",
    text: [
      { when: { count: { again_respect_the_stool: { min: 2 } } },
        say: "A third kid this year takes your stool at {bar}, and this one brought friends to watch. Buying a round costs money and face in front of all of them. Breaking the stool [[brings heat|draws heat]], and they're counting on it." },
      { when: { count: { again_respect_the_stool: { min: 1 } } },
        say: "Word got around. Now {punk} takes your stool at {bar} and asks if you're still waiting for that bus. A drink for him costs money and face. Breaking something over him [[brings heat|draws heat]]." },
      { when: { origin: "nephew" },
        say: "At {bar}, {punk}, five minutes in the life, takes your stool and asks if your mother knows you're out. Buying him a drink costs face. Breaking the stool [[brings heat|draws heat]]." },
      "At {bar}, {punk}, five minutes in the life, takes your stool and asks if you're waiting for a bus. Buying him a drink costs face. Breaking the stool [[brings heat|draws heat]]."
    ],
    left: {
      label: "Buy him a drink.",
      add: { again_respect_the_stool: 1 },
      meters: { cash: "-s", respect: "-s" },
      result: "He takes the drink and toasts you with it, to the room. The room toasts back. You stand the whole night."
    },
    right: {
      label: "Break the stool over him.",
      meters: { respect: "+l", heat: "+s" },
      add: { again_respect_the_stool: 1, style_violent: 1 },
      result: "It takes two swings to break, and one more that wasn't about the stool. {punk.first} leaves with his ear in a bar towel."
    }
  },

  // ---- Respect, high ----
  {
    id: "press_respect_the_bottle",
    kind: "pressure",
    title: "A Bottle From a Stranger",
    tags: ["disputes", "crew"],
    when: { meters: { respect: { min: 80 } } },
    weight: 40,
    cooldown: 10,
    maxPerRun: 2,
    speaker: "narrator",
    slots: {
      boss: { role: "superior" },
      bar:  { pool: "bar" }
    },
    background: "bg.bar",
    text: [
      { when: { count: { again_respect_the_bottle: { min: 1 } } },
        say: "Another bottle arrives at {bar}, bigger, from a stranger who knows your name. {boss|cap} hears by breakfast again. Sending it upstairs costs your shine. Drinking it [[costs his trust|loses his trust]]. He counts bottles." },
      "Strangers stand when you walk into {bar}, and somebody sends [[a bottle|Strega]]. {boss|cap} hears [[by morning|by breakfast]]. Sending it upstairs costs your shine. Drinking it [[costs his trust|loses his trust|costs you his trust]]."
    ],
    left: {
      label: "Send the bottle upstairs.",
      add: { again_respect_the_bottle: 1 },
      meters: { respect: "-m", loyalty: "+m", cash: "-s" },
      result: "You send the bottle up the ladder with a note, and add a case of your own. It's received. Nothing is said, which is the right answer."
    },
    right: {
      label: "Drink it. Enjoy the fame.",
      add: { again_respect_the_bottle: 1 },
      meters: { respect: "+m", loyalty: "-m" },
      result: "You pour for the whole bar. Somebody makes a toast to you by name. Somebody else, by the door, doesn't lift his glass."
    }
  },

  // ---- Loyalty, low ----
  {
    id: "press_loyalty_the_ride",
    kind: "pressure",
    title: "Look at a Property",
    tags: ["orders", "crew"],
    when: { meters: { loyalty: { max: 20 } }, rank: { max: "soldier" } },
    weight: 40,
    cooldown: 10,
    maxPerRun: 3,
    speaker: "crumbs",
    slots: { driver: { person: "wiseguy" } },
    background: "bg.bakery",
    text: [
      { when: { count: { again_loyalty_the_ride: { min: 2 } } },
        say: "A third invitation to see a property, with {driver} at the wheel and a shovel in the trunk he says is for the garden. Going costs face, and maybe more. Refusing costs the last of their trust." },
      { when: { count: { again_loyalty_the_ride: { min: 1 } } },
        say: "{driver} is outside the bakery with the engine running. {crumbs} says it's another property, a better one. Getting in [[costs face|costs you face]], and you may not come back. Staying on the curb confirms their doubts for good." },
      "The invitations have stopped. Today {crumbs} asks you, without looking up, to take a ride with {driver} to look at a property. Going [[costs face|costs you face|costs some face]], and you may not come back. Refusing confirms their doubts."
    ],
    left: {
      label: "Go for the ride.",
      add: { again_loyalty_the_ride: 1 },
      meters: { loyalty: "+l", respect: "-m" },
      result: "It's an actual property. A car wash, half built. Nobody speaks the whole way back, and that turns out to have been the test."
    },
    right: {
      label: "Refuse the ride.",
      add: { again_loyalty_the_ride: 1 },
      meters: { loyalty: "-s", respect: "+m" },
      result: "{crumbs} turns a page. “Sure,” he says. “Busy.” {driver.first} goes alone, and looks back at you once from the car."
    }
  },

  // ---- Loyalty, high ----
  {
    id: "press_loyalty_the_lease",
    kind: "pressure",
    title: "Someone Reliable",
    tags: ["orders", "law"],
    when: { meters: { loyalty: { min: 80 } }, rank: { max: "soldier" } },
    weight: 40,
    cooldown: 10,
    maxPerRun: 2,
    speaker: "crumbs",
    background: "bg.bakery",
    slots: { place: { pool: "business" } },
    text: [
      { when: { count: { again_loyalty_the_lease: { min: 1 } } },
        say: "{crumbs} has a second lease for you, on {place}, dated for a month you were [[in Atlantic City|at a wedding|in the hospital]]. Asking why now [[costs his trust|loses his trust]]. Signing puts your name on two things you've never seen." },
      "{crumbs} puts his hand on your face. Somebody's name has to go on a lease for {place}, signed last year, and it should be someone reliable. Asking why [[costs his trust|loses his trust|costs you his trust]]. Signing puts your name on it."
    ],
    left: {
      label: "Ask why it has to be you.",
      add: { again_loyalty_the_lease: 1 },
      meters: { loyalty: "-l", respect: "+s" },
      result: "His hand comes off your face. “Nobody said it has to,” he says. He looks hurt. He's very good at looking hurt."
    },
    right: {
      label: "Sign it. Take the risk.",
      add: { again_loyalty_the_lease: 1 },
      meters: { loyalty: "+m", heat: "+s" },
      result: "You sign where the lawyer's finger is. {crumbs} kisses you on both cheeks. The lease is dated for a year you weren't there."
    }
  },
  // ---- Second cards for the edges that had one (Milestone 16: one card repeated
  // every few seasons while a meter sat in the danger zone) ----
  {
    id: "press_heat_sunday_bread",
    kind: "pressure",
    title: "Passing the Bread",
    tags: ["law", "family"],
    when: { meters: { heat: { max: 20 } } },
    weight: 40,
    cooldown: 10,
    maxPerRun: 1,
    speaker: "narrator",
    slots: { boss: { role: "superior" }, bar: { pool: "bar" } },
    background: "bg.home",
    text: "{boss|cap} passes the bread and asks, [[pleasantly|very pleasantly|almost kindly]], how the police have never once [[stopped|followed|questioned]] you. The table waits. Getting arrested [[costs money|costs cash|costs you money]]. Laughing it off [[costs his trust|loses his trust|costs you his trust]].",
    left: {
      label: "Get yourself arrested.",
      meters: { heat: "+l", cash: "-m" },
      result: "You start a fight outside {bar} and wait for the car. Two nights in a cell and your picture in the paper. {boss|cap} clips the picture."
    },
    right: {
      label: "Laugh it off.",
      meters: { heat: "-s", loyalty: "-m" },
      result: "You say you're just careful. {boss|cap} says careful is a word. He passes the bread to someone else."
    }
  },
  {
    id: "press_cash_the_coat",
    kind: "pressure",
    title: "The Coat",
    tags: ["family", "law"],
    when: { meters: { cash: { min: 80 } } },
    weight: 40,
    cooldown: 10,
    maxPerRun: 1,
    speaker: "narrator",
    background: "bg.street",
    text: "Your [[mother|aunt|grandmother]] wears a [[mink|fox|sable]] coat to [[church|bingo|the bakery]] and tells everyone who paid. So does a [[quiet|polite|young]] man from the IRS. Returning it [[costs money|costs cash|costs you money]] and family peace. A matching hat [[brings heat|draws heat|brings the police]].",
    left: {
      label: "Take the coat back.",
      meters: { cash: "-m", loyalty: "-s" },
      result: "You take it back to the furrier and eat the loss. She doesn't speak to you for a month, and tells everyone why."
    },
    right: {
      label: "Buy her a matching hat.",
      meters: { heat: "+m", respect: "+s" },
      result: "She wears the hat too. The man from the IRS writes down the name of the hat shop."
    }
  },
  {
    id: "press_respect_the_count",
    kind: "pressure",
    title: "Counted Out Loud",
    tags: ["collections", "disputes"],
    when: { meters: { respect: { max: 20 } } },
    weight: 40,
    cooldown: 10,
    maxPerRun: 3,
    speaker: "owner",
    slots: { owner: { person: "townsman" }, business: { pool: "business" } },
    background: "bg.street",
    text: [
      { when: { count: { again_respect_the_count: { min: 2 } } },
        say: "Now it's a habit. {owner} at {business} counts the envelope aloud, and the customers join in. Taking it costs what face you have left. Smashing the register [[brings heat|draws heat]], and the police keep a list." },
      { when: { count: { again_respect_the_count: { min: 1 } } },
        say: "{owner} at {business} heard about the last one, and counts your envelope aloud too. Taking it and going [[costs face|costs you face|costs some face]]. Smashing his register [[brings heat|draws heat|brings the police]]." },
      "{owner}, who has paid you for [[two years|three years|a year]] at {business}, counts the envelope out loud in front of customers. Taking it and going [[costs face|costs you face|costs some face]]. Smashing his register [[brings heat|draws heat|brings the police]]."
    ],
    left: {
      label: "Take the bag and go.",
      add: { again_respect_the_count: 1 },
      meters: { respect: "-s", cash: "+s" },
      result: "You take the bag. {owner.first} says thank you, louder than he needs to, so the customers hear it."
    },
    right: {
      label: "Smash his register.",
      meters: { respect: "+l", heat: "+s" },
      add: { again_respect_the_count: 1, style_violent: 1 },
      result: "You put the register through the front window. {owner.first} counts the next envelope quietly, in the back, with the door closed."
    }
  },
  {
    id: "press_respect_the_song",
    kind: "pressure",
    title: "The Song",
    tags: ["crew", "vice"],
    when: { meters: { respect: { min: 80 } } },
    weight: 40,
    cooldown: 10,
    maxPerRun: 2,
    speaker: "narrator",
    slots: { boss: { role: "superior" }, bar: { pool: "bar" } },
    background: "bg.bar",
    text: [
      { when: { count: { again_respect_the_song: { min: 1 } } },
        say: "The [[band|singer|piano player]] at {bar} has added a verse about you, the one with your mother in it, and {boss|cap} has heard it. Getting it dropped [[costs money|costs cash]] and shine. Asking for an encore [[costs his trust|loses his trust]]." },
      "The [[piano player|singer|band]] at {bar} has [[a song|a number]] about you, and {boss|cap} has heard it [[twice|once|from his wife]]. Paying to drop it [[costs money|costs cash|costs you money]] and shine. Requesting it [[costs his trust|loses his trust|costs you his trust]]."
    ],
    left: {
      label: "Pay to have it dropped.",
      add: { again_respect_the_song: 1 },
      meters: { respect: "-m", cash: "-s" },
      result: "You pay to have it dropped from the set. The regulars hum it anyway, and stop when you come in."
    },
    right: {
      label: "Request it every night.",
      add: { again_respect_the_song: 1 },
      meters: { respect: "+m", loyalty: "-m" },
      result: "You send up a twenty every night. {boss|cap} sends nothing, which is a message."
    }
  },
  {
    id: "press_loyalty_the_lock",
    kind: "pressure",
    title: "New Keys",
    tags: ["crew", "orders"],
    when: { meters: { loyalty: { max: 20 } }, rank: { min: "soldier", max: "capo" } },
    weight: 40,
    cooldown: 10,
    maxPerRun: 3,
    speaker: "narrator",
    slots: { boss: { role: "superior" } },
    background: "bg.bakery",
    text: [
      { when: { count: { again_loyalty_the_lock: { min: 2 } } },
        say: "Every door you use has a new lock this month. {boss|cap} says it's the insurance. Asking for keys a third time costs what's left of your face. Picking them costs his trust, and he's stopped pretending not to notice." },
      { when: { count: { again_loyalty_the_lock: { min: 1 } } },
        say: "The crew has new keys again, to [[the office|the garage|the count room]], and somebody leaves the old one on your chair as a joke. Asking {boss|cap} for one [[costs face|costs you face]]. Picking that lock costs more of his trust." },
      "{boss|cap} changed the lock on [[the back room|the club|the count room]] and gave keys to [[everyone but you|the whole crew but you]]. Asking for a key [[costs face|costs you face|costs some face]]. Picking the lock costs more trust."
    ],
    left: {
      label: "Ask him for a key.",
      add: { again_loyalty_the_lock: 1 },
      meters: { loyalty: "+l", respect: "-m" },
      result: "You ask, in front of the crew. He gives you a key after a week. It's to the front door."
    },
    right: {
      label: "Pick the lock.",
      add: { again_loyalty_the_lock: 1 },
      meters: { loyalty: "-s", respect: "+m" },
      result: "You let yourself in the next morning and make the coffee. {boss|cap} drinks it. Nobody mentions the lock."
    }
  },
  {
    id: "press_loyalty_the_bag",
    kind: "pressure",
    title: "Hold the Bag",
    tags: ["orders", "law"],
    when: { meters: { loyalty: { min: 80 } }, rank: { min: "soldier", max: "capo" } },
    weight: 40,
    cooldown: 10,
    maxPerRun: 2,
    speaker: "narrator",
    slots: { boss: { role: "superior" } },
    background: "bg.home",
    text: [
      { when: { count: { again_loyalty_the_bag: { min: 1 } } },
        say: "{boss|cap} brings another [[bag|suitcase|gym bag]], heavier than the last, for longer than the last. Refusing it costs his trust. Holding it [[brings heat|draws heat]], and your closet is getting a reputation." },
      "{boss|cap} asks you to hold [[a bag|a suitcase|a gym bag]] for a few days. He doesn't say what's in it, or whose it is, [[or how many days|or what a few means|or why you]]. He says he knows you won't look."
    ],
    left: {
      label: "Refuse the bag.",
      add: { again_loyalty_the_bag: 1 },
      meters: { loyalty: "-m", respect: "+s" },
      result: "You say no, politely. {boss|cap} says of course. The bag goes to someone younger, who's very proud to carry it."
    },
    right: {
      label: "Hold it. Don't look.",
      add: { again_loyalty_the_bag: 1 },
      meters: { loyalty: "+m", heat: "+m" },
      result: "It sits in your closet for two weeks. You never look. He takes it back and thanks you like a man thanking a safe."
    }
  }
]);
