// Short cards that allow twists (DESIGN.md 20.3), spread across the ranks. Own text
// 160 characters at most; the restrained choice is on the left, the forceful one on
// the right, so a twist can raise the price of either.
Game.pack("cityhall").cards([

  // ---- precinct ----
  {
    id: "short_the_yard_sign",
    title: "Yard Signs",
    tags: ["precinct", "rivals"],
    twists: true,
    when: { rank: { max: "alderman" } },
    weight: 8,
    speaker: "narrator",
    slots: { street: { pool: "street" } },
    background: "bg.street",
    text: "Your signs on {street} vanish [[overnight|by Tuesday|every weekend]], and [[Gloria's|the other side's]] go up. More signs [[costs money|costs cash|costs you money]]. Pulling theirs [[risks scandal|invites scandal|risks a scandal]].",
    left: {
      label: "Put up more signs.",
      meters: { chest: "-s", approval: "+s" },
      result: "You put up forty more. Thirty-one disappear. Nine survive, on lawns belonging to people who sit on their porches at night."
    },
    right: {
      label: "Send the precinct out at night.",
      meters: { approval: "+s", scandal: "+s" },
      result: "Your workers pull up every one of the other side's signs by dawn. Everyone on {street} knows exactly who did it."
    }
  },
  {
    id: "short_the_ride_to_the_polls",
    title: "Rides to the Polls",
    tags: ["precinct", "rituals"],
    twists: true,
    when: { rank: { max: "council_president" } },
    weight: 8,
    speaker: "narrator",
    background: "bg.precinct",
    text: "Election day: forty seniors need rides, and you have [[two cars|one van|three cars and a pickup]]. Driving [[costs money|costs cash|costs you money]]. City vans [[risks scandal|invites scandal|risks a scandal]].",
    left: {
      label: "Drive them yourself.",
      meters: { approval: "+s", chest: "-s" },
      result: "You drive all day. By the last trip you know every grandchild's name in the precinct, and every one of their grievances."
    },
    right: {
      label: "Borrow city vans.",
      meters: { party: "+m", chest: "-s" },
      result: "Forty seniors ride to the polls in vans that say Department of Streets on the side. Somebody takes a picture."
    }
  },
  {
    id: "short_the_hydrant",
    title: "The Hydrant",
    tags: ["precinct", "orders"],
    twists: true,
    when: { rank: { max: "alderman" } },
    weight: 8,
    speaker: "narrator",
    slots: { voter: { person: "voter" } },
    background: "bg.street",
    text: "{voter}'s hydrant has leaked since spring. A work order takes a month and [[costs Club favor|costs you Club favor|costs Club goodwill]]. A call downtown is a favor owed.",
    left: {
      label: "File a work order.",
      meters: { approval: "+s", party: "-s" },
      result: "The work order goes into a pile. The hydrant goes on leaking. {voter} calls every Monday to tell you so."
    },
    right: {
      label: "Call in a favor.",
      meters: { approval: "+m", party: "-m" },
      result: "A truck comes the same afternoon. The man at the water department says you owe him one, and writes it down."
    }
  },
  {
    id: "short_the_challenge",
    title: "The Petitions",
    tags: ["precinct", "rivals"],
    twists: true,
    when: { rank: { min: "captain", max: "council_president" } },
    weight: 8,
    speaker: "narrator",
    slots: { pol: { person: "pol" } },
    background: "bg.office",
    text: "{pol} filed petitions against your slate, a third signed by the same [[left hand|ballpoint pen|tired person]]. A challenge costs votes. Silence costs Club favor.",
    left: {
      label: "Let the voters decide.",
      meters: { approval: "+s", party: "-m" },
      result: "{pol} gets on the ballot and loses by a lot. The Club wanted it to be by more."
    },
    right: {
      label: "Challenge every page.",
      meters: { party: "+m", approval: "-s" },
      result: "A hearing officer strikes {pol} from the ballot on a Tuesday. {pol.he|cap} calls it democracy at work, in quotation marks."
    }
  },

  // ---- favors ----
  {
    id: "short_the_nephew",
    title: "A Nephew",
    tags: ["favors", "club"],
    twists: true,
    weight: 8,
    speaker: "narrator",
    slots: { pol: { person: "pol" }, job: { pool: "job" } },
    background: "bg.club",
    text: "{pol}'s nephew needs work as {job}. A no costs Club favor. A yes risks scandal.",
    left: {
      label: "Post the job publicly.",
      meters: { party: "-m", approval: "+s" },
      result: "A woman with twenty years of experience gets it. {pol} sends you a card that says only Congratulations, underlined."
    },
    right: {
      label: "Hire the nephew.",
      meters: { party: "+m", scandal: "+s" },
      result: "The nephew starts Monday and is late Tuesday. {pol} thanks you at every Club dinner for a year."
    }
  },
  {
    id: "short_the_ticket",
    title: "A Ticket",
    tags: ["favors", "law"],
    twists: true,
    weight: 8,
    speaker: "narrator",
    slots: { voter: { person: "voter" } },
    background: "bg.office",
    text: "{voter} has a [[parking|speeding|taillight]] ticket and thirty years on the slate. Fixing it [[risks scandal|invites scandal|risks a scandal]]. Telling {voter.him} to pay [[costs votes|costs you votes|costs some votes]].",
    left: {
      label: "Tell {voter.him} to pay it.",
      meters: { approval: "-m", scandal: "-s" },
      result: "{voter.he|cap} pays it, slowly, in quarters, at the counter, so the clerk can see how {voter.he} feels about it."
    },
    right: {
      label: "Make it go away.",
      meters: { approval: "+m", scandal: "+s" },
      result: "One call and the ticket is gone. {voter} tells the whole block. The whole block starts bringing you tickets."
    }
  },
  {
    id: "short_the_permit",
    title: "A Permit",
    tags: ["favors", "money"],
    twists: true,
    when: { rank: { min: "alderman" } },
    weight: 8,
    speaker: "narrator",
    slots: { builder: { person: "builder" } },
    background: "bg.office",
    text: "{builder} needs a permit for a [[garage|porch|second floor]] that is already built. Signing it today risks scandal. The counter costs his checks.",
    left: {
      label: "Send him to the counter.",
      meters: { chest: "-s", party: "-s" },
      result: "He waits in line with everybody else for three weeks. He tells everybody else in line who you are."
    },
    right: {
      label: "Sign it today.",
      meters: { chest: "+m", scandal: "+s" },
      result: "The permit is dated last spring. {builder} sends a check to the campaign, dated this one."
    }
  },
  {
    id: "short_the_bar_license",
    title: "Last Call",
    tags: ["favors", "rituals"],
    twists: true,
    weight: 8,
    speaker: "narrator",
    slots: { voterman: { person: "voterman" } },
    background: "bg.street",
    text: "{voterman}'s tavern wants a three a.m. license; the neighbors want sleep. Siding with neighbors [[costs money|costs cash|costs you money]]. The license [[costs votes|costs you votes|costs some votes]].",
    left: {
      label: "Side with the neighbors.",
      meters: { approval: "+s", chest: "-s" },
      result: "The tavern closes at one. {voterman} hangs your picture behind the bar, upside down."
    },
    right: {
      label: "Get him the license.",
      meters: { chest: "+m", approval: "-s" },
      result: "The tavern stays open until three. {voterman} hosts your next fundraiser there, and the neighbors hold their own on the sidewalk."
    }
  },

  // ---- money ----
  {
    id: "short_the_envelope",
    title: "An Envelope",
    tags: ["money", "favors"],
    twists: true,
    weight: 8,
    speaker: "narrator",
    slots: { sum: { pool: "sum", tags: ["small"] } },
    background: "bg.office",
    text: "An envelope of {sum} arrives at your [[office|house]] with [[no note|no name]]. Everyone knows the sender but you. Keeping it risks scandal. Charity costs money.",
    left: {
      label: "Give it to charity.",
      meters: { chest: "-s", scandal: "-s" },
      result: "The food pantry gets {sum} and a very confusing thank-you letter goes to nobody in particular."
    },
    right: {
      label: "Put it in the chest.",
      meters: { chest: "+m", scandal: "+s" },
      result: "It goes in the war chest. A month later, someone calls to ask how you liked the envelope."
    }
  },
  {
    id: "short_the_raffle",
    title: "The Raffle",
    tags: ["money", "rituals"],
    twists: true,
    when: { rank: { max: "alderman" } },
    weight: 8,
    speaker: "narrator",
    background: "bg.club",
    text: "The ward raffle is a [[new car|color television|week in Florida]]. {teddy} wants a Club friend to win. A real draw [[costs Club favor|costs you Club favor|costs Club goodwill]]. A rigged one [[risks scandal|invites scandal|risks a scandal]].",
    left: {
      label: "Draw a real ticket.",
      meters: { party: "-s", approval: "+s" },
      result: "A crossing guard wins. She cries. The Club calls it a waste of a perfectly good prize."
    },
    right: {
      label: "Let Teddy pick.",
      meters: { party: "+m", scandal: "+s" },
      result: "The winner is Teddy's brother-in-law, for the third year running. The crowd claps the way crowds do when they know."
    }
  },
  {
    id: "short_the_fundraiser",
    title: "Two Hundred a Plate",
    tags: ["money", "club"],
    twists: true,
    weight: 8,
    speaker: "narrator",
    background: "bg.club",
    text: "Your fundraiser is Friday, [[thirty|forty-one|twenty-two]] plates sold of three hundred. A smaller room [[costs Club favor|costs you Club favor|costs Club goodwill]]. Selling to city workers [[risks scandal|invites scandal|risks a scandal]].",
    left: {
      label: "Move to a smaller room.",
      meters: { chest: "-s", party: "-s" },
      result: "The smaller room is full, which looks fine in the photos. The Club notices which room you used."
    },
    right: {
      label: "Sell plates to city workers.",
      meters: { chest: "+m", scandal: "+s" },
      result: "Two hundred city workers each buy a plate, from paychecks you helped them get. The hall is packed and very polite."
    }
  },
  {
    id: "short_the_loan",
    title: "Short This Month",
    tags: ["money", "home"],
    twists: true,
    weight: 8,
    speaker: "narrator",
    background: "bg.home",
    text: "Your own account is short: the [[roof|car|tuition]], again. A second job [[costs money|costs cash|costs you money]] and time. Borrowing from the campaign [[risks scandal|invites scandal|risks a scandal]].",
    left: {
      label: "Take a second job.",
      meters: { chest: "-s", approval: "+s" },
      result: "You sell insurance on Saturdays. Half your customers are voters, and they tell you about potholes while signing."
    },
    right: {
      label: "Borrow from the campaign.",
      meters: { chest: "-m", scandal: "+s" },
      result: "You write it down as a loan, in pencil. You mean to pay it back. Everyone who does this means to pay it back."
    }
  },

  // ---- press ----
  {
    id: "short_the_quote",
    title: "A Quote",
    tags: ["press", "rivals"],
    twists: true,
    weight: 8,
    speaker: "delia",
    background: "bg.newsroom",
    text: "{delia} wants a quote on the [[budget|bridge closing|snowplow contract]] by five. What you think would cost a friend at the Club. No comment costs votes.",
    left: {
      label: "Say no comment.",
      meters: { approval: "-m", party: "+s" },
      result: "The story says you declined to comment. It also says everyone else commented. Readers can count."
    },
    right: {
      label: "Say what you think.",
      meters: { approval: "+m", party: "-m" },
      result: "Your quote is the headline. The friend calls at seven, and does not call again for a year."
    }
  },
  {
    id: "short_the_radio",
    title: "Call-In Show",
    tags: ["press", "precinct"],
    twists: true,
    weight: 8,
    speaker: "narrator",
    slots: { press: { person: "press" } },
    background: "bg.newsroom",
    text: "On a call-in show, the first caller asks about [[the towing lots|the garbage strike|your brother-in-law]], live. Careful [[costs votes|costs you votes|costs some votes]]. Attacking [[risks scandal|invites scandal|risks a scandal]].",
    left: {
      label: "Answer carefully.",
      meters: { approval: "-s", scandal: "-s" },
      result: "You answer so carefully that nobody understands the answer. The second caller asks about the weather, out of mercy."
    },
    right: {
      label: "Go after the caller.",
      meters: { approval: "+s", scandal: "+s" },
      result: "You win the argument. The caller turns out to be someone's grandmother, and the clip plays at noon, six, and ten."
    }
  },
  {
    id: "short_the_photo_op",
    title: "A Shovel",
    tags: ["press", "rituals"],
    twists: true,
    weight: 8,
    speaker: "narrator",
    background: "bg.street",
    text: "A groundbreaking for a [[library|firehouse|senior center]] you voted against. Staying away [[costs votes|costs you votes|costs some votes]]. A shovel [[costs Club favor|costs you Club favor|costs Club goodwill]].",
    left: {
      label: "Stay away.",
      meters: { approval: "-m", party: "+s" },
      result: "The photo runs with three aldermen holding shovels. People ask where you were. You were consistent."
    },
    right: {
      label: "Hold a shovel.",
      meters: { approval: "+m", party: "-s" },
      result: "You hold the shovel in the middle of the picture. {delia} runs your old vote under it, in a box."
    }
  },

  // ---- club ----
  {
    id: "short_the_dinner_seat",
    title: "The Seating Chart",
    tags: ["club", "rituals"],
    twists: true,
    weight: 8,
    speaker: "narrator",
    background: "bg.club",
    text: "At the spring dinner you're seated by [[a ward boss nobody likes|an indicted alderman]]. Leaving early [[costs Club favor|costs you Club favor|costs Club goodwill]]. Working the room [[costs money|costs cash|costs you money]].",
    left: {
      label: "Leave early, politely.",
      meters: { party: "-s", approval: "+s" },
      result: "You leave after the soup. Everyone at the head table watches you go, and writes down when."
    },
    right: {
      label: "Work the whole room.",
      meters: { party: "+m", chest: "-s" },
      result: "You shake two hundred hands and buy three rounds. Your hand hurts for a week. The Club remembers who stayed."
    }
  },
  {
    id: "short_the_loyalty_vote",
    title: "A Party Vote",
    tags: ["club", "orders"],
    twists: true,
    when: { rank: { min: "alderman" } },
    weight: 8,
    speaker: "narrator",
    background: "bg.chamber",
    text: "The Club wants every vote for the [[sewer bond|budget|parking tax]]. Your ward hates it. Voting with the ward [[costs Club favor|costs you Club favor|costs Club goodwill]]. With the Club [[costs votes|costs you votes|costs some votes]].",
    left: {
      label: "Vote with the ward.",
      meters: { party: "-m", approval: "+m" },
      result: "You vote no. It passes anyway. The Club counts the no votes on one hand, and yours is the thumb."
    },
    right: {
      label: "Vote with the Club.",
      meters: { party: "+m", approval: "-m" },
      result: "You vote yes. Your ward hears about it before you get home, from a neighbor who listened on the radio."
    }
  },
  {
    id: "short_the_backroom",
    title: "Upstairs",
    tags: ["club", "favors"],
    twists: true,
    when: { rank: { min: "captain" } },
    weight: 8,
    speaker: "kubiak",
    background: "bg.club",
    text: "{kubiak|cap} offers a pastry and a choice: a seat on [[the zoning board|the park district|the transit board]], or his gratitude later. The seat [[costs Club favor|costs you Club favor|costs Club goodwill]]. Waiting [[costs money|costs cash|costs you money]].",
    left: {
      label: "Take his gratitude later.",
      meters: { party: "+s", chest: "-s" },
      result: "He nods as if you passed a test. You will never know which test, or whether you passed it."
    },
    right: {
      label: "Take the seat now.",
      meters: { party: "-s", chest: "+m" },
      result: "The seat comes with a car and a lunch budget. The Chairman's gratitude goes to someone more patient."
    }
  },

  // ---- law ----
  {
    id: "short_the_subpoena_rumor",
    title: "A Rumor",
    tags: ["law", "club"],
    twists: true,
    when: { rank: { min: "captain" } },
    weight: 8,
    speaker: "narrator",
    background: "bg.court",
    text: "Subpoenas may come for every ward's [[petty cash|phone records|mileage logs]]. A bookkeeper [[costs money|costs cash|costs you money]]. Shredding [[costs votes|costs you votes|costs some votes]] if it leaks.",
    left: {
      label: "Get your records in order.",
      meters: { scandal: "-m", chest: "-s" },
      result: "You hire a bookkeeper for a week. She finds three things that would have been bad. Now they are just strange."
    },
    right: {
      label: "Clean out the files.",
      meters: { scandal: "-s", party: "+s", approval: "-s" },
      result: "The files go to a landfill in another county. The subpoenas never come, this time. The landfill is very full."
    }
  },
  {
    id: "short_the_cop",
    title: "The Patrolman",
    tags: ["law", "precinct"],
    twists: true,
    weight: 8,
    speaker: "narrator",
    slots: { cop: { person: "cop" } },
    background: "bg.street",
    text: "{cop}, who works election day for you, wants a transfer. A call to the commander does it, and costs a favor. Channels take a year.",
    left: {
      label: "Send it through channels.",
      meters: { party: "-s", approval: "+s" },
      result: "The transfer takes a year. {cop} stops helping on election day, which takes about a week."
    },
    right: {
      label: "Call the commander.",
      meters: { party: "+s", scandal: "+s" },
      result: "{cop} gets the quiet district in a month. The commander writes your name on a list of people who call commanders."
    }
  },
  {
    id: "short_the_inspector",
    title: "The Inspector",
    tags: ["law", "money"],
    twists: true,
    when: { rank: { min: "alderman" } },
    weight: 8,
    speaker: "narrator",
    slots: { builder: { person: "builder" } },
    background: "bg.office",
    text: "An inspector shut your donor {builder}'s site for [[missing railings|bad wiring|a crane]]. Calling the boss risks scandal. Waiting costs donations.",
    left: {
      label: "Let the inspector work.",
      meters: { chest: "-m", scandal: "-s" },
      result: "The railings go up in a week. {builder} gives to someone else's campaign next time, a little louder."
    },
    right: {
      label: "Call the inspector's boss.",
      meters: { chest: "+s", scandal: "+m" },
      result: "The site reopens at noon. The inspector writes a memo about your call, and keeps a copy at home."
    }
  },

  // ---- home ----
  {
    id: "short_the_recital",
    title: "The Recital",
    tags: ["home", "rituals"],
    twists: true,
    weight: 8,
    speaker: "narrator",
    background: "bg.home",
    text: "Your [[niece's|godson's|neighbor's kid's]] recital is at seven, with a ward meeting on the [[new stoplight|zoning change|bus route]]. The recital [[costs votes|costs you votes|costs some votes]]. The meeting [[costs money|costs cash|costs you money]].",
    left: {
      label: "Go to the recital.",
      meters: { approval: "-m", party: "-s" },
      result: "The recital is long and lovely. The ward meeting votes against the thing you wanted, in eleven minutes."
    },
    right: {
      label: "Go to the meeting.",
      meters: { approval: "+m", chest: "-s" },
      result: "You win the meeting. The recital gets a bouquet with a card from your office, signed by an intern."
    }
  },
  {
    id: "short_the_house",
    title: "The House",
    tags: ["home", "money"],
    twists: true,
    when: { rank: { min: "alderman" } },
    weight: 8,
    speaker: "narrator",
    background: "bg.home",
    text: "A bigger house two blocks away, from a seller who does city business, at a friendly price. That risks scandal. Staying costs a basement that floods.",
    left: {
      label: "Stay where you are.",
      meters: { approval: "+s", chest: "-s" },
      result: "You stay. The basement still floods. Voters like that your basement floods, too."
    },
    right: {
      label: "Take the friendly price.",
      meters: { chest: "+m", scandal: "+m" },
      result: "You move in by summer. {delia} pulls the deed by fall and writes the word friendly in the headline, in quotation marks."
    }
  },

  // ---- rituals ----
  {
    id: "short_the_wake",
    title: "A Wake",
    tags: ["rituals", "precinct"],
    twists: true,
    weight: 8,
    speaker: "narrator",
    slots: { voter: { person: "voter" } },
    background: "bg.church",
    text: "{voter}, a precinct worker forty years, has died. Three wakes tonight. Staying at one costs Club favor. Rushing all three [[costs money|costs cash]].",
    left: {
      label: "Stay at one wake all evening.",
      meters: { approval: "+s", party: "-s" },
      result: "You stay with {voter}'s family until the last guest leaves. The other two families notice who did not come."
    },
    right: {
      label: "Make all three, fast.",
      meters: { party: "+s", chest: "-s" },
      result: "Three wakes in two hours. You sign three books and shake every hand. At the third you call someone by the wrong name."
    }
  },
  {
    id: "short_the_parade",
    title: "The Parade",
    tags: ["rituals", "rivals"],
    twists: true,
    weight: 8,
    speaker: "narrator",
    background: "bg.street",
    text: "The [[harbor festival|Labor Day|Saint Casimir's day]] parade has a car by the cameras, and the Club gave it to a rival. Renting your own costs money and Club favor.",
    left: {
      label: "Walk at the back.",
      meters: { approval: "+s", party: "-s" },
      result: "You walk at the back with the high school band, which turns out to be the part of the parade people like."
    },
    right: {
      label: "Rent your own car.",
      meters: { party: "-m", chest: "-s" },
      result: "You rent a convertible and join the parade three cars from the front. Nobody can say who let you in, and the Club asks."
    }
  },
  {
    id: "short_the_turkey",
    title: "The Turkeys",
    tags: ["rituals", "money"],
    twists: true,
    weight: 8,
    speaker: "narrator",
    background: "bg.precinct",
    text: "[[Four hundred|Three hundred|Five hundred]] Club turkeys bear your name. {teddy} wants them only for voters. Everyone [[costs Club favor|costs you Club favor|costs Club goodwill]]. Voters only [[risks scandal|invites scandal|risks a scandal]].",
    left: {
      label: "Hand them out to everyone.",
      meters: { approval: "+s", party: "-s" },
      result: "You hand out every one in the cold. People thank you. Some of them thank the Club. You let them."
    },
    right: {
      label: "Give them only to voters.",
      meters: { party: "+m", scandal: "+s" },
      result: "Your workers check names against the voter list. Everyone on the list gets a turkey. Everyone else gets the message."
    }
  },

  // ---- orders ----
  {
    id: "short_the_plows",
    title: "The Plows",
    tags: ["orders", "precinct"],
    twists: true,
    when: { rank: { min: "alderman" } },
    weight: 8,
    speaker: "narrator",
    background: "bg.street",
    text: "Snow. Which street gets plowed first: the Chairman's or the hospital's? The hospital [[costs Club favor|costs you Club favor|costs Club goodwill]]. The Chairman's [[costs votes|costs you votes|costs some votes]].",
    left: {
      label: "The hospital first.",
      meters: { approval: "+m", party: "-s" },
      result: "The ambulances get through. The Chairman's car does not, until noon. He walks to the bakery, and mentions it."
    },
    right: {
      label: "The Chairman's first.",
      meters: { party: "+m", approval: "-m" },
      result: "The Chairman's street is clear by six. The hospital's is clear by nine. Somebody at the hospital keeps a log."
    }
  },
  {
    id: "short_the_strike",
    title: "The Strike",
    tags: ["orders", "club"],
    twists: true,
    when: { rank: { min: "council_president" } },
    weight: 8,
    speaker: "narrator",
    background: "bg.chamber",
    text: "The [[garbage haulers|bus drivers|crossing guards]] are on strike, and the Club wants it settled. Holding the line [[costs Club favor|costs you Club favor|costs Club goodwill]]. A raise [[costs money|costs cash|costs you money]].",
    left: {
      label: "Hold the line.",
      meters: { party: "-m", chest: "+s" },
      result: "The strike lasts three weeks. The budget holds. The voters have opinions about the three weeks."
    },
    right: {
      label: "Give them the raise.",
      meters: { party: "+m", chest: "-m" },
      result: "The strike ends in a day. The union endorses you. The budget sends you a hole the size of a raise."
    }
  },
  {
    id: "short_the_budget_line",
    title: "One Line",
    tags: ["orders", "money"],
    twists: true,
    when: { rank: { min: "council_president" } },
    weight: 8,
    speaker: "narrator",
    background: "bg.office",
    text: "One budget line nobody understands: [[a consulting fee|a civic events fund|a river study]], very large. Asking [[costs Club favor|costs you Club favor|costs Club goodwill]]. Passing it [[risks scandal|invites scandal|risks a scandal]].",
    left: {
      label: "Ask what it is.",
      meters: { party: "-m", scandal: "-s" },
      result: "Nobody can tell you, and then everybody can, very quickly. The line shrinks by half before the vote."
    },
    right: {
      label: "Pass it as written.",
      meters: { party: "+m", scandal: "+s" },
      result: "It passes. The money goes somewhere. You do not ask where, and nobody tells you, which is the arrangement."
    }
  },

  // ---- rivals ----
  {
    id: "short_the_rival_rally",
    title: "Their Rally",
    tags: ["rivals", "press"],
    twists: true,
    weight: 8,
    speaker: "narrator",
    slots: { pol: { person: "pol" } },
    background: "bg.street",
    text: "{pol} rallies on your corner at your hour. Moving [[costs votes|costs you votes|costs some votes]]. Holding yours [[costs Club favor|costs you Club favor|costs Club goodwill]].",
    left: {
      label: "Move yours down the block.",
      meters: { approval: "-s", party: "+s" },
      result: "Yours is smaller. The papers say so. The Club says it was the classy thing, which is not a compliment."
    },
    right: {
      label: "Hold yours anyway.",
      meters: { approval: "+s", party: "-s" },
      result: "Two rallies on one corner, shouting. Somebody throws a pretzel. It is on every channel, mostly the pretzel."
    }
  },
  {
    id: "short_the_endorsement",
    title: "An Endorsement",
    tags: ["rivals", "club"],
    twists: true,
    when: { rank: { min: "alderman" } },
    weight: 8,
    speaker: "narrator",
    slots: { pol: { person: "pol" } },
    background: "bg.office",
    text: "{pol}, next ward over, wants your endorsement: not the Club's pick, but better. Endorsing costs Club favor. Staying out [[costs votes|costs you votes]].",
    left: {
      label: "Stay out of it.",
      meters: { party: "+s", approval: "-s" },
      result: "You stay out. {pol} loses by forty votes and sends you the precinct totals, with your ward's circled."
    },
    right: {
      label: "Endorse {pol.him}.",
      meters: { approval: "+m", party: "-m" },
      result: "{pol} wins. The Club loses a seat it cared about, and finds out where the forty votes came from."
    }
  }
]);
