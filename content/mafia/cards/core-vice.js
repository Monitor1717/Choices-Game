// Vice: the numbers, card games, machines, and the back rooms. The money that
// comes in every week whether or not anybody gets hurt, until somebody does.
Game.pack("mafia").cards([

  // ---- What 4-4-4 left behind (any_the_number_hits) ----
  {
    id: "vice_twice_as_much",
    title: "Twice as Much",
    tags: ["vice", "money"],
    when: { flags: { has: ["did_pay_every_slip"] }, since: { did_pay_every_slip: { min: 3 } } },
    weight: 24,
    speaker: "narrator",
    background: "bg.street",
    text: "Since you paid every slip on 4-4-4, [[half the neighborhood|half the Flats|every grandmother on the block]] plays your numbers. Taking every bet means a bigger drawer and a curious patrolman. Passing big bets on costs points and looks scared.",
    left: {
      label: "Take every bet yourself.",
      meters: { cash: "+l", heat: "+m" },
      clear: ["did_pay_every_slip"],
      result: "Two runners, two drawers, a line on payday. A patrolman starts buying his gum there and taking a long time to choose."
    },
    right: {
      label: "Pass big bets to other books.",
      meters: { cash: "+m", respect: "-s" },
      clear: ["did_pay_every_slip"],
      cast: { decimal: { bond: 1 } },
      result: "{decimal} takes the heavy slips for a point. Your book stays the size it was, and people wonder what you're afraid of."
    }
  },
  {
    id: "vice_the_other_book",
    title: "A Man With a Carnation",
    tags: ["vice", "rivals"],
    when: { flags: { has: ["did_short_the_number"] }, since: { did_short_the_number: { min: 3 } } },
    weight: 24,
    speaker: "narrator",
    background: "bg.street",
    text: "Since you paid half on 4-4-4, the old women on Ferry Street play with a runner from across the bridge in [[a carnation|a straw hat|a red carnation]]. Running him off means a fight with {tramontana}. Letting them go costs the book.",
    left: {
      label: "Run the rival runner off.",
      meters: { respect: "+l", heat: "+m", loyalty: "-s" },
      clear: ["did_short_the_number"],
      add: { style_violent: 1 },
      cast: { tramontana: { bond: -1 } },
      result: "You take the carnation, then his slips, then two of his teeth. The old women come back. They aren't happy about why."
    },
    right: {
      label: "Let the customers go.",
      meters: { cash: "-m", respect: "-m" },
      clear: ["did_short_the_number"],
      result: "The old women have found a book that pays. Their old corner goes quiet. {crumbs} asks where the numbers went."
    }
  },

  // ---- The games ----
  {
    id: "vice_hot_streak",
    title: "Six Weeks Running",
    tags: ["vice", "disputes"],
    when: { rank: { max: "soldier" } },
    speaker: "lucky",
    slots: {
      lucky: { person: "civilian" },
      trade: { pool: "trade" }
    },
    background: "bg.booth",
    text: "{lucky}, {trade}, has won your Tuesday game six weeks running, and the regulars watch {lucky.his} hands now. Searching {lucky.him} insults a customer if {lucky.he}'s clean. Letting {lucky.him} play costs the game.",
    left: {
      label: "Have {lucky.him} searched.",
      meters: { respect: "+m", cash: "+s", heat: "+s" },
      schedule: [{ card: "csq_the_limp", in: [6, 14], chance: 0.4, carry: ["lucky"] }],
      add: { style_violent: 1 },
      result: "Nothing up the sleeves. Two cards in a sock. {lucky.first} pays back six weeks in cash and leaves through the kitchen, limping."
    },
    right: {
      label: "Let {lucky.him} play.",
      meters: { cash: "-m", respect: "-s" },
      result: "{lucky.first} wins a seventh week and buys a boat. Two regulars find another game. The dealer gets a raise you didn't give him."
    }
  },
  {
    id: "vice_the_machines",
    title: "For Amusement Only",
    tags: ["vice", "law"],
    when: { rank: { max: "soldier" } },
    speaker: "owner",
    slots: {
      owner: { person: "townie" },
      bar:   { pool: "bar" }
    },
    background: "bg.bar",
    text: "The poker machines at {bar} say FOR AMUSEMENT ONLY and pay from the register. {owner} hears inspectors come Friday. Pulling them costs their income. Paying off the inspector keeps them, and him.",
    left: {
      label: "Leave them. Pay the inspector.",
      meters: { cash: "+m", heat: "+m" },
      schedule: [{ card: "csq_the_inspector_returns", in: [3, 8], chance: 0.6, carry: ["owner", "bar"] }],
      add: { style_greedy: 1 },
      result: "The inspector takes an envelope and plays a few hands while he's there. He wins. Then he comes back on his day off."
    },
    right: {
      label: "Pull the machines.",
      meters: { cash: "-m", heat: "-m" },
      result: "Two men with a hand truck take them out the back. The inspectors find a jukebox, a dartboard, and a very clean bathroom."
    }
  },
  {
    id: "vice_the_back_room",
    title: "With His Pants Half On",
    tags: ["vice", "law"],
    when: { rank: { max: "soldier" } },
    speaker: "narrator",
    background: "bg.night",
    text: "A customer had a heart attack in the back room of the crew's club on Kiln Street, [[with his pants half on|in his socks|with his shoes in his hand]]. He lived. His [[wife's brother|brother-in-law|wife's cousin]], a state senator, is asking. Closing costs a season's take. Staying open dares him.",
    left: {
      label: "Close it for a season.",
      meters: { cash: "-l", heat: "-m" },
      result: "You chain the door and put up a sign about [[renovations|a burst pipe|a death in the family]]. The girls go to work across the bridge, and some of the customers follow."
    },
    right: {
      label: "Send flowers. Stay open.",
      meters: { cash: "+m", heat: "+l" },
      schedule: [{ card: "csq_the_senator", in: [3, 8], chance: 0.6 }],
      result: "Flowers to the hospital, no card. The club stays open. A state car parks outside on Fridays and nobody in it ever gets out."
    }
  },
  {
    id: "vice_the_policy_lady",
    title: "All in Her Head",
    tags: ["vice", "money"],
    when: { rank: { max: "soldier" } },
    speaker: "narrator",
    background: "bg.home",
    slots: { lady: { pool: "name.town.last" } },
    text: "Old Mrs. {lady} has run the numbers from her kitchen for [[thirty|forty|twenty-five]] years, every bet in her head. Now she forgets her grandchildren, not yet a number. A pension costs you monthly. Keeping her on risks her first mistake.",
    left: {
      label: "Give her a pension.",
      meters: { cash: "-m", loyalty: "+s", respect: "+s" },
      schedule: [{ card: "csq_the_niece", in: [8, 16], chance: 0.5, note: "The policy lady's niece writes everything down." }],
      add: { style_generous: 1 },
      result: "An envelope every month until she dies. She trains a niece who writes everything down, which makes {decimal} very nervous."
    },
    right: {
      label: "Keep her working.",
      meters: { cash: "+m", respect: "-m" },
      add: { style_greedy: 1 },
      result: "She works the whole winter. In March she pays one man twice on the same number, and the whole block hears you made her work."
    }
  }
]);
