// Third endings for the first nine origins (DESIGN.md 7.7). Each origin gets a
// short chain that can end the run in a type it did not have. Flags:
// did_sponsor_kid, did_keep_gun, did_keep_vic_books, acct_went_straight,
// arc_excop_released. Counter: driver_talked.
Game.pack("mafia").cards([

  // ---- The Street Kid: The Next One ----
  {
    id: "sk_the_kid",
    title: "Your Old Corner",
    tags: ["crew", "home"],
    when: { origin: "street_kid", rank: { min: "soldier" } },
    weight: 18,
    maxPerRun: 1,
    speaker: "narrator",
    slots: { kid: { person: "kid" } },
    background: "bg.street",
    text: "{kid} works your old corner now: fourteen, sharp, in shoes a size too big. Nobody looks out for him. Taking him on [[costs money|costs cash|costs you money]]. Leaving him be [[costs face|costs you face|costs some face]].",
    left: {
      label: "Leave him be.",
      meters: { respect: "-s", cash: "+s" },
      result: "You drive past every day for a month. Then one day he isn't there, and you don't ask where he went."
    },
    right: {
      label: "Take him on.",
      meters: { cash: "-m", loyalty: "+s" },
      set: ["did_sponsor_kid"],
      result: "You buy him shoes that fit and teach him everything: how to count, how to stand, how to keep his mouth shut. He learns fast."
    }
  },
  {
    id: "sk_the_next_one",
    title: "The Kid",
    tags: ["law", "crew"],
    when: { origin: "street_kid", flags: { has: ["did_sponsor_kid"] }, since: { did_sponsor_kid: { min: 12 } } },
    weight: 32,
    maxPerRun: 1,
    speaker: "narrator",
    background: "bg.precinct",
    text: "The kid you took off the corner is grown, and arrested with a heavy trunk. He has your number. The prosecutor gave him hers. The best lawyer costs a fortune. Cutting him loose [[draws heat|brings heat|draws attention]] if he talks.",
    left: {
      label: "Get him the best lawyer.",
      meters: { cash: "-l", loyalty: "-s" },
      clear: ["did_sponsor_kid"],
      result: "The best lawyer in Port Calder takes the case. The kid does eighteen months and comes out loyal, and owing you, which is the same thing."
    },
    right: {
      label: "Cut him loose.",
      meters: { heat: "+s", cash: "+s" },
      end: "the_next_one",
      result: "You let him sit. He learns. He learned everything from you."
    }
  },

  // ---- The Nephew: The Inheritance ----
  {
    id: "nephew_the_heir",
    title: "The Toast",
    tags: ["rituals", "law"],
    when: { origin: "nephew", rank: "underboss", flags: { has: ["arc_deacon_blessing", "chair_empty"] },
            meters: { heat: { min: 50 } } },
    weight: 60,
    maxPerRun: 1,
    speaker: "narrator",
    background: "bg.booth",
    text: "Your uncle comes back from Florida for one dinner, to name you his heir in front of the family. The van across the street has waited too. Standing for the toast [[draws heat|brings heat|draws attention]]. Asking him not to costs loyalty.",
    left: {
      label: "Ask him not to say it.",
      meters: { respect: "-m", loyalty: "-s" },
      result: "You ask him to keep it quiet. He's hurt, and says so, and toasts the family instead. The van leaves at midnight, disappointed."
    },
    right: {
      label: "Stand for the toast.",
      meters: { respect: "+m", heat: "+s" },
      end: "the_inheritance",
      result: "You stand. He says your name. Every glass in the room goes up, and so does a microphone in the flower arrangement."
    }
  },

  // ---- Fresh Out: The Spot ----
  {
    id: "freshout_the_spot",
    title: "Your Corner",
    tags: ["rivals", "collections"],
    when: { origin: "fresh_out", turn: { min: 8 }, cast: { renzo: { status: "active", bond: { max: -1 } } } },
    weight: 18,
    maxPerRun: 2,
    cooldown: 14,
    speaker: "renzo",
    background: "bg.street",
    text: "{renzo} ran your old corner the ten years you were away for it. He says it's his now, pleasantly, with two unpleasant men behind him. Taking it back [[draws heat|brings heat|draws attention]]. Letting him keep it [[costs face|costs you face|costs some face]].",
    left: {
      label: "Let him keep it.",
      meters: { respect: "-m", cash: "-s" },
      result: "You let him keep it. He buys you a drink to celebrate, and the corner buys him a new car."
    },
    right: {
      label: "Take it back.",
      meters: { respect: "+m", heat: "+s" },
      add: { style_violent: 1 },
      end: "the_spot",
      result: "You take it back by hand, in an afternoon. {renzo} smiles through a broken tooth and says it was always yours."
    }
  },

  // ---- The Accountant: The Audit ----
  {
    id: "acct_the_storefront",
    title: "A Shingle",
    tags: ["money", "home"],
    when: { origin: "accountant", turn: { min: 10 }, meters: { respect: { max: 50 } } },
    weight: 40,
    maxPerRun: 1,
    speaker: "narrator",
    background: "bg.office",
    text: "Tax season. There's an empty storefront on [[Ferry Street|Mercer Street|Pell Street]] with [[a desk by the window|a desk and a lamp|a desk and a radiator]], for honest returns. The family thinks you're [[going soft|going straight|getting ideas]]. The rent [[costs money|costs you money|costs cash]]. Staying in back [[costs face|costs you face|costs some face]].",
    left: {
      label: "Open the storefront.",
      meters: { cash: "-m", respect: "+s" },
      set: ["acct_went_straight"],
      result: "You hang out a shingle. Eleven hundred returns the first season, all honest. It feels wonderful, and very strange."
    },
    right: {
      label: "Stay in the back office.",
      meters: { loyalty: "+s", respect: "-s" },
      result: "You stay in the back office, with the real books. Somebody else rents the storefront and sells vacuum cleaners."
    }
  },
  {
    id: "acct_the_audit",
    title: "The Letter",
    tags: ["law", "money"],
    when: { origin: "accountant", flags: { has: ["acct_went_straight"] }, since: { acct_went_straight: { min: 4 } } },
    weight: 60,
    maxPerRun: 2,
    cooldown: 10,
    speaker: "narrator",
    background: "bg.office",
    text: "A letter from the IRS. Of the eleven hundred returns your storefront filed, they picked one for audit: your own. Defending it line by line [[draws heat|brings heat|draws attention]]. Closing the storefront costs a fortune.",
    left: {
      label: "Close the storefront.",
      meters: { cash: "-l", respect: "-s" },
      clear: ["acct_went_straight"],
      result: "You close the storefront and settle for a number. The family welcomes you back to the back office, with a smile you don't like."
    },
    right: {
      label: "Defend the return.",
      meters: { respect: "+s", heat: "+s" },
      end: "the_audit",
      result: "You defend it, line by line. The auditor is very impressed. He asks where you learned to do this, and writes down the answer."
    }
  },

  // ---- The Hitter: Ballistics ----
  {
    id: "hitter_lose_the_gun",
    title: "A Good Gun",
    tags: ["orders", "law"],
    when: { origin: "hitter", turn: { min: 6 } },
    weight: 18,
    maxPerRun: 1,
    speaker: "narrator",
    background: "bg.docks",
    text: "The order is to lose the gun in [[the harbor|the river|the bay]]. It's a good gun. It has [[never once jammed|never once missed|been with you nine years]]. It's in your [[coat pocket|waistband|raincoat]] on [[the pier|the ferry slip|pier six]]. Keeping it [[costs loyalty|costs you loyalty|costs some loyalty]]. A new one [[costs money|costs you money|costs cash]].",
    left: {
      label: "Throw it in the water.",
      meters: { cash: "-s", loyalty: "+s" },
      result: "It goes into the water without a splash. You buy another one the next week. It jams twice."
    },
    right: {
      label: "Keep the gun.",
      meters: { loyalty: "-s", respect: "+s" },
      set: ["did_keep_gun"],
      result: "You keep it, in a shoebox in the closet, the way some people keep a ticket stub. You take it out sometimes, just to hold it."
    }
  },
  {
    id: "hitter_the_warrant",
    title: "Door to Door",
    tags: ["law", "home"],
    when: { origin: "hitter", flags: { has: ["did_keep_gun"] }, since: { did_keep_gun: { min: 8 } } },
    weight: 30,
    maxPerRun: 2,
    cooldown: 12,
    speaker: "narrator",
    background: "bg.home",
    text: "Police are going door to door in your building with a warrant for a neighbor's stolen TVs. They're two floors down, and the shoebox is in your closet. Tossing it [[costs money|costs cash|costs you money]]. Sitting tight [[draws heat|brings heat|draws attention]].",
    left: {
      label: "Toss the box out the window.",
      meters: { cash: "-m", respect: "-s" },
      clear: ["did_keep_gun"],
      result: "The shoebox goes out the back window into the alley dumpster. The police find the televisions. You never see the gun again."
    },
    right: {
      label: "Sit tight.",
      meters: { respect: "+s", heat: "+s" },
      end: "ballistics",
      result: "You sit tight. The detective is very thorough. He opens the closet to look for a television, and finds a shoebox instead."
    }
  },

  // ---- The Driver: Small Talk ----
  {
    id: "driver_the_radio",
    title: "The Ballgame",
    tags: ["crew", "orders"],
    when: { origin: "driver", cast: { deacon: { status: "active" } } },
    weight: 24,
    maxPerRun: 4,
    cooldown: 10,
    speaker: "narrator",
    background: "bg.street",
    text: "{deacon|cap} naps in back [[on the way home|on the bridge|in traffic]]. [[The ballgame is|A ballgame is]] on, and [[his two men|two of his captains]] want your opinion, [[as the one who hears everything|as the ears of the car]]. Speaking up costs loyalty. Staying out [[costs face|costs you face|costs some face]].",
    left: {
      label: "Say what you think.",
      meters: { respect: "+s", loyalty: "-s" },
      add: { driver_talked: 1 },
      result: "You tell them exactly what you think, over the ninth inning. They're impressed. You've never talked so much in your life."
    },
    right: {
      label: "Stay out of it. Drive.",
      meters: { loyalty: "-s", respect: "-s" },
      result: "You keep your eyes on the road and say nothing. The men decide you're dull. The Deacon, asleep or not, decides nothing."
    }
  },
  {
    id: "driver_small_talk",
    title: "Behind the Dashboard",
    tags: ["law", "crew"],
    when: { origin: "driver", meters: { heat: { min: 45 } }, count: { driver_talked: { min: 1 } } },
    weight: 30,
    maxPerRun: 1,
    speaker: "narrator",
    background: "bg.yard",
    text: "A mechanic finds a wire [[behind the dashboard|under the back seat]] of the Deacon's car. It's been there [[three|two|four]] years, and you've talked a lot in that time. Telling the Deacon costs his trust. Pulling it quietly [[draws heat|brings heat|draws attention]].",
    left: {
      label: "Tell the Deacon.",
      meters: { respect: "-m", loyalty: "-m" },
      result: "You tell him. He listens, nods, and buys a new car. You drive it. He never again says a word in it, and neither do you."
    },
    right: {
      label: "Pull it. Say nothing.",
      meters: { loyalty: "+s", heat: "+s" },
      end: "small_talk",
      result: "You pull it and throw it in the river. It doesn't matter. Years of tape are already in a federal building."
    }
  },

  // ---- The Widow: Joint Return ----
  {
    id: "widow_vics_books",
    title: "The Freezer",
    tags: ["money", "home"],
    when: { origin: "widow", turn: { min: 4 } },
    weight: 40,
    maxPerRun: 1,
    speaker: "narrator",
    background: "bg.home",
    slots: { acct: { person: "townsman" } },
    text: "Vic kept the real ledger in [[the freezer, under the veal|a bag behind the peas]], in his hand. {acct} says it needs somebody's hand now. Copying it yourself puts your name on it. Giving it to {acct} costs loyalty.",
    left: {
      label: "Give it to the accountant.",
      meters: { cash: "-s", loyalty: "-s" },
      result: "You hand it over, frozen. The accountant thaws it [[on his radiator|in his oven|over a weekend]] and copies it out. You never see Vic's handwriting again."
    },
    right: {
      label: "Copy it out yourself.",
      meters: { cash: "+s", loyalty: "-s" },
      set: ["did_keep_vic_books"],
      result: "You copy it out at the kitchen table, every column, in your own hand. It takes [[a month|six weeks|all winter]]. You know everything now."
    }
  },
  {
    id: "widow_joint_return",
    title: "Twenty Years",
    tags: ["law", "money"],
    when: { origin: "widow", flags: { has: ["did_keep_vic_books"] }, meters: { heat: { min: 70 } } },
    weight: 60,
    maxPerRun: 1,
    speaker: "narrator",
    background: "bg.home",
    text: "[[IRS agents|Two IRS agents|Three IRS agents]] come with a warrant for [[twenty|nineteen]] years of joint returns and anything in your hand. The ledger is in the freezer. Burning it costs a fortune. Letting them in [[draws heat|brings heat|draws attention]].",
    left: {
      label: "Burn the ledger first.",
      meters: { cash: "-l", loyalty: "-m" },
      clear: ["did_keep_vic_books"],
      result: "You burn it in the sink while they ring the bell. The captains never learn what was in it, and never stop asking."
    },
    right: {
      label: "Let them in.",
      meters: { respect: "+s", heat: "+s" },
      end: "joint_return",
      result: "You let them in and make coffee. They're very polite. One of them goes straight to the freezer, as if he had been told."
    }
  },

  // ---- The Ex-Cop: Line of Duty ----
  {
    id: "excop_released",
    title: "Released",
    tags: ["law", "home"],
    when: { origin: "ex_cop", turn: { min: 10 } },
    weight: 16,
    maxPerRun: 1,
    speaker: "narrator",
    slots: { con: { person: "townsman" } },
    background: "bg.precinct",
    text: "{con}, a man you put away for nine years, gets out Monday. He wrote you every year from upstate. You never opened one. A week off costs loyalty. Business as usual [[draws heat|brings heat|draws attention]].",
    left: {
      label: "Take a week off.",
      meters: { loyalty: "-m", cash: "-s" },
      result: "You take a week off and stay home with the blinds down. Nothing happens. The crew notices you were gone."
    },
    right: {
      label: "Business as usual.",
      meters: { respect: "+s", heat: "+s" },
      set: ["arc_excop_released"],
      result: "You go to work like any Monday. You don't open the ninth letter either. You keep it in your coat."
    }
  },
  {
    id: "excop_line_of_duty",
    title: "A Family Job",
    tags: ["orders", "law"],
    when: { origin: "ex_cop", flags: { has: ["arc_excop_released"] }, since: { arc_excop_released: { min: 2 } } },
    weight: 28,
    maxPerRun: 2,
    cooldown: 10,
    speaker: "narrator",
    background: "bg.street",
    text: "A family job on Gantry Street, Saturday night, and too late you realize it's the street where the man you put away moved back in with his mother. Going anyway [[costs face|costs you face|costs some face]]. Sending someone costs loyalty.",
    left: {
      label: "Send someone else.",
      meters: { loyalty: "-m", respect: "-s" },
      result: "You send someone else. The job goes fine. The crew wonders what Gantry Street has on you, and you don't tell them."
    },
    right: {
      label: "Go anyway.",
      meters: { loyalty: "+m", respect: "-s" },
      end: "line_of_duty",
      result: "You go anyway. It's dark. You're almost back to the car when somebody says your old rank, very quietly, behind you."
    }
  },

  // ---- The Dock Kid: Union Card ----
  {
    id: "dockkid_the_choice",
    title: "Choose",
    tags: ["rivals", "favors"],
    when: { origin: "dock_kid", turn: { min: 16 }, meters: { loyalty: { min: 65 } },
            cast: { dunleavy: { status: "active", bond: { min: 0 } } } },
    weight: 14,
    maxPerRun: 1,
    speaker: "dunleavy",
    background: "bg.docks",
    text: "{dunleavy} asks you to stay after the meeting. She knows about the envelopes, the crane, every Thursday. She isn't angry. Choose: the Local, or them. The Local costs loyalty. The family [[costs face|costs you face|costs some face]] on the waterfront.",
    left: {
      label: "Choose the Local.",
      meters: { loyalty: "-m", respect: "+s" },
      cast: { dunleavy: { bond: 1 } },
      result: "You choose the Local. {dunleavy} hugs you, which she has never done. The family hears by morning and lowers your envelope by half."
    },
    right: {
      label: "Choose the family.",
      meters: { cash: "+s", respect: "-m" },
      end: "union_card",
      result: "You choose the family. {dunleavy} nods, and takes your card out of your wallet herself, gently, like a nurse."
    }
  }
]);
