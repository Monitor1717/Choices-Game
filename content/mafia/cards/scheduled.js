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
    text: "{owner} from {shop} brings back the week you covered, plus a little more, while the crew watches. Taking it looks like you were only ever lending. Refusing [[costs the money|costs the cash|loses the money]] and earns a friend.",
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
    text: "{owner} from {shop} has gone into the precinct three Tuesdays running, and still pays on time. Paying {owner.him} a visit brings heat. Leaving it means a statement in a folder, with your name in it.",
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
    text: "{target} is back from wherever the bus took him, in a mustache that fools nobody. {crumbs} hasn't heard yet. Another ticket [[costs money|costs cash|costs you money]] and loyalty upstairs. Telling {crumbs} costs {target.first} dearly.",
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
    text: "{target.first}'s older brother is home from the service and asking the bars on Kiln Street which hand it was. Paying him off [[costs money|costs cash|costs you money]] and won't stop the asking. Finding him first [[brings heat|draws heat|brings the police]].",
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
    text: "The fire marshal on {shop} has the insurance file, a burned gas can, and a grateful upstairs neighbor who remembers you knocking. Paying him [[costs real money|costs serious money|costs plenty]]. Ignoring him puts you in a grand jury file.",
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
    text: "{driver.first}'s brother-in-law paid cash for a boat and named it after the rest stop past the bridge. {driver} calls you, scared. Making him sell it [[costs face|costs you face|costs some face]]. Letting him sail draws an insurance man.",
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
    text: "{fence} is back with a list from new friends and the same low number: thirty-five cents. Selling to him again pays and makes you his favorite, which looks bad. A better fence [[costs his goodwill|loses his goodwill|sours him on you]].",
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
    text: "{a} has parked in your old space all season and feels bad about it. Today {a.he} brings an envelope. Taking it pays, and that's all. Asking for a favor [[costs the money|costs the cash|loses the money]] and buys a word with {crumbs}.",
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
    text: "{lucky}, who left your game through the kitchen, is still limping, and has a lawyer who wrote to the precinct and to you. Paying the doctor [[costs money|costs cash|costs you money]]. Ignoring the lawyer sends {lucky.first} to a detective.",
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
    text: "The inspector you paid to ignore the machines at {bar} has been losing there on his days off, and now wants his envelope doubled. Doubling it [[costs money|costs cash|costs you money]]. Pulling the machines costs the whole take.",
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
    text: "The man from the state has counted the hangers and timed the press, and asked {wiseguy.first} whose car dealership the money became. Better receipts cost money. Giving him {wiseguy.first} costs [[the crew's|your crew's|the men's]] trust.",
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
    text: "The waitress from the diner on Dock Road has written to an out-of-state detective about a customer who sat in one booth all week. {lindqvist} has a friend who can lose a letter, which [[costs money|costs you money|costs cash]]. Letting it be read [[draws heat|brings heat|draws the heat]].",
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
    text: "{debtor} has told the street you took {barter} and called it square. Now {debtor.his} cousin owes the book too. The same deal [[costs money|costs you money|costs cash]]. Refusing [[costs face|costs you face|costs some face]] on the street.",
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
    text: "{debtor} went over your head to {crumbs} with a penciled list of what {debtor.he} paid you. {crumbs} reads it twice. Giving the money back costs cash. Calling {debtor.him} a liar costs {crumbs}' trust.",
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
    text: "{cop}, whose marker you kept, calls at one in the morning: a raid on Friday, and you didn't hear it here. Moving the game tonight costs a good Thursday. Keeping it open risks the table and your regulars.",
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
    text: "{cop}, who paid the book because you made {cop.him}, pulls you over and takes the spare tire apart. Letting {cop.him} search makes you {cop.his} hobby. Paying it back with interest [[costs money|costs cash|costs you money]].",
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
    text: "{guard}, the cold storage watchman, has redone the math on his tenth, and met an insurance investigator who buys good coffee. Paying him the rest [[costs money|costs cash|costs you money]]. Threatening him [[brings heat|draws heat|brings the police]].",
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
    text: "{loud}, whose story you finished for him, is back at {bar} with three men who owe him, and a new ending. Apologizing in public [[costs face|costs you face|costs some face]]. Bringing your own friends brings heat.",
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
    text: "{loud}'s story about you now has you crying in a phone booth, and strangers at {bar} do the voice. Laughing again [[costs face|costs you face|costs some face]]. Shutting it down brings heat and costs some goodwill.",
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
    text: "The niece who took over the numbers bank writes everything in [[school notebooks|composition books|spiral notebooks]], [[eleven|twelve|nine]] under her bed. Burning them stops the evidence and upsets the crew. Keeping them pays and piles it up.",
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
    text: "{owner}, your landlord, stopped mentioning the rent and started mentioning you, to a detective in {shop}. Paying the back rent [[costs money|costs cash|costs you money]]. Moving out [[costs face|costs you face|costs some face]] and a home.",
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
    text: "{kid}, whom you taught, did a job for a man across the bridge, and finished it in front of a bus stop. Cleaning up after him [[brings heat|draws heat|brings the police]]. Letting him take the fall costs him nine years and you respect.",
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
    text: "Your phone rings at [[seven|six-thirty|a quarter to seven]] in the morning. “I only want to know where he eats,” {okoro} says[[| again| pleasantly]]. Hanging up keeps her interested. Listening costs your crew's trust.",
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
    text: "The card game on Tannery Row was run by nobody, except nobody had a cousin who plays cards with {crumbs}, and {crumbs} wants his end. Paying it late costs a lot of money. Denying it [[costs loyalty|costs you loyalty|costs some loyalty]].",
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
    text: "You settled with {rival} who collects at {shop}, and now its windows break, one a night. Paying for glass [[costs money|costs cash|costs you money]] and [[looks soft|looks weak|reads as soft]]. Breaking theirs [[brings heat|draws heat|brings the police]].",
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
    text: "The man from Quarry Hill has spent [[two afternoons|three afternoons|a whole Saturday]] at the precinct with photographs, and narrowed it to [[four|five|three]]. {lindqvist} [[costs money|costs cash|costs you money]]. Waiting risks being the one.",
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
    text: "The bookie whose gym bag you kept is visiting [[body shops|body shops and garages|every body shop in the Flats]] with a photograph. Giving it back costs most of what was in it. Letting him look risks a mechanic who remembers.",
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
    text: "{crumbs} [[slides|pushes|flicks]] an envelope across [[the counter|the table|the bar]]. “Finder's fee. From upstairs. They asked your name.” Taking it tells upstairs your price. Turning it down [[costs money|costs cash|costs you money]] and wins {crumbs}.",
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
    text: "{dead.first}'s family has told the parish you collected {dead.his} debt at {dead.his} own wake, out of the envelopes. It's true. Sending the money back costs cash. Letting them talk costs your name.",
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
    text: "{priest} has put up a brass plaque thanking you by name for the roof, and a detective at the eight o'clock Mass has read it twice. Leaving it up [[draws heat|brings heat|draws attention]]. Taking it down [[costs face|costs you face|costs some face]].",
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
    text: "{groom}, whose wedding envelope you overpaid, has a good job next month and room for a man he trusts. Taking the work pays and [[draws heat|brings heat|draws attention]]. Saving it for a favor [[costs the money|costs the cash|loses the money]] now.",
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
    text: "The state car outside the club on Kiln Street is [[taking pictures|writing down plates|taking pictures of plates]] for a senator's list. Closing now [[costs money|costs cash|costs you money]]. Paying the right people costs more, and the car stays.",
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
    text: "{mark}, whom you collected from with brass knuckles, now pays early and tells others why. Keeping quiet pays and spreads your reputation, to cops too. Giving the knuckles back [[costs face|costs you face|costs some face]].",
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
    text: "{cop}, who let you go on Dock Road, tells it at the Fourth Precinct as a funny story. One detective didn't laugh, and opened a file. Paying {cop.him} [[costs money|costs cash|costs you money]]. Letting it ride [[brings heat|draws heat|brings the police]].",
    left: {
      label: "Pay {cop.him} to keep quiet.",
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
    text: "The new car your mother bought you is the only one on Mercer Street, and somebody writes down its plate. Selling it upsets your mother. Driving it to every job tells the notebook where you've been.",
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
    text: "The other half of your ten years comes in a shoebox, carried by {crumbs}, short by exactly the amount you'd notice. Saying nothing tells upstairs what you'll swallow. Counting it out loud [[costs his goodwill|loses his goodwill|sours him on you]].",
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
    text: "{crumbs}'s sister-in-law is flying in again[[| from Phoenix| from Tampa]], and she asked for you by name. Driving her costs a day of earning and wins {crumbs}. Saying you're busy [[costs his goodwill|loses his goodwill|sours him on you]].",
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
    text: "{other}, who won the ruling, still tells people you kept your hand, and wants an apology. Shaking his hand now [[costs face|costs you face|costs some face]]. Refusing again [[brings heat|draws heat|brings the police]] and [[costs goodwill|costs you goodwill|loses goodwill]].",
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
    text: "The crane operator who saw you load forty cases wrote a number on [[a cigarette carton|a lunch bag|a betting slip]] and left it [[on your windshield|under your wiper|in your mailbox]]. Paying him costs a case. Ignoring him sends him to an insurance man.",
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
    text: "The monsignor who got the boy into school wants [[a favor back|a favor back|something in return]]. His [[niece's husband|cousin's son-in-law|sister's son-in-law]] drinks and uses his hands. Roughing him up [[draws heat|brings heat|draws the heat]]. Declining [[costs face|costs you face|costs some face]] with the church.",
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
    text: "A cousin of {mazzeo}'s says he saw you leaving the federal building on a [[weekday|Tuesday|weekday morning]], without a lawyer. He tells it as a [[funny story|joke]]. Explaining it away [[looks weak|looks soft|reads as weak]]. Shutting him up [[brings heat|draws heat|brings the police]].",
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
