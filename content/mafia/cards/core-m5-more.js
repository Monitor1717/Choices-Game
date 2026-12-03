// Milestone 5 shared core cards, all ranks: the law, rivals, orders, and the
// calendar. Restraint on the left, force on the right, as in core-street.js.
Game.pack("mafia").cards([

  // ---- Street ranks ----
  {
    id: "more_the_subpoena",
    title: "The Subpoena",
    tags: ["law", "crew"],
    when: { rank: { max: "soldier" } },
    speaker: "narrator",
    background: "bg.precinct",
    text: "[[A grand jury subpoena|A subpoena|A federal subpoena]] names you, in a case about a man you met once at a [[christening|wake|wedding]]. The family's lawyer works for the family. Your own lawyer [[costs money|costs cash|costs you money]], and looks like distrust.",
    left: {
      label: "Get your own lawyer.",
      meters: { cash: "-m", loyalty: "-s" },
      result: "You hire your own lawyer, a quiet woman from Halyard Street. She's very good. The family notices you wanted someone of your own."
    },
    right: {
      label: "Use the family's lawyer.",
      meters: { loyalty: "+s", heat: "+s" },
      result: "You use the family's lawyer. He advises you beautifully, and reports every word you say in his office to your capo."
    }
  },
  {
    id: "more_the_rival_kid",
    title: "Across the Bridge",
    tags: ["rivals", "crew"],
    when: { rank: { max: "soldier" } },
    speaker: "kid",
    slots: { kid: { person: "kid" }, rival: { pool: "rival.crew" } },
    background: "bg.bar",
    text: "{kid}, who runs errands for {rival}, wants to run them for you instead, and brings a tip about a truck. Using it starts trouble with his crew. Sending him back costs the truck.",
    left: {
      label: "Send him back.",
      meters: { cash: "-s", respect: "+s" },
      result: "You send him back, and tell his crew he came. They thank you, and the kid is never seen on the street again."
    },
    right: {
      label: "Take the information.",
      meters: { cash: "+m", heat: "+s" },
      result: "You take the information, and the truck. The kid works for you now. You never quite trust him, which turns out to be wise."
    }
  },
  {
    id: "more_the_easter",
    title: "Easter Sunday",
    tags: ["rituals", "home"],
    when: { rank: { max: "soldier" }, season: "spring" },
    speaker: "narrator",
    background: "bg.church",
    text: "On Easter the capo wants you at the back of the church, watching the door. Your mother is in the [[third|second|fourth]] pew, saving you a seat. Sitting with her costs the capo's trust. The door costs her.",
    left: {
      label: "Watch the door.",
      meters: { loyalty: "+s", respect: "-s" },
      result: "You watch the door through the whole Mass. Your mother looks back at you during the homily, and then doesn't look back again."
    },
    right: {
      label: "Sit with your mother.",
      meters: { loyalty: "-s", respect: "+s" },
      result: "You sit with your mother. Nothing happens at the door. Your capo says nothing, but he moves you to the back of the line for a month."
    }
  },
  {
    id: "more_the_detectives_coffee",
    title: "Coffee with a Detective",
    tags: ["law", "favors"],
    when: { rank: { max: "soldier" } },
    speaker: "detective",
    slots: { detective: { person: "townsman" } },
    background: "bg.booth",
    text: "Detective {detective} sits down at your diner table, uninvited, and says he knows your mother and your car, and would like to know your capo. Chatting looks odd to the crew. Walking out puts you on his list.",
    left: {
      label: "Chat. Tell him nothing.",
      meters: { respect: "-s", heat: "-s" },
      result: "You talk about baseball for an hour. He leaves a dollar on the table and his card under the dollar. You leave both."
    },
    right: {
      label: "Walk out on him.",
      meters: { respect: "+s", heat: "+s" },
      result: "You walk out without a word. The crew hears you walked out on a detective, which helps. The detective starts parking outside your building."
    }
  },
  {
    id: "more_the_bad_order",
    title: "A Bad Order",
    tags: ["orders", "crew"],
    when: { rank: { max: "soldier" } },
    speaker: "narrator",
    slots: { mark: { person: "townsman" } },
    background: "bg.street",
    text: "Your capo wants {mark} taught a lesson tonight. You know {mark.first}: he owes nothing, he insulted nobody, and he's dating the capo's ex-wife. Warning him off disobeys the capo. Doing it costs you some pride.",
    left: {
      label: "Warn him off instead.",
      meters: { loyalty: "-m", heat: "-s" },
      result: "You warn {mark.first} to stop seeing her, quietly. He does. Your capo hears you were gentle, and decides you aren't to be trusted with lessons."
    },
    right: {
      label: "Do what you're told.",
      meters: { loyalty: "+m", respect: "-s" },
      add: { style_violent: 1 },
      result: "You do it. The capo's ex-wife stops seeing {mark.first}, and starts seeing a detective. The capo blames you for that too."
    }
  },
  {
    id: "more_the_christmas_envelopes",
    title: "Christmas Envelopes",
    tags: ["rituals", "money"],
    when: { rank: { max: "soldier" }, season: "winter" },
    speaker: "narrator",
    background: "bg.street",
    text: "At Christmas every shop on the route gives a bigger envelope. This year [[the shoemaker|the tailor|one shop]] gives you a fruitcake. The shop is closing. Collecting from him shames you. The fruitcake costs your envelope.",
    left: {
      label: "Collect the envelope.",
      meters: { cash: "+s", respect: "-m" },
      result: "You collect the envelope from a man who's going out of business. The whole street watches you take a closing man's last Christmas."
    },
    right: {
      label: "Accept the fruitcake.",
      meters: { cash: "-s", respect: "-s" },
      result: "You thank him for the fruitcake and wish him a good retirement. It's a terrible fruitcake. You eat all of it anyway."
    }
  },

  // ---- Capo and Underboss ----
  {
    id: "more_the_wiretap_rumor",
    title: "The Phones",
    tags: ["law", "orders"],
    when: { rank: { min: "capo", max: "underboss" } },
    speaker: "narrator",
    background: "bg.office",
    text: "A [[friend|cousin|neighbor]] at the phone company says your crew's phones may be tapped, all of them, and has been [[for some time|since spring|for months]]. Feeding them stories is clever, and risky. New phones cost money and slow business.",
    left: {
      label: "Feed them stories.",
      meters: { respect: "+s", heat: "+s" },
      result: "You have your soldiers talk on the tapped phones about fake shipments to fake piers. The agents spend a month watching empty water."
    },
    right: {
      label: "New phones, no talking.",
      meters: { cash: "-m", heat: "-m" },
      result: "You order pay phones only and say nothing on them either. Business slows. The government's transcripts get very boring."
    }
  },
  {
    id: "more_the_bribe_refused",
    title: "An Honest Man",
    tags: ["law", "money"],
    when: { rank: { min: "capo", max: "underboss" } },
    speaker: "inspector",
    slots: { inspector: { person: "townsman" } },
    background: "bg.office",
    text: "{inspector}, a new building inspector, refused an envelope from your crew this morning and put it in his report, with the date and the amount. Another inspector costs money. Leaning on this one brings heat, and he has a newborn.",
    left: {
      label: "Find another inspector.",
      meters: { cash: "-m", heat: "-s" },
      result: "You have the inspection reassigned to an older man who likes envelopes. The young inspector's report sits in a drawer, for now."
    },
    right: {
      label: "Lean on the inspector.",
      meters: { respect: "+s", heat: "+m" },
      result: "Somebody explains the job to him outside his house. He changes his report. He also keeps a copy of the first one, in a safe place."
    }
  },
  {
    id: "more_the_hijacked_shipment",
    title: "Taxed",
    tags: ["rivals", "money"],
    when: { rank: { min: "capo", max: "underboss" } },
    speaker: "narrator",
    slots: { rival: { pool: "rival.crew" }, swag: { pool: "swag" } },
    background: "bg.yard",
    text: "{rival|cap} stopped your {swag} on the turnpike and took ten percent as a toll, for the second time this month. Taxing them back means heat. Changing the route costs time and face.",
    left: {
      label: "Tax them back.",
      meters: { cash: "+m", heat: "+s" },
      result: "You stop two of their trucks and take twenty percent. They call a sit-down. You go, and bring their twenty percent as a gift."
    },
    right: {
      label: "Change the route.",
      meters: { cash: "-s", respect: "-s" },
      result: "You change the route through the back roads. It takes four hours longer. {rival|cap} finds the new route by Christmas."
    }
  },
  {
    id: "more_the_union_election",
    title: "The Union Election",
    tags: ["orders", "money"],
    when: { rank: { min: "capo", max: "underboss" } },
    speaker: "narrator",
    slots: { candidate: { person: "townsman" } },
    background: "bg.docks",
    text: "The teamsters local is electing a president. Your candidate, {candidate}, is a reliable drunk. The reformer is sober and ahead. Rigging the count brings the Labor Department. An honest count loses the pension fund.",
    left: {
      label: "Let the vote count honestly.",
      meters: { cash: "-m", respect: "-s" },
      result: "You let them count. The reformer wins. He cleans up the pension fund within a year, and your family's share of it disappears."
    },
    right: {
      label: "Rig the count.",
      meters: { cash: "+m", heat: "+m" },
      result: "Your men help count. {candidate.first} wins in a landslide. The Department of Labor asks to see the ballots, which have been lost."
    }
  },
  {
    id: "more_the_twins",
    title: "The Twins",
    tags: ["crew", "rivals"],
    when: { rank: { min: "capo", max: "underboss" } },
    speaker: "narrator",
    slots: { twin: { person: "wiseguy" } },
    background: "bg.bar",
    text: "{twin} and his twin brother both work for you, have stopped speaking over money, and each wants you to deal with the other. Sitting them down costs an afternoon. Keeping one costs you the other.",
    left: {
      label: "Sit them down together.",
      meters: { cash: "-s", respect: "+s" },
      result: "You sit them down with their mother. Their mother settles it in fifteen minutes. They go back to work, and back to speaking."
    },
    right: {
      label: "Keep the better one.",
      meters: { cash: "+s", loyalty: "-m" },
      result: "You keep the better earner and send the other to another crew. Half the time, nobody can tell which one you kept."
    }
  },
  {
    id: "more_the_relocation",
    title: "The New Club",
    tags: ["crew", "money"],
    when: { rank: { min: "capo", max: "underboss" } },
    speaker: "narrator",
    slots: { changed: { pool: "changed" } },
    background: "bg.bar",
    text: "The building your social club has used for [[forty|fifty|thirty-five]] years is sold, to be {changed} by spring. The old men want you to buy it, at any price. Moving [[costs their loyalty|loses their loyalty|costs you their loyalty]].",
    left: {
      label: "Buy the building.",
      meters: { cash: "-l", loyalty: "+m" },
      result: "You buy the building for twice what it's worth. The club stays. The old men toast you every night, and the buyer toasts you too."
    },
    right: {
      label: "Find a new club.",
      meters: { cash: "-s", loyalty: "-m" },
      result: "You find a storefront on Kiln Street and move everything, the photographs, the espresso machine, the card table. The old men never come."
    }
  },

  // ---- Boss ----
  {
    id: "more_the_table_seat",
    title: "An Empty Seat",
    tags: ["rivals", "orders"],
    when: { rank: "boss" },
    speaker: "table",
    background: "bg.booth",
    text: "A boss at the Table has died, and two men want his seat. The Table wants your opinion. One sends you very good wine. The other sends nothing. Backing the wine means owing favors. Backing the other costs the wine.",
    left: {
      label: "Back the one with the wine.",
      meters: { cash: "+s", respect: "-s" },
      result: "You back the man with the wine. He wins the seat. The wine keeps coming. So do his requests, every single month."
    },
    right: {
      label: "Back the one with no wine.",
      meters: { respect: "+s", loyalty: "-s" },
      result: "You back the man who sent nothing. He wins the seat. He owes you nothing and says so, which you find you respect."
    }
  },
  {
    id: "more_the_government_offer",
    title: "Thirty Years or Five",
    tags: ["law", "crew"],
    when: { rank: "boss" },
    speaker: "narrator",
    slots: { capo: { person: "wiseguy" } },
    background: "bg.precinct",
    text: "{capo}, one of your captains, is offered five years instead of thirty, for one name. The Table assumes it's yours. Silencing him brings heat. Paying his family's bills [[costs money|costs cash|costs you money]], and means trusting him.",
    left: {
      label: "Have him silenced.",
      meters: { loyalty: "-m", heat: "+m" },
      add: { style_violent: 1 },
      result: "He's found hanged in his cell before trial. The government says suicide. The rest of your captains say nothing at all, for a long time."
    },
    right: {
      label: "Take care of his family.",
      meters: { cash: "-m", loyalty: "+m" },
      result: "You pay his mortgage, his kids' tuition, and his wife's car. He takes the thirty years. He sends you a Christmas card every year."
    }
  },
  {
    id: "more_the_strike_breaker",
    title: "The Strike",
    tags: ["money", "rivals"],
    when: { rank: "boss" },
    speaker: "narrator",
    background: "bg.docks",
    text: "The garbage haulers have been on strike three weeks, and the city stinks. The mayor wants it over, the union wants it to run, and both pay your family. Ending it [[costs money|costs you money|costs cash]]. Another week [[costs face|costs you face|costs some face]].",
    left: {
      label: "End it fairly.",
      meters: { cash: "-s", respect: "+m" },
      result: "You put both sides in a room and give the union half of what it wants. The trucks roll Monday. The mayor sends a thank-you note, unsigned."
    },
    right: {
      label: "Let it run a week more.",
      meters: { cash: "+m", respect: "-m" },
      result: "You let it run, and collect from both sides for every extra day. The city stinks for another week. Everyone knows who held the nose."
    }
  },
  {
    id: "more_the_last_old_timer",
    title: "The Last of Them",
    tags: ["rituals", "crew"],
    when: { rank: "boss" },
    speaker: "old",
    slots: { old: { person: "wiseguy" } },
    background: "bg.booth",
    text: "{old}, ninety-one, the last man from the family's start, wants to tell you how it really began before he dies. Listening means knowing things nobody should. Refusing turns away the family's oldest man.",
    left: {
      label: "Refuse to hear it.",
      meters: { respect: "-s", loyalty: "+s" },
      result: "You tell him gently that some things stay buried. He's disappointed, then relieved. He dies in his sleep that spring."
    },
    right: {
      label: "Listen to all of it.",
      meters: { respect: "+s", heat: "+s" },
      result: "You listen to all of it, over four Sundays. Some of it makes you laugh and some of it makes you check the windows."
    }
  },

// ---- Quiet years at the top ----
  {
    id: "more_the_foundation",
    title: "The Foundation",
    tags: ["money", "law"],
    when: { rank: { min: "underboss" } },
    speaker: "narrator",
    background: "bg.office",
    text: "Your accountant suggests a charitable foundation: scholarships, a wing, a plaque with your name on it. A real charity [[costs money|costs you money|costs cash]]. Using it to wash money [[costs face|costs you face|costs some face]] if anyone looks.",
    left: {
      label: "Run it as a real charity.",
      meters: { cash: "-m", heat: "-m" },
      result: "You fund real scholarships with real money. Forty kids go to college on you. The FBI finds it very hard to say your name with a sneer."
    },
    right: {
      label: "Use it to launder money.",
      meters: { cash: "+m", respect: "-s" },
      result: "The foundation gives away very little and washes a great deal. The plaque is beautiful. The IRS reads foundations' returns for fun."
    }
  },
  {
    id: "more_the_quiet_year",
    title: "A Quiet Year",
    tags: ["orders", "law"],
    when: { rank: { min: "underboss" } },
    speaker: "narrator",
    background: "bg.office",
    text: "[[Your lawyer|Your lawyer|The family's lawyer]] says an indictment is close, and the best defense is a boring year: no new business, no [[meetings|weddings|meetings, not even weddings]]. Shutting down [[costs loyalty|costs you loyalty|costs some loyalty]]. Business as usual [[costs face|costs you face|costs some face]] if they come.",
    left: {
      label: "Business as usual.",
      meters: { loyalty: "+s", respect: "-s" },
      result: "You keep everything running. The captains are happy. The lawyer sends you a list of good attorneys in other cities, just in case."
    },
    right: {
      label: "Shut down. Play it quiet.",
      meters: { heat: "-l", loyalty: "-m" },
      result: "You order a year of nothing. The indictment stalls. Your captains get thin and restless, and some of them start their own business."
    }
  },
  {
    id: "more_the_legitimate_business",
    title: "Going Legitimate",
    tags: ["money", "home"],
    when: { rank: "boss" },
    speaker: "narrator",
    background: "bg.office",
    text: "Your son-in-law has a plan to take the family's money fully legitimate in ten years: real estate, parking, linen, all of it clean. He has spreadsheets. Starting it tries the captains' patience. Ignoring it costs your son-in-law.",
    left: {
      label: "Thank him. Ignore the plan.",
      meters: { loyalty: "+s", cash: "-s" },
      result: "You thank him and put the spreadsheets in a drawer. Your son-in-law is hurt. He starts a parking company himself, and does well."
    },
    right: {
      label: "Start the plan.",
      meters: { heat: "-m", loyalty: "-m" },
      result: "You start moving money into parking garages. It's slow and honest and dull. Your captains wonder aloud what they are for now."
    }
  },
  {
    id: "more_the_peace_offering",
    title: "Peace",
    tags: ["rivals", "rituals"],
    when: { rank: "boss" },
    speaker: "narrator",
    slots: { rival: { pool: "rival.crew" } },
    background: "bg.booth",
    text: "{rival|cap} invites you to the wedding of their boss's daughter, with a seat at [[the head table|the second table|the family table|the bride's table]]. Going could be peace, or the easiest place to find you. Sending a gift instead is a snub they'll note.",
    left: {
      label: "Go, unarmed.",
      meters: { respect: "+m", loyalty: "-s" },
      result: "You go unarmed and dance with the bride. The peace holds for years. Some of your captains think you got lucky. You think so too."
    },
    right: {
      label: "Send a gift.",
      meters: { respect: "-m", cash: "-s" },
      result: "You send a silver service and regrets. They accept the gift and note the regrets. The peace is cooler than it might have been."
    }
  },
  {
    id: "more_the_capo_retires",
    title: "Florida",
    tags: ["crew", "orders"],
    when: { rank: "boss" },
    speaker: "capo",
    slots: { capo: { person: "wiseguy" } },
    background: "bg.office",
    text: "{capo}, your oldest captain, wants to retire to Florida and leave his crew to his son, who is thirty and soft. The son [[costs loyalty|costs you loyalty|costs some loyalty]]. The crew's own choice [[costs face|costs you face|costs some face]].",
    left: {
      label: "Give it to the son.",
      meters: { loyalty: "-m", heat: "-s" },
      result: "You give it to the son. The crew earns half what it did, but nobody gets arrested, because nobody does anything."
    },
    right: {
      label: "Give it to the crew's choice.",
      meters: { loyalty: "+m", respect: "-s" },
      result: "You give the crew to the man they chose. {capo.first} goes to Florida angry. His son goes into real estate, and is happy."
    }
  },
  {
    id: "more_the_grand_jury_leak",
    title: "A Friend in the Courthouse",
    tags: ["law", "favors"],
    when: { rank: { min: "underboss" } },
    speaker: "narrator",
    background: "bg.precinct",
    text: "A court clerk offers you the grand jury's witness list, for a price. The list would tell you exactly who's talking. It would also make you guilty of something new, and the clerk is very nervous.",
    left: {
      label: "Don't touch it.",
      meters: { respect: "-s", heat: "-s" },
      result: "You send the clerk away. You never learn who was talking. The clerk is arrested a month later, selling the list to someone else."
    },
    right: {
      label: "Buy the list.",
      meters: { cash: "-m", loyalty: "+s" },
      result: "You buy it. Three names. You do nothing with them, yet. The three men feel something change in the way they're greeted."
    }
  },
  {
    id: "more_the_old_photograph",
    title: "Nineteen Years Old",
    tags: ["home", "rituals"],
    when: { rank: { min: "underboss" }, age: { min: 50 } },
    speaker: "narrator",
    background: "bg.home",
    text: "In a drawer, a photograph: you at nineteen, on a corner, laughing. Everyone else in it is dead or in prison. Your grandson wants it for the hall. Hanging it [[costs face|costs you face|costs some face]]. The drawer costs him, and loyalty.",
    left: {
      label: "Put it back in the drawer.",
      meters: { respect: "+s", loyalty: "-s" },
      result: "You put it back under the insurance papers. Nobody sees a soft old man. Your grandson stops asking. You think about the corner all night anyway."
    },
    right: {
      label: "Hang it in the hall.",
      meters: { respect: "-s", loyalty: "+s" },
      result: "You hang it in the hall. The old-timers stop in front of it and tell stories about the dead. Your captains hear the stories and start counting your years."
    }
  },
  {
    id: "more_the_bodyguard_tired",
    title: "The Driver Is Tired",
    tags: ["crew", "home"],
    when: { rank: "boss" },
    speaker: "guard",
    slots: { guard: { person: "wiseguy" } },
    background: "bg.yard",
    text: "{guard}, who has driven you for nine years, is falling asleep at red lights. His wife is sick, and he'll never ask for time off. Letting him drive risks a crash. A month off leaves you driving yourself.",
    left: {
      label: "Let him keep driving.",
      meters: { loyalty: "-s", heat: "-s" },
      result: "You let him keep driving and sit up front to keep him awake. You talk more than you have in years. He never falls asleep again."
    },
    right: {
      label: "Give him a month off.",
      meters: { loyalty: "+m", heat: "+s" },
      result: "You give him a month, paid, and drive yourself. You're a terrible driver. Everyone in the family notices you're alone in the car."
    }
  }
]);
