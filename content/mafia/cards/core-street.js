// Shared core cards for the street ranks (Associate and Soldier): the work itself.
// Collections, scores, disputes, and orders. The first tag is the card's family.
// Where a card has a restrained choice and a forceful one, restraint is on the left.
Game.pack("mafia").cards([

  // ================= collections =================
  {
    id: "core_short_again",
    title: "Short Again",
    tags: ["collections"],
    when: { rank: { max: "soldier" } },
    speaker: "owner",
    slots: {
      owner:  { person: "civilian" },
      shop:   { pool: "business", tags: ["protected"] },
      excuse: { pool: "excuse.short" }
    },
    text: "{owner} from {shop} is short again. {owner.he|cap} {excuse}. Giving {owner.him} a week looks soft to the crew. An example closes the shop and brings heat.",
    left: {
      label: "Give {owner.him} a week.",
      meters: { respect: "-l", cash: "-s" },
      schedule: [{ card: "csq_short_pays_back", in: [4, 10], chance: 0.5, carry: ["owner", "shop"], note: "{owner.first} knows you covered {owner.his} week." }],
      add: { style_generous: 1 },
      result: "You cover the difference yourself. Nobody says anything, which is how you know they noticed."
    },
    right: {
      label: "Make an example.",
      meters: { respect: "+m", heat: "+s" },
      schedule: [{ card: "csq_owner_talks", in: [3, 8], chance: 0.35, carry: ["owner", "shop"] }],
      add: { style_violent: 1 },
      result: "{shop|cap} is closed for two weeks. After that {owner.first} pays on time, with {owner.his} left hand."
    }
  },
  {
    id: "core_instead_of_money",
    title: "Worth Double",
    tags: ["collections"],
    when: { rank: { max: "soldier" } },
    speaker: "debtor",
    slots: {
      debtor: { person: "townie" },
      trade:  { pool: "trade" },
      sum:    { pool: "sum", tags: ["mid"] },
      barter: { pool: "barter" }
    },
    background: "bg.booth",
    text: "{debtor}, {trade}, owes {sum} and has brought {barter} instead. Marking it paid costs you the difference. Cash on top [[brings heat|draws heat|brings the police]].",
    left: {
      label: "Take it. Mark it paid.",
      meters: { cash: "-m", loyalty: "+s" },
      schedule: [{ card: "csq_worth_double", in: [5, 12], chance: 0.5, carry: ["debtor", "barter"], note: "{debtor.first} will tell the whole street you called it square." }],
      result: "You make up the difference out of your own pocket and write PAID. You now own it. You don't want it."
    },
    right: {
      label: "Take it, and the money too.",
      meters: { cash: "+l", heat: "+s" },
      schedule: [{ card: "csq_the_double_count", in: [3, 8], chance: 0.5, carry: ["debtor"] }],
      add: { style_greedy: 1 },
      result: "You keep the goods as interest and walk {debtor.him} to the bank for the rest. {debtor.he|cap} cries in the line. People look."
    }
  },
  {
    id: "core_the_wake",
    title: "A Room Full of Envelopes",
    tags: ["collections", "rituals"],
    when: { rank: { max: "soldier" } },
    speaker: "crumbs",
    slots: {
      dead: { person: "townie" },
      sum:  { pool: "sum", tags: ["mid"] }
    },
    background: "bg.church",
    text: "{dead} died owing {sum}. At tonight's wake the family will have a room full of envelopes by nine. Collecting at a wake shames you. Writing it off costs your end.",
    left: {
      label: "Collect at the wake.",
      meters: { cash: "+l", loyalty: "+s", respect: "-m" },
      schedule: [{ card: "csq_the_widow_remembers", in: [4, 10], chance: 0.5, carry: ["dead"] }],
      add: { style_greedy: 1 },
      result: "You count it in the coat room, by the umbrellas. The old-timers see you come out. One of them spits, indoors."
    },
    right: {
      label: "Write it off.",
      meters: { cash: "-m", loyalty: "-s", respect: "+s" },
      result: "You sign the book, kneel, and leave. {crumbs} takes the loss out of your end and calls it tuition."
    }
  },
  {
    id: "core_double_dipped",
    title: "Paying Twice",
    tags: ["collections", "rivals"],
    when: { rank: { max: "soldier" } },
    speaker: "owner",
    slots: {
      owner: { person: "civilian" },
      shop:  { pool: "business", tags: ["protected"] },
      rival: { pool: "rival.crew" }
    },
    text: "{owner} at {shop} pays twice: you, and {rival}, who said you'd retired. Going after {rival} [[draws heat|brings heat|draws the heat]]. Taking it to {crumbs} [[costs face|costs you face|costs some face]].",
    left: {
      label: "Go and find them.",
      meters: { respect: "+l", heat: "+s", loyalty: "-s" },
      schedule: [{ card: "csq_the_rival_crew", in: [3, 8], chance: 0.5, carry: ["rival", "shop"] }],
      add: { style_violent: 1 },
      result: "You find their collector eating lunch and feed him the receipt book, page by page. {owner.first} pays one crew now."
    },
    right: {
      label: "Take it to {crumbs}.",
      meters: { loyalty: "+m", respect: "-l" },
      result: "{crumbs} makes two phone calls and it stops. He also mentions, to everyone, that you came to him with it."
    }
  },
  {
    id: "core_cop_owes",
    title: "A Cop Who Owes",
    tags: ["collections", "law"],
    when: { rank: { max: "soldier" }, flags: { lacks: ["owes_from_cop"] } },
    speaker: "cop",
    slots: {
      cop: { person: "cop" },
      sum: { pool: "sum", tags: ["mid"] }
    },
    background: "bg.precinct",
    text: "{cop}, a Fourth Precinct patrolman, owes the book {sum} and has stopped answering {cop.his} pager. You hold the paper now. Forgiving it buys a cop. Collecting makes an enemy in uniform.",
    left: {
      label: "Forgive it. Keep the marker.",
      meters: { cash: "-m", heat: "-m" },
      schedule: [{ card: "csq_the_marker_pays", in: [6, 16], chance: 0.6, carry: ["cop"], note: "{cop.first} owes you a marker, and {cop.he} knows it." }],
      set: ["owes_from_cop"],
      result: "You tear up the slip where {cop.he} can watch. {cop.he|cap} understands exactly what {cop.he} has just bought, and from whom."
    },
    right: {
      label: "Collect like anyone else.",
      meters: { cash: "+m", heat: "+m" },
      schedule: [{ card: "csq_the_cop_remembers", in: [4, 10], chance: 0.5, carry: ["cop"], note: "{cop.first} paid. {cop.he|cap} will remember your face." }],
      result: "{cop.he|cap} pays, in full, out of a locker. Then {cop.he} tells the whole squad room what you look like."
    }
  },
  {
    id: "core_the_marker",
    title: "The Desk Sergeant's Clock",
    tags: ["law", "favors"],
    when: { rank: { max: "soldier" }, flags: { has: ["owes_from_cop"] }, since: { owes_from_cop: { min: 3 } } },
    weight: 20,
    speaker: "narrator",
    background: "bg.precinct",
    text: "The cop whose marker you're holding is working the desk at the Fourth Precinct the night [[two|two|three]] detectives bring you in. Using the marker gets you out tonight and spends it. A night in the cell saves it for something bigger.",
    left: {
      label: "Use the cop to get out.",
      meters: { heat: "-l", loyalty: "-s" },
      clear: ["owes_from_cop"],
      result: "Your name never makes the book. {crumbs} had plans for that marker, bigger than one night. He tells you so."
    },
    right: {
      label: "Save the favor. Sit in jail.",
      meters: { heat: "+s", respect: "+s" },
      add: { style_quiet: 1 },
      result: "You shake your head, barely. You do nineteen hours on a bench. The marker stays in your pocket, getting more valuable."
    }
  },

  // ================= scores =================
  {
    id: "core_the_truck",
    title: "Keys in the Visor",
    tags: ["scores"],
    when: { rank: { max: "soldier" }, flags: { lacks: ["did_truck_job"] } },
    speaker: "renzo",
    slots: {
      swag:   { pool: "swag" },
      driver: { person: "townsman" }
    },
    background: "bg.night",
    text: "{renzo}'s driver, {driver}, will leave {swag} at the rest stop for a fifth. He has also told his brother-in-law. Taking it means heat if he talks. Passing [[looks timid|looks scared|reads as timid]].",
    left: {
      label: "Pass. Too many mouths.",
      meters: { respect: "-s", heat: "-s" },
      result: "{renzo} does it with somebody else and tells people you're careful. He doesn't mean it as a compliment."
    },
    right: {
      label: "Take the truck.",
      meters: { cash: "+l", heat: "+m" },
      schedule: [{ card: "csq_the_boat", in: [4, 12], chance: 0.5, carry: ["driver"] }],
      set: ["did_truck_job"],
      result: "It goes like a delivery. {driver.first} reports it stolen from a diner, with pie on his chin. The brother-in-law buys a boat."
    }
  },
  {
    id: "core_the_driver_talks",
    title: "They Bought Him Lunch",
    tags: ["scores", "law"],
    when: { rank: { max: "soldier" }, flags: { has: ["did_truck_job"] }, since: { did_truck_job: { min: 3 } } },
    weight: 24,
    speaker: "narrator",
    background: "bg.precinct",
    text: "The driver from the rest stop job has been questioned [[twice|twice now|two times this month]]. The second time they kept him [[six|seven|five]] hours and bought him [[lunch|lunch|a steak sandwich]]. A word with him means hurting him. A lawyer [[costs money|costs cash|costs you money]] and keeps him sweet.",
    left: {
      label: "Have a word with him.",
      meters: { heat: "+s", respect: "+m" },
      clear: ["did_truck_job"],
      add: { style_violent: 1 },
      result: "You hold his hand flat on his own stove until he remembers who his friends are. He drives one-handed for a month."
    },
    right: {
      label: "Pay for his lawyer.",
      meters: { cash: "-m", heat: "-m" },
      clear: ["did_truck_job"],
      result: "A lawyer in a good suit walks him out. He goes quiet and stays quiet. Lunch, it turns out, can be outbid."
    }
  },
  {
    id: "core_the_fence",
    title: "Thirty Cents on the Dollar",
    tags: ["scores", "money"],
    when: { rank: { max: "soldier" } },
    speaker: "fence",
    slots: {
      fence: { person: "wiseguy" },
      swag:  { pool: "swag" }
    },
    background: "bg.docks",
    text: "You're sitting on {swag} in a garage. {fence} offers thirty cents on the dollar, today, which [[costs face|costs you face|costs some face]]. The docks pay fifty, and cost loyalty when {crumbs} hears.",
    left: {
      label: "Take the thirty cents.",
      meters: { cash: "+m", respect: "-s" },
      schedule: [{ card: "csq_the_fence_again", in: [5, 12], chance: 0.5, carry: ["fence"] }],
      result: "{fence.first} pays in small bills and whistles while he loads. By Friday everyone knows what you settled for."
    },
    right: {
      label: "Take it to the docks.",
      meters: { cash: "+l", loyalty: "-m" },
      result: "The Local pays fifty and asks no questions. They didn't need to. {crumbs} hears you went outside the crew."
    }
  },
  {
    id: "core_inside_man",
    title: "Watchmen Want a Third",
    tags: ["scores"],
    when: { rank: { max: "soldier" } },
    speaker: "guard",
    slots: { guard: { person: "townsman" } },
    background: "bg.docks",
    text: "{guard}, a watchman at the cold storage on Gantry Street, says the alarm has been broken since [[March|the flood|the last guy quit]] and he wants a third. A third keeps him happy. A tenth keeps more, and gives him a reason to talk.",
    left: {
      label: "Give him his third.",
      meters: { cash: "+m", heat: "+s" },
      result: "Two hours, one truck, no noise. {guard.first} gets his third in an envelope and ties himself up, badly, for the look of it."
    },
    right: {
      label: "Give him a tenth.",
      meters: { cash: "+l", heat: "+m" },
      schedule: [{ card: "csq_the_watchman", in: [3, 8], chance: 0.5, carry: ["guard"], note: "{guard.first} took the tenth, and {guard.he} saw your face." }],
      add: { style_greedy: 1 },
      result: "He takes the tenth. He also takes a long time to tell the detectives he saw nothing, and he says it without conviction."
    }
  },
  {
    id: "core_the_house",
    title: "A Light Downstairs",
    tags: ["scores"],
    when: { rank: { max: "soldier" } },
    speaker: "narrator",
    background: "bg.night",
    slots: { day: { pool: "day" } },
    text: "The [[house|big house|split-level]] on [[Quarry Hill|Linden Avenue|the Heights]] should be empty until {day}. You're in the upstairs hall with a pillowcase when a man downstairs asks the dog what it's barking at. Going down [[means heat|brings heat|means trouble]]. The window means [[leaving empty|leaving with nothing|going home empty]].",
    left: {
      label: "Go down and deal with him.",
      meters: { cash: "+l", heat: "+l" },
      schedule: [{ card: "csq_the_homeowner", in: [4, 10], chance: 0.5, note: "The man in the kitchen chair saw your face." }],
      add: { style_violent: 1 },
      result: "You tie him to a kitchen chair with his own extension cord. He asks you not to hurt the dog. The dog has lost interest."
    },
    right: {
      label: "Out the window, empty.",
      meters: { respect: "-m", cash: "-s" },
      result: "You land in a hedge. The crew hears about the hedge before you're back across the bridge."
    }
  },
  {
    id: "core_tannery_row",
    title: "A Game Run by Nobody",
    tags: ["scores", "crew"],
    when: { rank: { max: "soldier" }, flags: { lacks: ["did_side_score"] } },
    speaker: "renzo",
    slots: { day: { pool: "day" } },
    background: "bg.night",
    text: "{renzo} knows a card game on Tannery Row run by [[a retired fireman|two brothers|a dentist]], with [[eight|nine|eleven]] thousand on the table most {day}s. He wants it, [[just you two|just the two of you|no one else]]. Skipping {crumbs} doubles your end and cheats him. Asking first [[costs a third|costs you a third|gives up a third]].",
    left: {
      label: "Rob it quietly. Split two ways.",
      meters: { cash: "+l", loyalty: "-l" },
      schedule: [{ card: "csq_tannery_row_found_out", in: [4, 12], chance: 0.5 }],
      set: ["did_side_score"],
      cast: { renzo: { bond: 1 } },
      result: "Two masks, one shotgun, four minutes. Nobody gets hurt but a table. You split it in a car that smells like fear and aftershave."
    },
    right: {
      label: "Clear it with {crumbs} first.",
      meters: { cash: "+m", loyalty: "+s" },
      cast: { renzo: { bond: -1 } },
      result: "{crumbs} blesses it and takes the first third. {renzo} takes his end without looking at you. “You and your manners,” he says."
    }
  },
  {
    id: "core_who_took_the_game",
    title: "He'd Love to Meet Them",
    tags: ["crew", "money"],
    when: { rank: { max: "soldier" }, flags: { has: ["did_side_score"] }, since: { did_side_score: { min: 3 } } },
    weight: 24,
    speaker: "crumbs",
    background: "bg.bakery",
    text: "{crumbs} heard two guys took off a card game on Tannery Row, and tells the crew he'd love to meet them. {renzo} is looking at you. Confessing costs the cut and your pride. Silence keeps the money and the risk.",
    left: {
      label: "Confess. Hand over his cut.",
      meters: { cash: "-m", loyalty: "+s" },
      clear: ["did_side_score"],
      result: "You put an envelope on his desk and say nothing. He weighs it in his hand. “Late,” he says, “is a kind of on time.”"
    },
    right: {
      label: "Say nothing. Keep the money.",
      meters: { loyalty: "-m", heat: "+s" },
      clear: ["did_side_score"],
      result: "You drink it slowly. One of the card players describes two men to a detective, and one of them is about your height."
    }
  },

  {
    id: "core_found_money",
    title: "Somebody's Bad Night",
    tags: ["money", "scores"],
    when: { rank: { max: "soldier" } },
    speaker: "narrator",
    slots: { sum: { pool: "sum", tags: ["big"] } },
    background: "bg.night",
    text: "The car you took off Kiln Street has a [[gym bag|bowling bag|paper sack]] in the trunk: {sum} and [[a betting slip|two betting slips|a betting ledger]] from a book that isn't yours. Keeping it means the other book [[comes asking|comes looking|starts asking]]. Handing it over [[earns trust|earns you trust|buys trust]], and a tenth.",
    left: {
      label: "Bring it to {crumbs}.",
      meters: { cash: "+s", loyalty: "+m", respect: "-s" },
      schedule: [{ card: "csq_the_finders_fee", in: [5, 12], chance: 0.6, note: "You brought the bag back. Upstairs will hear who did." }],
      result: "{crumbs} counts it, gives you a tenth, and makes some calls about the slip. The crew calls you the Boy Scout for a month."
    },
    right: {
      label: "Keep it. Say nothing.",
      meters: { cash: "+l", heat: "+m" },
      schedule: [{ card: "csq_the_gym_bag", in: [4, 10], chance: 0.5 }],
      add: { style_greedy: 1 },
      result: "You keep it. Two days later a man from the other book is going door to door on Kiln Street, asking about his car."
    }
  },
  {
    id: "core_christmas_envelopes",
    title: "From All of Us",
    tags: ["collections", "rituals"],
    when: { rank: { max: "soldier" }, season: "winter" },
    weight: 16,
    cooldown: 4,
    speaker: "owner",
    slots: {
      owner: { person: "civilian" },
      shop:  { pool: "business", tags: ["protected"] }
    },
    background: "bg.street",
    text: "Christmas on the route. {owner} at {shop} hands over the thickest envelope and asks to skip January. Keeping January [[costs face|costs you face|costs some face]]. Skipping it [[costs loyalty|costs you loyalty|costs some loyalty]] upstairs.",
    left: {
      label: "Take it. January stays due.",
      meters: { cash: "+l", respect: "-s" },
      add: { style_greedy: 1 },
      result: "You wish {owner.him} a merry Christmas. On the first of January you're back at opening, like always, and the card is in the trash."
    },
    right: {
      label: "Take it. Skip January.",
      meters: { cash: "+m", loyalty: "-s" },
      add: { style_generous: 1 },
      result: "You skip January for {owner.first}. {crumbs} doesn't skip anything, and he makes up the difference out of your end."
    }
  },

  // ================= disputes =================
  {
    id: "core_the_insult",
    title: "Not a True Story, Mostly",
    tags: ["disputes"],
    when: { rank: { max: "soldier" } },
    speaker: "loud",
    slots: {
      loud: { person: "wiseguy" },
      bar:  { pool: "bar" }
    },
    background: "bg.bar",
    text: "At {bar}, {loud} tells a story about you with the whole room listening. In the story you [[cry|run|pay full price|ask permission]]. Laughing along [[costs face|costs you face|costs some face]]. Hitting him costs heat.",
    left: {
      label: "Let him finish. Laugh.",
      meters: { respect: "-l", loyalty: "+s" },
      schedule: [{ card: "csq_the_story_grows", in: [5, 12], chance: 0.4, carry: ["loud", "bar"] }],
      result: "You laugh louder than anyone. {crumbs} likes that: no noise, no mess. The story is told again on Thursday."
    },
    right: {
      label: "Beat him in front of everyone.",
      meters: { respect: "+l", heat: "+s" },
      schedule: [{ card: "csq_the_loud_one", in: [4, 10], chance: 0.5, carry: ["loud", "bar"], note: "{loud.first} has a broken nose and a story to tell." }],
      add: { style_violent: 1 },
      result: "You break his nose on the rim of his own glass. He finishes the story through a bar towel, with a new ending."
    }
  },
  {
    id: "core_the_ruling",
    title: "The Ruling",
    tags: ["disputes"],
    when: { rank: { max: "soldier" } },
    speaker: "crumbs",
    slots: {
      other: { person: "wiseguy" },
      sum:   { pool: "sum", tags: ["small"] }
    },
    background: "bg.bakery",
    text: "{crumbs} hears both sides over a [[roll|pastry|cannoli]] and rules against you. You're to pay {other} {sum} and shake his hand. Shaking makes you look small. [[Refusing|Saying no|Turning it down]] defies the ruling.",
    left: {
      label: "Pay, and shake his hand.",
      meters: { cash: "-s", loyalty: "+m", respect: "-s" },
      result: "You shake, and you make it look easy. {crumbs} watches your face the whole time, and finds nothing on it."
    },
    right: {
      label: "Pay, but refuse the handshake.",
      meters: { cash: "-s", respect: "+m", loyalty: "-m" },
      schedule: [{ card: "csq_the_other_side", in: [4, 10], chance: 0.5, carry: ["other"] }],
      result: "You put the money on the table and your hands in your pockets. {other.first} takes it. {crumbs} takes note."
    }
  },
  {
    id: "core_the_parking_space",
    title: "Forty Years Between Them",
    tags: ["disputes", "crew"],
    when: { rank: { max: "soldier" } },
    speaker: "a",
    slots: {
      a:   { person: "wiseguy" },
      b:   { person: "wiseguy", unlike: "a" },
      day: { pool: "day" }
    },
    background: "bg.bakery",
    text: "{a} and {b.first} {b.last} haven't spoken since {day}, over a parking space. {crumbs} made it your problem. Giving up your own space costs you. Scolding them costs their goodwill.",
    left: {
      label: "Give up your own space.",
      meters: { loyalty: "+m", respect: "-s" },
      schedule: [{ card: "csq_the_space_paid", in: [6, 14], chance: 0.6, carry: ["a"] }],
      result: "Now they both have a space and you park by the dumpsters. Peace has a smell, and you get to know it."
    },
    right: {
      label: "Tell them both to grow up.",
      meters: { respect: "+s", loyalty: "-m" },
      result: "They're so offended that they make up, in order to be offended together. {crumbs} gets two complaints about your mouth."
    }
  },

  // ================= orders =================
  {
    id: "core_the_shovel",
    title: "Deep",
    tags: ["orders"],
    when: { rank: { max: "soldier" } },
    speaker: "crumbs",
    background: "bg.night",
    text: "{crumbs} hands you a shovel and an address [[in the marsh past the rail yard|out past the county dump|on the old landfill road]]. The trunk is already [[loaded|loaded and wrapped|loaded, and heavy]]. “Deep,” he says. Deep takes all night. Shallow gets you home by two, and gets found.",
    left: {
      label: "Dig deep. Take all night.",
      meters: { loyalty: "+l", cash: "-m" },
      add: { style_quiet: 1 },
      result: "Six feet, in clay, in the dark. He goes in wrapped in a painter's tarp, shoes first. You sleep through your pickups, with ruined hands."
    },
    right: {
      label: "Dig fast. Be home by two.",
      meters: { heat: "+l", loyalty: "-s" },
      result: "Three feet and some rocks on top. You're in bed by two. In April, a man walking a beagle has a very bad morning."
    }
  },
  {
    id: "core_the_shoebox",
    title: "Don't Think About It",
    tags: ["orders"],
    when: { rank: { max: "soldier" }, flags: { lacks: ["knows_shoebox"] } },
    speaker: "crumbs",
    slots: { day: { pool: "day" } },
    background: "bg.home",
    text: "{crumbs} gives you a taped shoebox to hold until {day}. It weighs about what [[a brick|a Bible|a bowling pin|a cat]] weighs, and it [[ticks, a little|smells of bleach|rattles like teeth|is slightly warm]]. “Don't open it, don't lose it, don't think about it.”",
    left: {
      label: "Open it.",
      meters: { loyalty: "-m", heat: "-s" },
      set: ["knows_shoebox"],
      result: "You tape it back exactly as it was. You wish you hadn't looked. It's a while before you can eat anything with a bone in it."
    },
    right: {
      label: "Hide it. Don't look inside.",
      meters: { loyalty: "+m", heat: "+s" },
      result: "It sits behind your shoes for a week. You sleep on the couch, farther from the closet. Then he takes it back, and that's all."
    }
  },
  {
    id: "core_did_you_look",
    title: "Almost a Question",
    tags: ["orders", "crew"],
    when: { rank: { max: "soldier" }, flags: { has: ["knows_shoebox"] }, since: { knows_shoebox: { min: 2 } } },
    weight: 24,
    speaker: "crumbs",
    background: "bg.bakery",
    text: "{crumbs} takes the shoebox back and turns it over in his hands, looking at the [[tape|tape|packing tape]]. “You didn't look,” he says. It's [[almost a question|nearly a question|not quite a question]]. A lie works only if he believes it. The truth [[costs his trust|loses his trust|costs you his trust]].",
    left: {
      label: "Say you didn't look.",
      meters: { loyalty: "+s", respect: "-m" },
      clear: ["knows_shoebox"],
      cast: { crumbs: { bond: -1 } },
      result: "He nods and runs his thumb along the tape, where the seam doesn't quite meet. He never gives you a box again."
    },
    right: {
      label: "Admit you looked.",
      meters: { loyalty: "-m", respect: "+m" },
      clear: ["knows_shoebox"],
      cast: { crumbs: { bond: 1 } },
      result: "He's quiet a long time. “Everybody looks,” he says. “You're the first one who said.” He doesn't say whether that's good."
    }
  },
  {
    id: "core_the_airport",
    title: "Four Stores",
    tags: ["orders"],
    when: { rank: { max: "soldier" } },
    speaker: "crumbs",
    slots: {
      shop: { pool: "business", tags: ["protected"] },
      kid:  { person: "kid" }
    },
    background: "bg.street",
    text: "{crumbs}'s sister-in-law flies in from [[Tampa|Phoenix|Buffalo]] and needs driving to four stores, all day, the day {shop} pays. Driving her costs the collection. Sending {kid.first} insults {crumbs}'s family.",
    left: {
      label: "Drive her.",
      meters: { loyalty: "+m", cash: "-s" },
      schedule: [{ card: "csq_the_sister_in_law", in: [8, 16], chance: 0.4, note: "{crumbs}'s sister-in-law liked you. She'll be back." }],
      result: "Nine hours. You learn about her hip, her neighbors, and a lawsuit. {crumbs} says you're a saint. Saints aren't paid."
    },
    right: {
      label: "Send {kid.first}. Go collect.",
      meters: { cash: "+s", loyalty: "-m" },
      result: "You collect. {kid.first} leaves her at the wrong terminal for an hour, and {crumbs} hears about it in two languages."
    }
  },
  {
    id: "core_the_torch",
    title: "Worth More as a Fire",
    tags: ["orders"],
    when: { rank: { max: "soldier" } },
    speaker: "crumbs",
    slots: {
      shop: { pool: "business", tags: ["protected"] },
      day:  { pool: "day" }
    },
    background: "bg.night",
    text: "The owner of {shop} is three months behind, and {crumbs} agrees it's worth more as a fire, {day} night. Two families live upstairs. Burning it brings heat and risks the tenants. Stalling costs your piece.",
    left: {
      label: "Burn it {day} night.",
      meters: { loyalty: "+m", cash: "+m", heat: "+l" },
      schedule: [{ card: "csq_the_fire_marshal", in: [4, 10], chance: 0.5, carry: ["shop"] }],
      result: "You knock on both doors first. The woman with the piano asks if there's time to get her cat. There is. The fire marshal writes “suspicious.”"
    },
    right: {
      label: "Stall. Don't burn it.",
      meters: { loyalty: "-m", cash: "-s" },
      result: "You blame the weather for three weeks. Somebody else gets the job, and your piece of the insurance."
    }
  },
  {
    id: "core_the_beating",
    title: "Since Second Grade",
    tags: ["orders"],
    when: { rank: { max: "soldier" } },
    speaker: "crumbs",
    slots: { target: { person: "kid" } },
    background: "bg.home",
    text: "{target} insulted {crumbs}'s mother at a christening. You're to break something he uses. You've known {target.first} since second grade. Warning him off betrays {crumbs}. Doing it costs you a friend.",
    left: {
      label: "Tell him to leave town.",
      meters: { loyalty: "-l", heat: "-s" },
      schedule: [{ card: "csq_the_bus_back", in: [8, 16], chance: 0.5, carry: ["target"], note: "You told {crumbs} you never found {target.first}." }],
      result: "He's on a bus by midnight. You tell {crumbs} you couldn't find him. {crumbs} asks where you looked, and waits for the list."
    },
    right: {
      label: "Break his hand. Properly.",
      meters: { loyalty: "+l", respect: "+s", heat: "+s" },
      schedule: [{ card: "csq_the_brother", in: [6, 14], chance: 0.4, carry: ["target"] }],
      add: { style_violent: 1 },
      result: "Two fingers, right hand, on the edge of his own kitchen table. He holds the hand out for you, to get it over with. Nobody mentions the bike."
    }
  }
]);
