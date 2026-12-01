// Scheduled consequence cards. Each one is queued by a choice on an earlier card
// (its `schedule`), lands a few seasons later, and shows where it came from.
// Carried slots bring back the same person and place. See DESIGN.md section 12.
Game.pack("mafia").cards([

  // ---- From Short Again (core_short_again) ----
  {
    id: "csq_short_pays_back",
    kind: "scheduled",
    title: "Paid Back",
    tags: ["collections", "favors"],
    speaker: "owner",
    slots: { owner: { person: "civilian" }, shop: { pool: "business", tags: ["protected"] } },
    background: "bg.street",
    warning: "{renzo} says {owner.first} from {shop} has been asking around about you. Nicely, for once.",
    text: "{owner} from {shop} comes to the bakery with the week you covered, in an envelope, plus a little more. {owner.he|cap} says it the way people say a prayer they have practiced. The crew is watching again.",
    left: {
      label: "Take the money.",
      meters: { cash: "+m", respect: "-s" },
      result: "You count it in front of everyone. It's exactly right. {owner.first} leaves lighter, and the crew decides you're a banker."
    },
    right: {
      label: "Refuse it. Keep the favor.",
      meters: { respect: "+m", cash: "-s" },
      result: "{owner.first} puts the envelope away very slowly. From then on {shop} saves you the good ones, and tells you who has been asking."
    }
  },
  {
    id: "csq_owner_talks",
    kind: "scheduled",
    title: "A Concerned Citizen",
    tags: ["law", "collections"],
    speaker: "narrator",
    slots: { owner: { person: "civilian" }, shop: { pool: "business", tags: ["protected"] } },
    background: "bg.precinct",
    warning: "{renzo} says {owner} has been going into the precinct on Tuesdays.",
    text: "{owner} from {shop} has been seen going into the precinct on Tuesdays. Three Tuesdays now. {owner.he|cap} still pays on time, with the left hand.",
    left: {
      label: "Pay {owner.him} a visit.",
      meters: { respect: "+s", heat: "+m" },
      add: { style_violent: 1 },
      result: "{owner.first} stops going out on Tuesdays. Or at all."
    },
    right: {
      label: "Leave it. {owner.he|cap} knows nothing.",
      meters: { heat: "+s", loyalty: "-s" },
      result: "A statement goes in a folder. The folder goes in a drawer. Drawers get opened."
    }
  },

  // ---- From Since Second Grade (core_the_beating) ----
  {
    id: "csq_the_bus_back",
    kind: "scheduled",
    title: "Wrong Way Bus",
    tags: ["crew", "disputes"],
    speaker: "target",
    slots: { target: { person: "kid" } },
    background: "bg.street",
    warning: "{renzo} says somebody saw {target.first} at the bus station, coming the wrong way.",
    text: "{target} is back from wherever the bus took him, with a mustache that fools nobody. He's working at his uncle's tire shop. {crumbs} hasn't heard yet. {crumbs} hears everything eventually.",
    left: {
      label: "Put him back on a bus.",
      meters: { loyalty: "-m", cash: "-s" },
      result: "You buy the ticket yourself. {target.first} cries a little at the station. This time he takes the mustache with him."
    },
    right: {
      label: "Tell {crumbs} where he is.",
      meters: { loyalty: "+m", respect: "-m" },
      result: "{crumbs} sends somebody else, which is a mercy to you and not to {target.first}. The tire shop closes for a week."
    }
  },
  {
    id: "csq_the_brother",
    kind: "scheduled",
    title: "Which Hand",
    tags: ["disputes"],
    speaker: "narrator",
    slots: { target: { person: "kid" } },
    background: "bg.night",
    warning: "{renzo} says {target.first} has a brother, and the brother is home from the service.",
    text: "{target.first}'s older brother is home from the service, with a crew cut and nothing to do. He has been asking the bars on Kiln Street which hand it was, and who.",
    left: {
      label: "Pay off the brother.",
      meters: { cash: "-m", respect: "-s" },
      result: "You send a doctor's bill and some extra through their mother. The brother takes it. He doesn't stop asking, but he asks more quietly."
    },
    right: {
      label: "Find him first.",
      meters: { respect: "+m", heat: "+m" },
      add: { style_violent: 1 },
      result: "You find him at the second bar. It's short. He goes back to the service early, and the bars on Kiln Street stop answering questions."
    }
  },

  // ---- From Worth More as a Fire (core_the_torch) ----
  {
    id: "csq_the_fire_marshal",
    kind: "scheduled",
    title: "Suspicious",
    tags: ["law"],
    speaker: "narrator",
    slots: { shop: { pool: "business", tags: ["protected"] } },
    background: "bg.precinct",
    warning: "{renzo} says a fire marshal has been taking pictures of what is left of {shop}.",
    text: "The fire marshal who wrote “suspicious” about {shop} has kept at it. He has the insurance file, a burned gas can, and a woman upstairs who remembers you knocking. She was very grateful. She told him so.",
    left: {
      label: "Pay the marshal.",
      meters: { cash: "-m", heat: "-m" },
      result: "The marshal finds that the wiring was very old. He also finds a new boat. His report is two pages shorter than it was."
    },
    right: {
      label: "Ignore the marshal.",
      meters: { heat: "+s", loyalty: "+s" },
      result: "The file goes to a grand jury and sits there, which is where files go to get old. You're in it, on page nine, being polite."
    }
  },

  // ---- From Keys in the Visor (core_the_truck) ----
  {
    id: "csq_the_boat",
    kind: "scheduled",
    title: "The Boat",
    tags: ["law", "scores"],
    speaker: "driver",
    slots: { driver: { person: "townsman" } },
    background: "bg.docks",
    warning: "{renzo} says {driver.first}'s brother-in-law has a new boat and a big mouth.",
    text: "{driver.first}'s brother-in-law paid cash for his boat and named it after the rest stop past the bridge. He gives tours. {driver} calls you from a payphone, sounding like a man in a closet.",
    left: {
      label: "Tell him to lose the boat.",
      meters: { heat: "-m", respect: "-s" },
      result: "The boat gets a new name and a new owner, in that order. The brother-in-law takes up fishing from the shore."
    },
    right: {
      label: "Let him sail.",
      meters: { heat: "+s", loyalty: "+s" },
      result: "He sails all summer. In September a man from the insurance company asks for a tour, and gets the full one."
    }
  },

  // ---- From Thirty Cents on the Dollar (core_the_fence) ----
  {
    id: "csq_the_fence_again",
    kind: "scheduled",
    title: "A Regular",
    tags: ["money", "scores"],
    speaker: "fence",
    slots: { fence: { person: "wiseguy" } },
    background: "bg.street",
    warning: "{renzo} says {fence.first} has been telling people you're easy to deal with.",
    text: "{fence} is back. He liked doing business with you so much that he has told people, and now he has a list of things they'd like to sell you, and a better number. Thirty-five cents.",
    left: {
      label: "Sell to {fence.first} again.",
      meters: { cash: "+m", respect: "-s" },
      result: "Thirty-five cents, small bills, whistling. You're his favorite customer. That isn't a thing anybody in the crew wants to be."
    },
    right: {
      label: "Find a better fence.",
      meters: { respect: "+s", cash: "+s", loyalty: "-s" },
      result: "You find a woman in the Heights who pays forty and doesn't whistle. {fence.first} tells people you have changed."
    }
  },

  // ---- From Forty Years Between Them (core_the_parking_space) ----
  {
    id: "csq_the_space_paid",
    kind: "scheduled",
    title: "By the Dumpsters",
    tags: ["crew", "favors"],
    speaker: "a",
    slots: { a: { person: "wiseguy" } },
    background: "bg.bakery",
    warning: "{renzo} says {a.first} has been talking you up to {crumbs}.",
    text: "{a} has been parking in your old space for a season and feeling bad about it, which for {a.him} is new. Today {a.he} finds you by the dumpsters with an envelope, and a look like a man returning a book.",
    left: {
      label: "Take the envelope.",
      meters: { cash: "+m", respect: "-s" },
      result: "It's more than a parking space is worth. {a.first} looks relieved. Debts bother {a.him} more than you would think."
    },
    right: {
      label: "Ask for a favor instead.",
      meters: { loyalty: "+m", cash: "-s" },
      result: "{a.first} puts in a word with {crumbs}, a long one, over lunch. {crumbs} starts saying your name like it is on a list he likes."
    }
  },

  // ---- From Six Weeks Running (vice_hot_streak) ----
  {
    id: "csq_the_limp",
    kind: "scheduled",
    title: "Still Limping",
    tags: ["vice", "law"],
    speaker: "lucky",
    slots: { lucky: { person: "civilian" } },
    background: "bg.precinct",
    warning: "{renzo} says {lucky.first} is still limping, and has found a lawyer.",
    text: "{lucky}, who left your card game through the kitchen, is still limping, and has found a lawyer who thinks a limp is worth a lot of money. The lawyer has written to the precinct, and to you.",
    left: {
      label: "Pay for the doctor.",
      meters: { cash: "-m", heat: "-m" },
      result: "You pay for a very good doctor and a modest settlement. {lucky.first} walks better. The lawyer sends you a Christmas card."
    },
    right: {
      label: "Ignore the lawyer.",
      meters: { heat: "+s", respect: "+s" },
      result: "{lucky.first} talks to a detective for an hour. The detective writes down the part about the sock and laughs at it for a week."
    }
  },

  // ---- From For Amusement Only (vice_the_machines) ----
  {
    id: "csq_the_inspector_returns",
    kind: "scheduled",
    title: "His Day Off",
    tags: ["vice", "law"],
    speaker: "owner",
    slots: { owner: { person: "townie" }, bar: { pool: "bar" } },
    background: "bg.bar",
    warning: "{renzo} says the inspector has been playing the machines at {bar} on his days off.",
    text: "The inspector you paid to ignore the machines at {bar} has been coming in on his days off, losing, and asking {owner.first} for his money back. Today he wants his envelope doubled.",
    left: {
      label: "Double his envelope.",
      meters: { cash: "-m", heat: "-s" },
      result: "He takes it and plays it back into the machines, which is almost efficient. {owner.first} calls him “our regular.”"
    },
    right: {
      label: "Pull the machines now.",
      meters: { cash: "-l", heat: "-l" },
      result: "The machines go out the back on a hand truck. The inspector comes in, sees the jukebox, and looks like a man whose dog has died."
    }
  },

  // ---- From Make It Legal (accountant_the_shoebox) ----
  {
    id: "csq_the_shirts",
    kind: "scheduled",
    title: "Counting Shirts",
    tags: ["law", "money"],
    speaker: "narrator",
    slots: { wiseguy: { person: "wiseguy" } },
    background: "bg.office",
    warning: "{renzo} says the man from the state has been counting shirts at the dry cleaner.",
    text: "The man from the state is back about the shirts. He has counted the hangers, timed the press, and done the arithmetic. He'd like to know whose car dealership this money became, and he has asked {wiseguy.first}.",
    left: {
      label: "Show him better receipts.",
      meters: { heat: "-m", cash: "-m" },
      result: "You write him a second set of receipts that agree with the hangers. He reads them for an hour. He looks tired, and almost proud of you."
    },
    right: {
      label: "Give him {wiseguy.first}.",
      meters: { heat: "-m", loyalty: "-l" },
      result: "{wiseguy.first} explains the car dealership to the state for a week. He never brings you a shoebox again, or says hello."
    }
  },

  // ---- From Coffee, Black (hitter_the_waitress) ----
  {
    id: "csq_the_letter_from_ohio",
    kind: "scheduled",
    title: "A Letter From Away",
    tags: ["law"],
    speaker: "lindqvist",
    background: "bg.office",
    warning: "{renzo} says the waitress from Dock Road has been writing letters.",
    text: "The waitress from the diner on Dock Road has written to a detective from out of state, about a customer who sat in the same booth for a week. {lindqvist} has a friend who can lose a letter, for a fee.",
    left: {
      label: "Pay to lose the letter.",
      meters: { cash: "-m", heat: "-m" },
      result: "The letter is lost in the way that things are lost in a precinct. {lindqvist} bills you for the friend, and for the lunch."
    },
    right: {
      label: "Let it be read.",
      meters: { heat: "+s", respect: "+s" },
      result: "The detective reads it twice and puts it in a folder with your name on the tab. The folder is getting thick."
    }
  },

  // ---- From Worth Double (core_instead_of_money) ----
  {
    id: "csq_worth_double",
    kind: "scheduled",
    title: "The Same Arrangement",
    tags: ["collections", "favors"],
    speaker: "debtor",
    slots: { debtor: { person: "townie" }, barter: { pool: "barter" } },
    background: "bg.street",
    warning: "{renzo} says {debtor.first} has been telling people you're fair.",
    text: "{debtor} has told the whole street that you took {barter} and called it square. Now {debtor.his} cousin owes the book too, and would like the same arrangement. The cousin has brought a lamp.",
    left: {
      label: "Give the cousin the same deal.",
      meters: { cash: "-m", loyalty: "+s", respect: "+s" },
      add: { style_generous: 1 },
      result: "You take the lamp. It's a very ugly lamp. The street decides you're a soft touch with good manners, which is half right."
    },
    right: {
      label: "Refuse. Once was a favor.",
      meters: { cash: "+m", respect: "-s" },
      result: "The cousin pays in cash, slowly, with his eyes on the lamp. {debtor.first} stops telling the story."
    }
  },
  {
    id: "csq_the_double_count",
    kind: "scheduled",
    title: "Over Your Head",
    tags: ["collections", "crew"],
    speaker: "debtor",
    slots: { debtor: { person: "townie" } },
    background: "bg.bakery",
    warning: "{renzo} says {debtor.first} has been to the bakery, asking for {crumbs}.",
    text: "{debtor} has gone over your head, to {crumbs}, with a list of what {debtor.he} paid you, in pencil. Goods and money both. {crumbs} reads the list twice and then looks at you over it.",
    left: {
      label: "Give the money back.",
      meters: { cash: "-m", loyalty: "+m" },
      result: "You count it back onto the counter. {crumbs} keeps a little for his trouble. {debtor.first} thanks him, not you."
    },
    right: {
      label: "Call {debtor.him} a liar.",
      meters: { loyalty: "-m", respect: "+s" },
      result: "{crumbs} folds the list and puts it in his apron. He doesn't say who he believes. He doesn't have to."
    }
  },

  // ---- From A Cop Who Owes (core_cop_owes) ----
  {
    id: "csq_the_marker_pays",
    kind: "scheduled",
    title: "A Courtesy Call",
    tags: ["law", "favors"],
    speaker: "cop",
    slots: { cop: { person: "cop" } },
    background: "bg.night",
    warning: "{renzo} says {cop.first} from the Fourth has been trying to reach you.",
    text: "{cop}, the patrol officer whose marker you kept, calls the bakery from a payphone at one in the morning. There's a raid on Friday, {cop.he} says, and you didn't hear it from {cop.him}. Then {cop.he} hangs up.",
    left: {
      label: "Move the game tonight.",
      meters: { heat: "-l", cash: "-s" },
      result: "The raid finds an empty room and a calendar. {cop.first} writes the report. You tear the marker in half and mail {cop.him} one piece."
    },
    right: {
      label: "Keep the game open.",
      meters: { cash: "+m", heat: "+m" },
      result: "You make a good Thursday. On Friday they take the table, the chairs, and two of your regulars, who had bad Thursdays."
    }
  },
  {
    id: "csq_the_cop_remembers",
    kind: "scheduled",
    title: "Taillight",
    tags: ["law"],
    speaker: "cop",
    slots: { cop: { person: "cop" } },
    background: "bg.street",
    warning: "{renzo} says {cop.first} has been parked outside the bakery in a patrol car.",
    text: "{cop}, who paid the book because you made {cop.him}, pulls you over for a taillight that works. {cop.he|cap} searches the car for forty minutes, slowly, and takes the spare tire apart.",
    left: {
      label: "Let {cop.him} find nothing.",
      meters: { heat: "+m", respect: "-s" },
      result: "{cop.first} finds nothing, and writes it down very carefully. It's the first of several times."
    },
    right: {
      label: "Pay it back, with interest.",
      meters: { cash: "-m", heat: "-m" },
      result: "You leave an envelope on the dashboard. {cop.first} puts the spare tire back together, badly, and drives off."
    }
  },

  // ---- From Watchmen Want a Third (core_inside_man) ----
  {
    id: "csq_the_watchman",
    kind: "scheduled",
    title: "A Tenth",
    tags: ["scores", "law"],
    speaker: "guard",
    slots: { guard: { person: "townsman" } },
    background: "bg.night",
    warning: "{renzo} says {guard.first} counted his tenth and didn't like the number.",
    text: "{guard}, the watchman from the cold storage, has done the arithmetic on his tenth. He has also met an insurance investigator who buys very good coffee. He'd like to discuss both with you.",
    left: {
      label: "Pay him the rest.",
      meters: { cash: "-m", heat: "-m" },
      result: "You pay him the third he asked for in the first place, minus nothing. He tells the investigator the alarm was always fine."
    },
    right: {
      label: "Threaten the watchman.",
      meters: { heat: "+m", respect: "+s" },
      add: { style_violent: 1 },
      result: "You remind him in the walk-in freezer, which is cold enough to help. He tells the investigator he was asleep. Most of that is true."
    }
  },

  // ---- From Not a True Story, Mostly (core_the_insult) ----
  {
    id: "csq_the_loud_one",
    kind: "scheduled",
    title: "Men Who Owe Him",
    tags: ["disputes", "rivals"],
    speaker: "loud",
    slots: { loud: { person: "wiseguy" }, bar: { pool: "bar" } },
    background: "bg.bar",
    warning: "{renzo} says {loud.first} has been buying rounds at {bar} for men who owe him.",
    text: "{loud}, whose story you finished for him, has been back to {bar} with three men who owe him money. He wants it known that he has friends. His new story has a different ending.",
    left: {
      label: "Apologize in public.",
      meters: { respect: "-m", loyalty: "+m" },
      result: "You buy the round and say the words. {loud.first} accepts graciously, for a long time, in front of everybody."
    },
    right: {
      label: "Bring your own friends.",
      meters: { respect: "+m", heat: "+m" },
      add: { style_violent: 1 },
      result: "Your friends are bigger and don't owe anyone money. {loud.first}'s friends remember appointments. The story stops."
    }
  },
  {
    id: "csq_the_story_grows",
    kind: "scheduled",
    title: "The Longer Version",
    tags: ["disputes", "crew"],
    speaker: "loud",
    slots: { loud: { person: "wiseguy" }, bar: { pool: "bar" } },
    background: "bg.bar",
    warning: "{renzo} says the story {loud.first} tells about you has gotten longer.",
    text: "Since you laughed, {loud}'s story about you has grown a second act. In the new part you cry in a phone booth. People at {bar} who have never met you can do the voice.",
    left: {
      label: "Laugh again.",
      meters: { respect: "-m", loyalty: "+s" },
      result: "You laugh at the phone booth part too. {loud.first} is disappointed. A story needs somebody to mind it."
    },
    right: {
      label: "Shut the story down.",
      meters: { respect: "+m", heat: "+s", loyalty: "-s" },
      add: { style_violent: 1 },
      result: "You correct it in the parking lot, briefly. The story ends there, and so does the voice, mostly."
    }
  },

  // ---- From All in Her Head (vice_the_policy_lady) ----
  {
    id: "csq_the_niece",
    kind: "scheduled",
    title: "Everything in Pencil",
    tags: ["vice", "law"],
    speaker: "decimal",
    background: "bg.home",
    warning: "{renzo} says the policy lady's niece keeps everything in a notebook.",
    text: "The niece who took over the numbers bank writes everything down, in pencil, in [[school notebooks|composition books|spiral notebooks]]. There are [[eleven|twelve|nine]] of them under her bed. {decimal} has counted them twice and hasn't slept well since.",
    left: {
      label: "Burn the notebooks.",
      meters: { heat: "-m", loyalty: "-s" },
      cast: { decimal: { bond: 1 } },
      result: "You burn them in her grandmother's stove. The niece cries and does it all again from memory, which is worse, and better."
    },
    right: {
      label: "Let her keep her books.",
      meters: { cash: "+m", heat: "+m" },
      result: "The niece's books are perfect. The business grows. The notebooks double. {decimal} starts sleeping at the office."
    }
  },

  // ---- From The Room Upstairs (street_kid_the_room) ----
  {
    id: "csq_the_landlord",
    kind: "scheduled",
    title: "The Tenant Upstairs",
    tags: ["home", "law"],
    speaker: "owner",
    slots: { owner: { person: "civilian" }, shop: { pool: "business", tags: ["protected"] } },
    background: "bg.home",
    warning: "{renzo} says {owner.first} has been talking to a detective about the tenant upstairs.",
    text: "{owner}, your landlord, never mentioned the rent again. {owner.he|cap} has been mentioning you instead, to a detective who sits in {shop} with coffee he doesn't finish.",
    left: {
      label: "Pay the back rent.",
      meters: { cash: "-m", heat: "-s" },
      result: "You pay three months at once, in an envelope with a note that says sorry. {owner.first} tells the detective you're a quiet tenant."
    },
    right: {
      label: "Move out.",
      meters: { respect: "-s", heat: "-m" },
      result: "You move out on a Sunday with two bags. The detective finds an empty room and a radiator that works fine now."
    }
  },

  // ---- From Teach Me (hitter_the_apprentice) ----
  {
    id: "csq_the_apprentice_works",
    kind: "scheduled",
    title: "Freelance",
    tags: ["orders", "law"],
    speaker: "kid",
    slots: { kid: { person: "kid" } },
    background: "bg.night",
    warning: "{renzo} says {kid.first} has been taking work you didn't give him.",
    text: "{kid}, whom you taught, took a job on his own for a man from across the bridge. He did most of it the way you showed him. He did the rest in front of a bus stop.",
    left: {
      label: "Clean up after him.",
      meters: { heat: "+m", loyalty: "+s" },
      result: "You spend a week finding the people at the bus stop and explaining things to them. {kid.first} brings you coffee every morning, ashamed."
    },
    right: {
      label: "Let him take the fall.",
      meters: { heat: "-m", respect: "-m" },
      result: "{kid.first} goes away for nine years and says nothing, the way you taught him. It's the one part he learned perfectly."
    }
  },

  // ---- From License and Registration (driver_license_and_registration) ----
  {
    id: "csq_okoro_calls",
    kind: "scheduled",
    title: "The Card in Your Shoe",
    tags: ["law"],
    speaker: "okoro",
    background: "bg.home",
    warning: "{renzo} says somebody from the FBI has been calling drivers at home.",
    text: "Your phone rings at home at [[seven|six-thirty|a quarter to seven]] in the morning. {okoro} asks whether the card is still in your shoe. She doesn't wait for an answer. “I only want to know where he eats,” she says[[| again| pleasantly]].",
    left: {
      label: "Hang up on her.",
      meters: { heat: "+s", loyalty: "+m" },
      cast: { okoro: { bond: -1 } },
      result: "You hang up and unplug the phone. You throw the card out. Then you take it back out of the trash."
    },
    right: {
      label: "Listen to her offer.",
      meters: { heat: "-m", loyalty: "-m" },
      cast: { okoro: { bond: 1 } },
      result: "You listen for a minute and say nothing. She thanks you for your time, as if you had given her something. Maybe you have."
    }
  },

  // ---- From A Game Run by Nobody (core_tannery_row) ----
  {
    id: "csq_tannery_row_found_out",
    kind: "scheduled",
    title: "Run by Somebody",
    tags: ["crew", "scores"],
    speaker: "crumbs",
    background: "bg.bakery",
    warning: "{renzo} says the card game on Tannery Row belonged to somebody's cousin after all.",
    text: "The card game on Tannery Row was run by nobody, it turns out, except that nobody had a cousin who plays cards with {crumbs}. {crumbs} would like to know where his end went.",
    left: {
      label: "Pay his end, late.",
      meters: { cash: "-l", loyalty: "+s" },
      result: "You pay his end and some interest he invents on the spot. He counts it twice. He keeps count of you now, too."
    },
    right: {
      label: "Deny it.",
      meters: { loyalty: "-m", respect: "+s" },
      result: "You deny it with a straight face. {crumbs} admires the face. He doesn't believe a word that comes out of it."
    }
  },

  // ---- From Paying Twice (core_double_dipped) ----
  {
    id: "csq_the_rival_crew",
    kind: "scheduled",
    title: "Broken Glass",
    tags: ["rivals", "disputes"],
    speaker: "narrator",
    slots: { rival: { pool: "rival.crew" }, shop: { pool: "business", tags: ["protected"] } },
    background: "bg.street",
    warning: "{renzo} says {rival} has been asking where you drink.",
    text: "You settled with {rival} who collects at {shop}. This week its windows are broken, neatly, one a night. The owner has stopped sweeping and just stands there.",
    left: {
      label: "Pay for the windows.",
      meters: { cash: "-m", respect: "-s" },
      result: "You pay the glazier. The windows stay whole. The owner thanks you without looking up from the register."
    },
    right: {
      label: "Break theirs.",
      meters: { respect: "+m", heat: "+s" },
      add: { style_violent: 1 },
      result: "You find out where they drink and do the windows there, all at once, to save time. The glass on {shop} stays whole after that."
    }
  },

  // ---- From A Light Downstairs (core_the_house) ----
  {
    id: "csq_the_homeowner",
    kind: "scheduled",
    title: "The Photographs",
    tags: ["law"],
    speaker: "narrator",
    background: "bg.precinct",
    warning: "{renzo} says the man on Quarry Hill has been looking at photographs at the precinct.",
    text: "The man from the house on Quarry Hill, the one who asked the dog what it was barking at, has spent [[two afternoons|three afternoons|a whole Saturday]] at the precinct looking at photographs. He has narrowed it down to [[four|five|three]].",
    left: {
      label: "Pay {lindqvist} to handle it.",
      meters: { cash: "-m", heat: "-m" },
      result: "{lindqvist} explains to the precinct how unreliable a frightened man in a bathrobe is. He bills by the word."
    },
    right: {
      label: "Wait it out.",
      meters: { heat: "+s", respect: "+s" },
      result: "He narrows it to two. One of them is a cousin of a detective. The case goes very quiet, and so do you."
    }
  },

  // ---- From Somebody's Bad Night (core_found_money) ----
  {
    id: "csq_the_gym_bag",
    kind: "scheduled",
    title: "Somebody Is Looking",
    tags: ["rivals", "money"],
    speaker: "narrator",
    background: "bg.night",
    warning: "{renzo} says a bookie from the Flats is asking about a gym bag.",
    text: "The man whose gym bag you kept is a bookie from the Flats, and he has worked out which cars were on Kiln Street that night. He's visiting [[body shops|body shops and garages|every body shop in the Flats]], one at a time, with a photograph.",
    left: {
      label: "Give it back, with a story.",
      meters: { cash: "-l", respect: "-s" },
      result: "You leave the bag on his car with most of it inside and a note about a junkie. He doesn't believe the note. He takes the money."
    },
    right: {
      label: "Let him keep looking.",
      meters: { heat: "+m", respect: "+s" },
      result: "He visits eleven body shops and finds nothing. On the twelfth he finds a mechanic who remembers you, vaguely, for now."
    }
  },
  {
    id: "csq_the_finders_fee",
    kind: "scheduled",
    title: "A Finder's Fee",
    tags: ["crew", "money"],
    speaker: "crumbs",
    background: "bg.bakery",
    warning: "{renzo} says {crumbs} has been saying your name upstairs, the good way.",
    text: "{crumbs} took the gym bag upstairs and came back down without it. Today he [[slides|pushes|flicks]] an envelope across [[the counter|the table|the bar]]. “Finder's fee,” he says. “From upstairs. They asked your name.”",
    left: {
      label: "Take the fee.",
      meters: { cash: "+m", respect: "-s" },
      result: "You take it. It's generous. Upstairs now knows your name and the price of your honesty, which is a useful thing for them to know."
    },
    right: {
      label: "Turn the fee down.",
      meters: { loyalty: "+m", cash: "-s" },
      result: "{crumbs} looks at you for a long moment and puts the envelope back in his apron. “Next time,” he says. He means it."
    }
  },

  // ---- From A Room Full of Envelopes (core_the_wake) ----
  {
    id: "csq_the_widow_remembers",
    kind: "scheduled",
    title: "The Family",
    tags: ["rituals", "home"],
    speaker: "narrator",
    slots: { dead: { person: "townie" } },
    background: "bg.church",
    warning: "{renzo} says {dead.first}'s family has been telling the parish about the wake.",
    text: "{dead.first}'s family has told the whole parish that you collected {dead.his} debt at {dead.his} own wake, out of the envelopes, before the rosary. The parish believes them, because it's true.",
    left: {
      label: "Send the money back.",
      meters: { cash: "-m", respect: "+s" },
      result: "You send it back with flowers and no note. They keep the money and throw the flowers in the street, where people can see."
    },
    right: {
      label: "Let them talk.",
      meters: { respect: "-m", loyalty: "+s" },
      result: "They talk for a year. {crumbs} says that's the price of doing it right. He doesn't seem to be paying any of it."
    }
  },

  // ---- From Out of Bake Sales (any_the_roof) ----
  {
    id: "csq_the_plaque",
    kind: "scheduled",
    title: "In Gratitude",
    tags: ["rituals", "law"],
    speaker: "priest",
    slots: { priest: { person: "civilian" } },
    background: "bg.church",
    warning: "{renzo} says {priest.first} has ordered a brass plaque with your name on it.",
    text: "{priest} has had a brass plaque made for the vestibule at Our Lady of the Tides, thanking you for the roof by name. A detective goes to the eight o'clock Mass and has read it twice.",
    left: {
      label: "Ask them to take it down.",
      meters: { respect: "-s", heat: "-s" },
      result: "The plaque comes down and goes in a closet. {priest.first} is hurt, and tells people you're modest, which nobody believes."
    },
    right: {
      label: "Leave it up.",
      meters: { respect: "+m", heat: "+s" },
      result: "The plaque stays. Old women touch it on the way in. The detective writes down the date the roof was paid for."
    }
  },

  // ---- From The Thickness of an Envelope (any_the_wedding) ----
  {
    id: "csq_the_groom_remembers",
    kind: "scheduled",
    title: "The Envelope He Opened",
    tags: ["favors", "scores"],
    speaker: "groom",
    slots: { groom: { person: "wiseguy" } },
    background: "bg.bar",
    warning: "{renzo} says {groom.first} still talks about your envelope.",
    text: "{groom}, whose wedding envelope you overpaid, hasn't forgotten it. He has a job next month, a good one, and room for one more man he trusts. He's buying.",
    left: {
      label: "Take the work.",
      meters: { cash: "+m", heat: "+s" },
      result: "It goes well. {groom.first} pays you a full share and tells everyone at the bar how you're good people. You're good people with heat."
    },
    right: {
      label: "Save it for a favor.",
      meters: { loyalty: "+s", respect: "+s", cash: "-s" },
      result: "{groom.first} nods. A favor from a made man is worth more than a share, if you live long enough to collect it."
    }
  },

  // ---- From With His Pants Half On (vice_the_back_room) ----
  {
    id: "csq_the_senator",
    kind: "scheduled",
    title: "The State Car",
    tags: ["vice", "law"],
    speaker: "narrator",
    background: "bg.night",
    warning: "{renzo} says the state car outside the club has started taking pictures.",
    text: "The state car outside the club on Kiln Street has started [[taking pictures|writing down plates|taking pictures of plates]]. The senator's office has asked the state police for a list of everyone who comes and goes, and they've started making one.",
    left: {
      label: "Close it now.",
      meters: { cash: "-m", heat: "-m" },
      result: "You chain the door. The state car stays [[a week|two weeks|ten days]] out of habit, then goes. The girls go across the bridge and don't come back."
    },
    right: {
      label: "Pay the right people.",
      meters: { cash: "-l", heat: "-s" },
      result: "You find out who the right people are, which is expensive in itself. The list goes missing. The car doesn't."
    }
  },

  // ---- From You Have Hands (accountant_hands) ----
  {
    id: "csq_the_mark_returns",
    kind: "scheduled",
    title: "Early",
    tags: ["collections"],
    speaker: "mark",
    slots: { mark: { person: "townie" } },
    background: "bg.street",
    warning: "{renzo} says {mark.first} pays early now, and tells people why.",
    text: "{mark}, whom you collected from with the brass knuckles, now pays two days early and brings it to you personally. {mark.he|cap} has told three other people on the sheet why.",
    left: {
      label: "Keep collecting. Say nothing.",
      meters: { cash: "+m", heat: "+s" },
      result: "Everybody on the sheet pays early now. You never touch the knuckles again. You don't need to. You keep them in a drawer."
    },
    right: {
      label: "Give the knuckles back.",
      meters: { loyalty: "+s", respect: "-s" },
      result: "You give {renzo} back his knuckles. {mark.first} goes back to paying on time, instead of early. It's still on time."
    }
  },

  // ---- From License and Registration (nephew_the_patrolman) ----
  {
    id: "csq_the_patrolman_talks",
    kind: "scheduled",
    title: "Whose Nephew",
    tags: ["law"],
    speaker: "cop",
    slots: { cop: { person: "cop" } },
    background: "bg.precinct",
    warning: "{renzo} says {cop.first} has been telling the precinct whose nephew you are.",
    text: "{cop}, who let you go on Dock Road, has told the whole Fourth Precinct about it, as a funny story. A detective in the back didn't laugh. He has started a file with your mother's name on it.",
    left: {
      label: "Gift {cop.him} to keep quiet.",
      meters: { cash: "-s", heat: "-s" },
      result: "The ham arrives at the precinct at Christmas, with a card. {cop.first} stops telling the story. The detective eats some of the ham."
    },
    right: {
      label: "Let them laugh.",
      meters: { heat: "+m", respect: "+s" },
      result: "They laugh for a month. The detective doesn't. Your mother's name is now on two files."
    }
  },

  // ---- From The Bow (nephew_the_car) ----
  {
    id: "csq_the_car_noticed",
    kind: "scheduled",
    title: "The Plate",
    tags: ["law", "home"],
    speaker: "narrator",
    background: "bg.street",
    warning: "{renzo} says somebody has been writing down the plate on your mother's car.",
    text: "The car your mother bought you is the only new car on Mercer Street. Somebody has been writing down the plate in a notebook. {mazzeo} has also been leaning on it, every day, in a dirty coat.",
    left: {
      label: "Sell the car.",
      meters: { cash: "+m", respect: "-s" },
      result: "You sell it to a dentist from the Heights. Your mother finds out and doesn't speak to you until Easter."
    },
    right: {
      label: "Drive it to every job.",
      meters: { respect: "+s", heat: "+m" },
      result: "You drive it everywhere. Everyone knows the car. Everyone knows where the car has been, including the notebook."
    }
  },

  // ---- From A Fair Number (fresh_out_upstairs) ----
  {
    id: "csq_the_other_half",
    kind: "scheduled",
    title: "The Rest of It",
    tags: ["money", "crew"],
    speaker: "crumbs",
    background: "bg.bakery",
    warning: "{renzo} says the old man's people have been counting out a shoebox for you.",
    text: "The other half of your ten years comes in a shoebox, carried by {crumbs}, who won't sit down. It's short. Not by much. By exactly the amount you'd notice.",
    left: {
      label: "Count it. Say nothing.",
      meters: { cash: "+m", respect: "-s" },
      result: "You count it in front of him and put the lid back on. He breathes out. Everybody upstairs now knows what you'll swallow."
    },
    right: {
      label: "Count it out loud.",
      meters: { cash: "+m", loyalty: "-m" },
      result: "You count it out loud, down to the last twenty, and say the number it should be. {crumbs} writes it on his hand. It comes the next day."
    }
  },

  // ---- From Four Stores (core_the_airport) ----
  {
    id: "csq_the_sister_in_law",
    kind: "scheduled",
    title: "She Asked for You",
    tags: ["crew", "favors"],
    speaker: "crumbs",
    background: "bg.bakery",
    warning: "{renzo} says {crumbs}'s sister-in-law is flying in again, and asked for you.",
    text: "{crumbs}'s sister-in-law is flying in again[[| from Phoenix| from Tampa]]. She has asked for you by name, because you listen. {crumbs} has never seen anyone ask for anyone by name. He's [[very impressed and a little afraid|impressed, and a little afraid|a little afraid]].",
    left: {
      label: "Drive her again.",
      meters: { loyalty: "+m", cash: "-s" },
      result: "Four stores again, and a fifth. She tells you about her gallbladder in detail. {crumbs} owes you, and both of you know it."
    },
    right: {
      label: "Say you're busy.",
      meters: { loyalty: "-s", respect: "+s" },
      result: "You're busy. She's driven by a kid who doesn't listen. She calls {crumbs} from every store to tell him so."
    }
  },

  // ---- From The Ruling (core_the_ruling) ----
  {
    id: "csq_the_other_side",
    kind: "scheduled",
    title: "The Handshake",
    tags: ["disputes", "crew"],
    speaker: "other",
    slots: { other: { person: "wiseguy" } },
    background: "bg.bar",
    warning: "{renzo} says {other.first} is still telling people about the handshake.",
    text: "{other}, who won the ruling, is still telling people that you paid and kept your hand. He has told it so often that it has become an insult to him personally, and he wants an apology.",
    left: {
      label: "Shake his hand now.",
      meters: { respect: "-m", loyalty: "+m" },
      result: "You shake his hand at the bar, in front of everybody. He holds on a little too long. You let him."
    },
    right: {
      label: "Still refuse to shake.",
      meters: { respect: "+s", heat: "+s", loyalty: "-s" },
      result: "You keep it in your pocket. He takes it to {crumbs}, who tells him to grow up. It's the second time he has been told."
    }
  },

  // ---- From Forty Cases (short_the_cigarettes) ----
  {
    id: "csq_the_crane_operator",
    kind: "scheduled",
    title: "He Was Eating Lunch",
    tags: ["scores", "law"],
    speaker: "narrator",
    background: "bg.docks",
    warning: "{renzo} says a crane operator at the docks has been asking who drove the truck.",
    text: "The crane operator who watched you load forty cases over his sandwich has decided that what he saw was worth something. He has written a number on [[a cigarette carton|a lunch bag|a betting slip]] and left it [[on your windshield|under your wiper|in your mailbox]].",
    left: {
      label: "Pay him a case.",
      meters: { cash: "-s", heat: "-s" },
      result: "You leave a case on his crane. He nods from the cab. For the rest of the year he sees nothing, at very reasonable rates."
    },
    right: {
      label: "Ignore him.",
      meters: { heat: "+m", respect: "+s" },
      result: "You throw the carton away. The crane operator has lunch with an insurance man, and has a lot to talk about."
    }
  },

  // ---- From A Better School (short_the_school) ----
  {
    id: "csq_the_monsignor_asks",
    kind: "scheduled",
    title: "The Monsignor's Favor",
    tags: ["favors", "rituals"],
    speaker: "narrator",
    background: "bg.church",
    warning: "{renzo} says the monsignor has been asking for you after Mass.",
    text: "The monsignor who got the boy into school would like [[a favor back|a favor back|something in return]]. His [[niece's husband|cousin's son-in-law|sister's son-in-law]] drinks and uses his hands. The monsignor can't be involved. He'd like somebody [[to be|else to be|to be involved instead]].",
    left: {
      label: "Decline, politely.",
      meters: { respect: "-m", heat: "-s" },
      result: "You decline. The monsignor says he understands. The boy stays in school. The monsignor stops saying hello."
    },
    right: {
      label: "Rough up the husband.",
      meters: { respect: "+m", heat: "+s" },
      add: { style_violent: 1 },
      result: "You have the word in the parking lot of [[a bowling alley|a VFW hall|a tavern on Dock Road]]. The husband stops drinking for a while, and stops using his hands for longer."
    }
  },
  // ---- From The Squeeze (okoro_the_squeeze) ----
  {
    id: "csq_somebody_saw",
    kind: "scheduled",
    title: "The Federal Building",
    tags: ["crew", "law"],
    speaker: "narrator",
    background: "bg.bakery",
    warning: "{renzo} says somebody saw a car like yours outside the federal building.",
    text: "A cousin of {mazzeo}'s parks cars downtown, and he says he saw you coming out of the federal building on a [[weekday|Tuesday|weekday morning]], without a lawyer. He's telling it as a [[funny story|funny story|joke]]. [[So far.|For now.|So far, anyway.]]",
    left: {
      label: "Explain: a parking ticket.",
      meters: { respect: "-s", loyalty: "-s" },
      result: "You say it was about a parking ticket. It's a very boring story, so people believe it. The cousin stops telling his."
    },
    right: {
      label: "Shut the cousin up.",
      meters: { heat: "+m", respect: "+s" },
      add: { style_violent: 1 },
      result: "You find the cousin in his parking booth. He wasn't sure it was you. After your visit he's sure it wasn't."
    }
  }
]);
