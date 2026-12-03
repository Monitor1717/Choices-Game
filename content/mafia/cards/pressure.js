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
    speaker: "narrator",
    slots: { van: { pool: "van" } },
    background: "bg.street",
    text: "The same {van} van has been [[parked|parked|sitting]] across from [[the bakery|the club|your mother's building]] for [[nine days|a week|eleven days]]. [[Nobody on the block|Nobody on the street|Not one family on the block]] has had {van.need} in a year.",
    left: {
      label: "Close the game. Lie low.",
      meters: { heat: "-l", cash: "-s", respect: "-m" },
      result: "You spend a month being boring. It's the hardest work you've ever done."
    },
    right: {
      label: "Taunt them. Bring coffee.",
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
    speaker: "lindqvist",
    slots: { day: { pool: "day" }, place: { pool: "business" } },
    background: "bg.office",
    text: [
      { when: { origin: "fresh_out" },
        say: "{lindqvist} calls from [[a payphone outside|a booth at|the back of]] {place}, which he bills as travel. Your parole officer has asked for your file twice this month, a detective once. He can make some calls. He mentions his rate first." },
      "{lindqvist} calls from [[a payphone outside|a booth at|the back of]] {place}, which he bills as travel. [[A grand jury is sitting|The grand jury is back|A grand jury sits {day}s]], and your name has come up [[twice|three times|more than once]]. He can make some calls. He mentions his rate first."
    ],
    left: [
      { when: { flags: { has: ["did_pay_retainer"] } },
        label: "Have him make the calls.",
        meters: { heat: "-l", cash: "-s" },
        result: "The retainer covers most of it. He bills the rest as photocopies. Your name comes up less." },
      { label: "Pay him to make the calls.",
        meters: { heat: "-xl", cash: "-l" },
        result: "It costs what a car costs. Your name comes up less. He sends a card at Christmas, itemized." }
    ],
    right: {
      label: "Find out who's talking.",
      meters: { heat: "+m", respect: "+m" },
      add: { style_violent: 1 },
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
    speaker: "renzo",
    background: "bg.bar",
    text: "Nobody has looked at you in [[a year|eleven months|over a year]]. Not a cop, not a camera, not a parking ticket. {renzo} mentions it at [[the club|the bakery|a card game]], as a joke. Nobody laughs, and {crumbs} files it somewhere behind his eyes.",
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
    speaker: "decimal",
    slots: { sum: { pool: "sum", tags: ["mid"] } },
    background: "bg.office",
    text: "You're down to [[the coins in the ashtray|what's in your left shoe|a number you can count without moving your lips]]. {decimal} [[will put|can put|offers to put]] {sum} in your hand at [[three|four|five]] points a week, no questions, because the question is [[always the same|always the same one|never a new one]].",
    left: {
      label: "Take the loan.",
      meters: { cash: "+l", respect: "-s" },
      set: ["owes_decimal"],
      result: "He writes your name on the sheet in pencil. “Pencil is for people I expect to erase,” he says. It's his idea of warmth."
    },
    right: {
      label: "Sell something instead.",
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
    speaker: "narrator",
    background: "bg.night",
    slots: { mark: { pool: "business" } },
    text: [
      { when: { origin: "street_kid" },
        say: "The envelope is due [[Friday|Saturday|Sunday night]] and you don't have it. You don't have [[rent|rent|the rent]] either, or [[much dinner|much of anything|dinner]]. {mark|cap} has [[one clerk|one old man|one tired kid]] at night and a back door that doesn't lock." },
      "The envelope is due [[Friday|Saturday|Sunday night]] and you do not have it. {mark|cap} keeps the cash in back, with [[one clerk|one old man|one tired kid]] at night and a door that does not lock. It pays somebody else for protection."
    ],
    left: {
      label: "Show up empty-handed.",
      meters: { loyalty: "-m", heat: "-s" },
      result: "You turn out your pockets on the table. The room is quiet in the way a room is when it's doing arithmetic about you."
    },
    right: {
      label: "Rob the place.",
      meters: { cash: "+l", heat: "+m" },
      add: { style_violent: 1 },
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
    speaker: "narrator",
    slots: { shop: { pool: "business", tags: ["protected"] } },
    background: "bg.home",
    text: "You've run out of places to put it. There's cash in the [[dropped ceiling|attic|crawl space]], the dryer vent, and a [[bowling bag|suitcase|cooler]] at your [[aunt's|cousin's|barber's]]. [[Yesterday|This morning|Last week]] a bank teller asked how to spell your occupation.",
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
    speaker: "punk",
    slots: {
      punk: { person: "kid" },
      bar:  { pool: "bar" }
    },
    background: "bg.bar",
    text: [
      { when: { origin: "nephew" },
        say: "They have stopped lowering their voices around you. At {bar}, {punk}, who has been around five minutes, takes the stool you were reaching for and asks if your mother knows you're out." },
      "They have stopped lowering their voices around you. At {bar}, {punk}, who has been around five minutes, takes the stool you were reaching for and asks if you are waiting for a bus."
    ],
    left: {
      label: "Buy him a drink.",
      meters: { cash: "-s", respect: "-s" },
      result: "He takes the drink and toasts you with it, to the room. The room toasts back. You stand the whole night."
    },
    right: {
      label: "Break the stool over him.",
      meters: { respect: "+l", heat: "+s" },
      add: { style_violent: 1 },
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
    speaker: "narrator",
    slots: {
      boss: { role: "superior" },
      bar:  { pool: "bar" }
    },
    background: "bg.bar",
    text: "Men you've never met stand up when you come into {bar}. Somebody sends over [[a bottle|a bottle|Strega]]. The bartender won't take your money, and says your name with great care. {boss|cap} hears about it [[by morning|before you get home|by breakfast]].",
    left: {
      label: "Send the bottle upstairs.",
      meters: { respect: "-m", loyalty: "+m", cash: "-s" },
      result: "You send the bottle up the ladder with a note, and add a case of your own. It's received. Nothing is said, which is the right answer."
    },
    right: {
      label: "Drink it. Enjoy the fame.",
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
    speaker: "crumbs",
    slots: { driver: { person: "wiseguy" } },
    background: "bg.bakery",
    text: "The invitations have stopped. The card game moved and nobody told you where. Today {crumbs} asks you to take a ride with {driver} to look at a property, and he asks it without looking up from his paper.",
    left: {
      label: "Go for the ride.",
      meters: { loyalty: "+l", respect: "-m" },
      result: "It's an actual property. A car wash, half built. Nobody speaks the whole way back, and that turns out to have been the test."
    },
    right: {
      label: "Refuse the ride.",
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
    speaker: "crumbs",
    background: "bg.bakery",
    slots: { place: { pool: "business" } },
    text: "{crumbs} puts his hand on your face, [[the way he does|like an uncle|the way uncles do]]. There's a problem with {place}. Somebody's name has to go on a lease that was signed last year, and everyone agrees it should be someone reliable.",
    left: {
      label: "Ask why it has to be you.",
      meters: { loyalty: "-l", respect: "+s" },
      result: "His hand comes off your face. “Nobody said it has to,” he says. He looks hurt. He's very good at looking hurt."
    },
    right: {
      label: "Sign it. Take the risk.",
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
    speaker: "narrator",
    slots: { boss: { role: "superior" }, bar: { pool: "bar" } },
    background: "bg.home",
    text: "{boss|cap} passes you the bread at Sunday dinner and asks, [[pleasantly|very pleasantly|almost kindly]], how it is that the police have never once [[stopped|followed|questioned]] you. [[Everyone at the table|The whole table|Every fork on the table]] waits for the answer.",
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
    speaker: "narrator",
    background: "bg.street",
    text: "Your [[mother|aunt|grandmother]] wears a [[mink|fox|sable]] coat to [[church|bingo|the bakery]] and tells everyone who paid for it. The women are impressed. So is a [[quiet|polite|young]] man from the IRS who has started showing up there [[too|every week|with a notebook]].",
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
    speaker: "owner",
    slots: { owner: { person: "townsman" }, business: { pool: "business" } },
    background: "bg.street",
    text: "{owner}, who has paid you every week for [[two years|three years|a year]] at {business}, counts the envelope in front of you today, out loud, [[twice|slowly|for the customers]]. Then he asks if you want it in an envelope or a bag.",
    left: {
      label: "Take the bag and go.",
      meters: { respect: "-s", cash: "+s" },
      result: "You take the bag. {owner.first} says thank you, louder than he needs to, so the customers hear it."
    },
    right: {
      label: "Smash his register.",
      meters: { respect: "+l", heat: "+s" },
      add: { style_violent: 1 },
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
    speaker: "narrator",
    slots: { boss: { role: "superior" }, bar: { pool: "bar" } },
    background: "bg.bar",
    text: "The [[piano player|singer|band]] at {bar} has [[a song|a number|a little song]] about you now. [[It rhymes your name with money.|The chorus is your name.|It never says your name, and everyone knows.]] {boss|cap} has heard it [[twice|once|from his wife]].",
    left: {
      label: "Pay to have it dropped.",
      meters: { respect: "-m", cash: "-s" },
      result: "You pay to have it dropped from the set. The regulars hum it anyway, and stop when you come in."
    },
    right: {
      label: "Request it every night.",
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
    speaker: "narrator",
    slots: { boss: { role: "superior" } },
    background: "bg.bakery",
    text: "{boss|cap} has changed the lock on [[the back room|the club|the count room]] and given new keys to [[everyone but you|everyone except you|the whole crew but you]]. He says it was an oversight. He says it [[twice|cheerfully|without looking up]].",
    left: {
      label: "Ask him for a key.",
      meters: { loyalty: "+l", respect: "-m" },
      result: "You ask, in front of the crew. He gives you a key after a week. It's to the front door."
    },
    right: {
      label: "Pick the lock.",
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
    speaker: "narrator",
    slots: { boss: { role: "superior" } },
    background: "bg.home",
    text: "{boss|cap} asks you to hold [[a bag|a suitcase|a gym bag]] for a few days. He doesn't say what's in it, or whose it is, [[or how many days|or what a few means|or why you]]. He says he knows you won't look.",
    left: {
      label: "Refuse the bag.",
      meters: { loyalty: "-m", respect: "+s" },
      result: "You say no, politely. {boss|cap} says of course. The bag goes to someone younger, who's very proud to carry it."
    },
    right: {
      label: "Hold it. Don't look.",
      meters: { loyalty: "+m", heat: "+m" },
      result: "It sits in your closet for two weeks. You never look. He takes it back and thanks you like a man thanking a safe."
    }
  }
]);
