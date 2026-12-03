// The Orphan's own cards (DESIGN.md 19.5). Old loyalties, old graves, and
// survivors who remember which side you were on. Two arcs end the run: the old
// colors (Old Colors) and the next crew (Twice, 7.7). Last of Them is the
// Loyalty floor, set in origins.js.
// Flags: arc_orphan_heard, arc_orphan_date, arc_orphan_did_it.
Game.pack("mafia").cards([

  // ---- Arc: the old colors ----
  {
    id: "orphan_the_survivor",
    title: "A Survivor",
    arc: "orphan_colors",
    tags: ["rivals", "crew"],
    when: { origin: "orphan", turn: { min: 4 }, cast: { deacon: { status: "active" } } },
    weight: 50,
    maxPerRun: 1,
    speaker: "narrator",
    slots: { survivor: { person: "wiseguy" } },
    background: "bg.booth",
    text: "{survivor}, a Corvaia like you, turns up alive in a diner across the river, and wants to talk about the others, and the Deacon. Listening [[costs loyalty|costs you loyalty|loses you loyalty]] if it gets back. Walking out [[costs face|costs you face|costs some face]].",
    left: {
      label: "Walk out.",
      meters: { loyalty: "+s", respect: "-s" },
      result: "You leave money for his coffee and walk out. {survivor.first} watches you go through the window, the way you used to watch doors."
    },
    right: {
      label: "Sit down and listen.",
      meters: { respect: "+s", loyalty: "-s" },
      set: ["arc_orphan_heard"],
      result: "You sit. He talks for two hours, about the night and the cars and who was in them. You already knew most of it. You let him say it."
    }
  },
  {
    id: "orphan_seven_left",
    title: "Seven Left",
    arc: "orphan_colors",
    tags: ["rivals", "orders"],
    when: { origin: "orphan", flags: { has: ["arc_orphan_heard"] }, since: { arc_orphan_heard: { min: 3 } },
            cast: { deacon: { status: "active" } } },
    weight: 70,
    maxPerRun: 1,
    speaker: "narrator",
    background: "bg.yard",
    text: "Seven Corvaias are left. They meet in [[a junkyard|a diner off the turnpike|a church basement]] and ask if you're still one of them. They want a date. Giving one costs money and starts something. Refusing costs their respect.",
    left: {
      label: "Set a date for revenge.",
      meters: { respect: "+s", cash: "-s" },
      set: ["arc_orphan_date"],
      result: "You give them a Sunday, and the Deacon's habits: Mass at eleven, lunch at one, a car that always parks on the same side."
    },
    right: {
      label: "Refuse. You're a Vescari.",
      meters: { loyalty: "+s", respect: "-m" },
      result: "You tell them you're a Vescari now. One of them spits. The seminarian says he'll pray for you, which feels worse."
    }
  },
  {
    id: "orphan_old_colors",
    title: "Sunday",
    arc: "orphan_colors",
    tags: ["rivals", "orders"],
    when: { origin: "orphan", flags: { has: ["arc_orphan_date"] }, since: { arc_orphan_date: { min: 2 } },
            cast: { deacon: { status: "active" } } },
    weight: 80,
    maxPerRun: 1,
    speaker: "narrator",
    background: "bg.church",
    text: "Sunday. The Deacon stops on the church steps to talk to a widow. Seven men in two cars wait for your signal, and your hand is on the door. The signal brings real heat. Calling it off costs the Corvaias, for good.",
    left: {
      label: "Call it off.",
      meters: { respect: "-m", cash: "-s" },
      result: "You take your hand off the door. The cars drive away. The Corvaias never call again, and one of them, you find out later, calls the Deacon."
    },
    right: {
      label: "Give the signal.",
      meters: { respect: "+s", heat: "+m" },
      end: "old_colors",
      result: "You open the door. Everything after that happens very fast, and then, for nine days, very slowly."
    }
  },

  // ---- Arc: the next crew ----
  {
    id: "orphan_the_next_crew",
    title: "The Same Way",
    arc: "orphan_twice",
    tags: ["orders", "rivals"],
    when: { origin: "orphan", turn: { min: 16 }, cast: { deacon: { status: "active" } } },
    weight: 24,
    maxPerRun: 1,
    speaker: "deacon",
    slots: { rival: { pool: "rival.crew" } },
    background: "bg.linen",
    text: "{deacon|cap} wants {rival} gone in one night, the way the Corvaias went, [[before the feast|by spring|before Christmas|this month]], and wants you to plan it. Planning it wins him and draws heat. Refusing costs his trust.",
    left: {
      label: "Plan it.",
      meters: { loyalty: "+l", heat: "+s" },
      set: ["arc_orphan_did_it"],
      add: { style_violent: 1 },
      result: "You plan it the way it was done to you: the cars, the hour, the restaurant. It works perfectly. You knew it would."
    },
    right: {
      label: "Refuse to plan a massacre.",
      meters: { loyalty: "-l", respect: "+s" },
      cast: { deacon: { bond: -1 } },
      result: "You tell him you won't do it that way. {deacon|cap} gives it to someone else. It's done another way, worse, and he remembers who refused."
    }
  },
  {
    id: "orphan_twice",
    title: "Arithmetic",
    arc: "orphan_twice",
    tags: ["orders", "rituals"],
    when: { origin: "orphan", flags: { has: ["arc_orphan_did_it"] }, since: { arc_orphan_did_it: { min: 4 } },
            cast: { deacon: { status: "active" } } },
    weight: 36,
    maxPerRun: 2,
    cooldown: 10,
    speaker: "deacon",
    background: "bg.booth",
    text: "{deacon|cap} takes you to dinner where the Corvaias ended, to say thank you, and looks at you like a number he's adding up. Leaving early costs money and face. Staying for dessert may be the last thing you do.",
    left: {
      label: "Leave before dessert.",
      meters: { cash: "-m", respect: "-m" },
      result: "You plead a bad stomach and leave before dessert. You sleep somewhere new for a month. {deacon|cap} sends a get-well card."
    },
    right: {
      label: "Stay for dessert.",
      meters: { loyalty: "+s", heat: "+m" },
      end: "twice",
      result: "You stay. The cannoli are very good. {deacon|cap} excuses himself to make a phone call, and pats your shoulder on the way."
    }
  },

  // ---- The deck ----
  {
    id: "orphan_all_souls",
    title: "All Souls",
    tags: ["rituals", "home"],
    when: { origin: "orphan" },
    weight: { base: 14, mods: [{ when: { turn: { min: 40 } }, mul: 1.5 }] },
    cooldown: 16,
    speaker: "narrator",
    background: "bg.church",
    text: "All Souls' Day. Eleven Corvaias lie at Holy Cross, in a row [[the Vescaris paid for|the Vescaris bought]]. [[Two|Three]] of the Deacon's men watch the [[gate|front gate|chapel gate]]. Visiting [[costs loyalty|costs you loyalty|loses you loyalty]]. Driving past costs face.",
    left: {
      label: "Visit the row.",
      meters: { respect: "+s", loyalty: "-m" },
      result: "You leave flowers on all eleven. The men by the gate write something down. Your old captain's widow sees you and nods, once."
    },
    right: {
      label: "Drive past. Don't stop.",
      meters: { loyalty: "+s", respect: "-m" },
      result: "You drive past without slowing. The men by the gate wave. You wave back, and don't sleep that night."
    }
  },
  {
    id: "orphan_the_ring",
    title: "The Ring",
    tags: ["rituals", "crew"],
    when: { origin: "orphan" },
    weight: { base: 14, mods: [{ when: { turn: { min: 40 } }, mul: 1.5 }] },
    maxPerRun: 1,
    speaker: "narrator",
    background: "bg.bar",
    text: "You still wear your old captain's ring, the Corvaia crest worn flat. Somebody at the bar asks about it, [[loudly|twice|in front of everyone]]. Taking it off [[costs face|costs you face|costs some face]]. Keeping it on costs the Vescaris' trust.",
    left: {
      label: "Take it off.",
      meters: { loyalty: "+m", respect: "-m" },
      result: "You put it in a drawer at home. Your hand feels light for a month. The men at the bar stop asking, and you stop answering."
    },
    right: {
      label: "Keep wearing it.",
      meters: { respect: "+m", loyalty: "-m" },
      result: "You keep it on. The man at the bar apologizes. Word gets back to {deacon}, who says it's a nice ring, and asks what it cost."
    }
  },
  {
    id: "orphan_the_widow",
    title: "Your Captain's Widow",
    tags: ["home", "money"],
    when: { origin: "orphan" },
    weight: { base: 14, mods: [{ when: { turn: { min: 40 } }, mul: 1.5 }] },
    cooldown: 18,
    speaker: "narrator",
    background: "bg.home",
    text: "Your old captain's widow is selling her [[furniture|dining room furniture|good furniture]]. The Vescaris pay her nothing, which is [[the point|the message]]. Paying her rent [[costs money|costs cash|costs you money]] and some trust. Staying away costs face.",
    left: {
      label: "Pay her rent.",
      meters: { cash: "-m", loyalty: "-s" },
      result: "You pay her rent through a cousin. She knows anyway. So does {crumbs}, who says nothing, which you know isn't the same as not telling."
    },
    right: {
      label: "Stay away.",
      meters: { respect: "-m", loyalty: "+s" },
      result: "You stay away. The furniture goes, then the house. You hear she moved in with her sister in Baltimore, and that she says your name."
    }
  },
  {
    id: "orphan_the_envelope",
    title: "The Envelope",
    tags: ["orders", "collections"],
    when: { origin: "orphan" },
    weight: { base: 14, mods: [{ when: { turn: { min: 40 } }, mul: 1.5 }] },
    cooldown: 16,
    speaker: "narrator",
    slots: { shooter: { person: "wiseguy" } },
    background: "bg.street",
    text: "{deacon|cap} wants an envelope taken to {shooter}, as thanks. He drove the first car that night, and the Deacon knows you know. Delivering it smiling [[costs face|costs you face|costs some face]]. Sending someone costs his trust.",
    left: {
      label: "Deliver it, smiling.",
      meters: { loyalty: "+m", respect: "-m" },
      result: "You hand it over and shake his hand. {shooter.first} counts it in front of you. He says no hard feelings. You say none."
    },
    right: {
      label: "Send someone else.",
      meters: { loyalty: "-m", respect: "+s" },
      result: "You send a kid from the crew. {deacon|cap} hears about it before the kid is back, and smiles in a way that isn't good news."
    }
  },
  {
    id: "orphan_worst_routes",
    title: "The Worst Routes",
    tags: ["collections", "crew"],
    when: { origin: "orphan", cast: { crumbs: { status: "active" } } },
    weight: { base: 14, mods: [{ when: { turn: { min: 40 } }, mul: 1.5 }] },
    cooldown: 14,
    speaker: "crumbs",
    background: "bg.bakery",
    text: "{crumbs} gives you the worst routes [[again|for the third month|in the rain]]: [[the bars with dogs|the walk-ups|the bars that open at six]], [[the man in the wheelchair who bites|the widow with the shotgun]]. Working them costs money. Asking for better costs loyalty.",
    left: {
      label: "Work the worst.",
      meters: { loyalty: "+m", cash: "-s" },
      cast: { crumbs: { bond: 1 } },
      result: "You work every one, and the man in the wheelchair pays. {crumbs} raises his eyebrows, which for him is a parade."
    },
    right: {
      label: "Ask for better.",
      meters: { cash: "+s", loyalty: "-m" },
      result: "You ask. {crumbs} gives you a better route and tells the crew you asked. The crew decides Corvaias are soft."
    }
  },
  {
    id: "orphan_the_old_name",
    title: "Wrong Name",
    tags: ["rivals", "rituals"],
    when: { origin: "orphan" },
    weight: { base: 12, mods: [{ when: { turn: { min: 40 } }, mul: 1.5 }] },
    cooldown: 18,
    speaker: "narrator",
    slots: { drunk: { person: "wiseguy" } },
    background: "bg.bar",
    text: "At a wedding, {drunk}, very drunk, introduces you as “one of the Corvaias,” then louder, “one of the ones they missed.” Taking him outside costs loyalty. Laughing it off [[costs face|costs you face|costs some face]].",
    left: {
      label: "Take him outside.",
      meters: { respect: "+m", loyalty: "-m" },
      add: { style_violent: 1 },
      result: "You take him to the parking lot and explain. He apologizes with a split lip. The bride's father is very upset about the lip."
    },
    right: {
      label: "Laugh it off.",
      meters: { respect: "-m", heat: "-s" },
      result: "You laugh and dance with his date. The room laughs with you. A few of them stop laughing sooner than the rest."
    }
  },
  {
    id: "orphan_the_box",
    title: "The Box",
    tags: ["money", "orders"],
    when: { origin: "orphan", turn: { min: 8 } },
    weight: 12,
    maxPerRun: 1,
    speaker: "narrator",
    background: "bg.office",
    text: "You know where your old captain kept [[the crew's money|the money nobody counted]]: a box in [[a bank in Yonkers|a savings bank in the Heights|a bank across the river]], under a dead man's name. Keeping it pays big and costs loyalty. Telling the Deacon wins his trust.",
    left: {
      label: "Keep the box secret.",
      meters: { cash: "+l", loyalty: "-m" },
      result: "You empty it on a Tuesday, a little at a time. It's enough to disappear on, if you ever need to. You hope you never need to."
    },
    right: {
      label: "Tell the Deacon.",
      meters: { loyalty: "+l", cash: "-s" },
      cast: { deacon: { bond: 1 } },
      result: "You give {deacon} the key. He counts it in front of you and hands you ten percent. “For honesty,” he says, and means it, a little."
    }
  },

// ---- More of the deck (Milestone 5: 20 cards per origin) ----
  {
    id: "orphan_the_anniversary",
    title: "The Date",
    tags: ["rituals", "crew"],
    when: { origin: "orphan", turn: { min: 4 } },
    weight: { base: 12, mods: [{ when: { turn: { min: 40 } }, mul: 1.5 }] },
    cooldown: 16,
    speaker: "narrator",
    background: "bg.bar",
    text: "It's the night the Corvaias ended, [[years ago now|nine years ago|a long time ago now]]. [[Every man in the room|The whole bar]] watches what you drink, and with whom. Drinking with the Vescaris [[costs face|costs you face|costs some face]]. Drinking alone costs loyalty.",
    left: {
      label: "Drink with the Vescaris.",
      meters: { loyalty: "+m", respect: "-m" },
      result: "You buy a round for the Vescari table and drink it with them. Somebody makes a toast to new friends. You drink that too."
    },
    right: {
      label: "Drink alone, for eleven.",
      meters: { respect: "+m", loyalty: "-m" },
      result: "You sit at the end of the bar and order eleven shots and don't drink them. The bartender leaves them there until closing."
    }
  },
  {
    id: "orphan_the_photograph",
    title: "The Photograph",
    tags: ["home", "crew"],
    when: { origin: "orphan" },
    weight: { base: 12, mods: [{ when: { turn: { min: 40 } }, mul: 1.5 }] },
    maxPerRun: 1,
    speaker: "narrator",
    background: "bg.home",
    text: "A [[cousin|second cousin|cousin in Ohio]] mails you a photo of the Corvaia crew [[squinting into the sun|in their good suits|holding cigars]], you on the end. Hanging it [[draws heat|brings heat|draws attention]]. Burning it costs face.",
    left: {
      label: "Hang it in the hall.",
      meters: { respect: "+m", heat: "+s" },
      result: "You hang it in the hall. A soldier who comes by for a card game stops in front of it and counts the faces with his finger."
    },
    right: {
      label: "Burn it in the sink.",
      meters: { loyalty: "+m", respect: "-s" },
      result: "You burn it in the sink and wash the ashes down. You still know every face. You didn't need the photograph for that."
    }
  },
  {
    id: "orphan_the_confession",
    title: "Forgive Me",
    tags: ["crew", "rivals"],
    when: { origin: "orphan", turn: { min: 10 } },
    weight: { base: 12, mods: [{ when: { turn: { min: 40 } }, mul: 1.5 }] },
    maxPerRun: 1,
    speaker: "shooter",
    slots: { shooter: { person: "wiseguy" } },
    background: "bg.bar",
    text: "{shooter}, who was in the second car that night, is drunk at a wake and badly wants to tell you he's sorry. Walking away costs loyalty. Letting him say it [[costs face|costs you face|costs some face]].",
    left: {
      label: "Walk away.",
      meters: { respect: "+m", loyalty: "-s" },
      result: "You walk away while he's still talking. He follows you to the door, then stops. He won't try again, and he won't forget."
    },
    right: {
      label: "Let him say it.",
      meters: { loyalty: "+s", respect: "-m" },
      result: "You let him say it, all of it, crying into your lapel. He feels much better. You go home and sit in the dark until morning."
    }
  },
  {
    id: "orphan_the_godson",
    title: "The Godson",
    tags: ["crew", "home"],
    when: { origin: "orphan", turn: { min: 8 } },
    weight: { base: 12, mods: [{ when: { turn: { min: 40 } }, mul: 1.5 }] },
    maxPerRun: 1,
    speaker: "kid",
    slots: { kid: { person: "kid" } },
    background: "bg.street",
    text: "{kid}, your old captain's son, is nineteen and wants you to vouch for him with the Vescaris. Vouching wins the Deacon and [[draws heat|brings heat|draws attention]]. Paying for college instead [[costs money|costs cash|costs you money]] and the boy's anger.",
    left: {
      label: "Vouch for him.",
      meters: { loyalty: "+m", heat: "+s" },
      result: "You vouch for him. The Deacon is delighted to have another Corvaia, and gives {kid.first} the same routes he gave you."
    },
    right: {
      label: "Send him to college.",
      meters: { cash: "-m", loyalty: "-s" },
      result: "You pay for a year of community college. {kid.first} is furious and goes anyway. His mother sends you a cake every Easter."
    }
  },
  {
    id: "orphan_the_restaurant",
    title: "Table Nine",
    tags: ["collections", "rituals"],
    when: { origin: "orphan" },
    weight: { base: 12, mods: [{ when: { turn: { min: 40 } }, mul: 1.5 }] },
    cooldown: 18,
    speaker: "narrator",
    background: "bg.booth",
    text: "Your route includes the restaurant where the Corvaias ended, with [[new carpet|new wallpaper|a new name]]. The owner pays you at table [[nine|six|four]], on purpose. Taking it standing [[costs face|costs you face|costs some face]]. Counting it at his table [[draws heat|brings heat|draws attention]].",
    left: {
      label: "Take it standing up.",
      meters: { respect: "-m", cash: "+s" },
      result: "You take the envelope standing, at the door, and leave. The owner gives you a little extra, the way you tip at a grave."
    },
    right: {
      label: "Count it at his table.",
      meters: { respect: "+m", heat: "+s" },
      result: "You sit, and count it, slowly, at the table. The owner stands the whole time. He pays early every week after that."
    }
  },
  {
    id: "orphan_name_the_rat",
    title: "Who Talked",
    tags: ["orders", "crew"],
    when: { origin: "orphan", rank: { min: "soldier" }, cast: { deacon: { status: "active" } } },
    weight: { base: 12, mods: [{ when: { turn: { min: 40 } }, mul: 1.5 }] },
    maxPerRun: 1,
    speaker: "deacon",
    background: "bg.linen",
    text: "{deacon|cap} says, [[kindly|very kindly|almost gently]], that somebody in the Corvaia crew talked to the Vescaris before the end, or how did they know [[where to sit|which car|what night]]? Blaming a dead man [[costs face|costs you face|costs some face]]. Denying it [[costs loyalty|costs you loyalty|costs some loyalty]].",
    left: {
      label: "Blame a dead man.",
      meters: { loyalty: "+m", respect: "-m" },
      result: "You give him a name from the row at Holy Cross. He nods, as if he had always known. It's the worst thing you've ever done."
    },
    right: {
      label: "Deny it was you.",
      meters: { loyalty: "-m", respect: "+s" },
      result: "You say it wasn't you. {deacon|cap} says he believes you, and pours you a coffee. You realize he never said who it was."
    }
  },
  {
    id: "orphan_the_old_debt",
    title: "Dead Money",
    tags: ["collections", "money"],
    when: { origin: "orphan", turn: { min: 6 } },
    weight: { base: 12, mods: [{ when: { turn: { min: 40 } }, mul: 1.5 }] },
    maxPerRun: 1,
    speaker: "debtor",
    slots: { debtor: { person: "townsman" } },
    background: "bg.street",
    text: "{debtor} owed the Corvaias eleven thousand when they died, and assumes the debt died with them. You remember the number. Letting it die [[costs money|costs cash|costs you money]]. Collecting it costs loyalty.",
    left: {
      label: "Let it die.",
      meters: { cash: "-m", respect: "-s" },
      result: "You let it go. {debtor.first} never finds out how close it came. You drive past his house sometimes, just to know you could."
    },
    right: {
      label: "Collect it.",
      meters: { cash: "+m", loyalty: "-s" },
      result: "You collect it, with interest, for a crew that doesn't exist. {debtor.first} pays in a daze. The Vescaris hear about it and want their cut."
    }
  },
  {
    id: "orphan_the_priest",
    title: "Holy Cross",
    tags: ["rituals", "home"],
    when: { origin: "orphan", turn: { min: 12 } },
    weight: { base: 10, mods: [{ when: { turn: { min: 40 } }, mul: 1.5 }] },
    maxPerRun: 1,
    speaker: "narrator",
    background: "bg.church",
    text: "The priest who buried eleven Corvaias, [[old now|very old now|retired now]], asks you to confession. He heard the other side's too, and he [[can't sleep|isn't sleeping]]. A donation [[costs money|costs cash|costs you money]]. Going [[draws heat|brings heat|draws attention]].",
    left: {
      label: "Send a donation.",
      meters: { cash: "-m", respect: "+s" },
      result: "You send an envelope for the roof fund instead. The priest cashes it, and says a Mass for eleven names, and adds yours at the end."
    },
    right: {
      label: "Go to confession.",
      meters: { heat: "+s", loyalty: "-m" },
      result: "You go. You tell him nothing he can use, and he tells you nothing he can't. You both feel a little better, and a little worse."
    }
    },

  // ---- Late years (DESIGN.md 6.5: careers that start at 19 run long) ----
  {
    id: "orphan_the_last_grave",
    title: "The Last Plot",
    tags: ["home", "rituals"],
    when: { origin: "orphan", age: { min: 60 } },
    weight: 60,
    cooldown: 6,
    speaker: "narrator",
    background: "bg.church",
    text: "The cemetery calls about the Corvaia plots. You bought twelve, young and angry, and eleven are full. Keep the last, and the crew sees you measuring yourself for it. Sell it, and they see you forget the eleven.",
    left: {
      label: "Keep the last plot.",
      meters: { respect: "-xl", loyalty: "+s" },
      result: "You keep it, and start visiting on Sundays to look at it. The crew sees you spending Sundays with the dead, and starts planning the weekdays."
    },
    right: {
      label: "Sell the last plot.",
      meters: { loyalty: "-xl", cash: "+s" },
      result: "You sell it to a dentist's widow. The old Corvaia men would have hated that. So does your crew, who decide you have stopped believing in anything."
    }
  },
  {
    id: "orphan_the_old_colors_fade",
    title: "Nobody Remembers",
    tags: ["crew", "rituals"],
    when: { origin: "orphan", age: { min: 63 } },
    weight: 60,
    cooldown: 6,
    speaker: "narrator",
    background: "bg.bar",
    text: "At the club a kid asks who the Corvaias were. Only you know. Tell it again, and you're the old man with the old story. Don't, and eleven men are gone for good.",
    left: {
      label: "Let the story die.",
      meters: { loyalty: "-xl", heat: "+s" },
      result: "You say they were some guys, a long time ago. The kid nods. That night you can't sleep, and in the morning you don't want the job anymore."
    },
    right: {
      label: "Tell it again.",
      meters: { respect: "-xl", heat: "+m" },
      result: "You tell it all, the night and the cars. The kid listens politely and repeats it wrong to his friends. You're a story now, and stories retire."
    }
  }
]);
