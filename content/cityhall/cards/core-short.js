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
    text: "Your yard signs on {street} vanish [[overnight|by Tuesday|every weekend]], and [[Gloria's|the other side's]] go up in their place. A ward that sees no signs thinks you quit.",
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
    text: "Election morning. Forty seniors on your list need rides to the polls, and you have [[two cars|one van|three cars and a pickup]]. Every one left home is a vote lost.",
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
    text: "{voter}'s hydrant has leaked since spring. A work order takes a month. A call downtown fixes it Tuesday, and the Club keeps track of every call.",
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
    text: "{pol} has filed petitions to run against your slate. About a third of the signatures look like they were signed by the same [[left hand|ballpoint pen|tired person]].",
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
    text: "{pol}'s nephew needs work as {job}. {pol} carries four precincts and remembers a no.",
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
    text: "{voter} has a [[parking ticket|speeding ticket|ticket for a broken taillight]] and a court date, and has voted for the slate for thirty years.",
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
    text: "{builder} needs a permit for a [[garage|porch|second floor]] that is, strictly speaking, already built. He would be very grateful.",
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
    text: "{voterman}'s tavern on Brewer's Row wants to stay open until three. The neighbors want to sleep. Both of them vote.",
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
    text: "An envelope with {sum} in it arrives at your [[office|house|campaign office]] with [[no note|no stamp|no name on it]]. Everyone [[in the office|on the block|in the ward]] knows who sent it except you.",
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
    text: "The ward's annual raffle is for a [[new car|color television|week in Florida]]. {teddy} suggests the winner be someone who has been very helpful to the Club.",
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
    text: "Your fundraiser at the Club is Friday, two hundred a plate. You have sold [[thirty|forty-one|twenty-two]]. The hall holds three hundred, and Teddy will count chairs.",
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
    text: "Your own bank account is short this month: the [[roof|car|tuition]], again. The campaign account is right there, and has your name on it.",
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
    text: "{delia} wants a quote about the [[budget|bridge closing|snowplow contract]] by five o'clock. You know exactly what you think, and it would end a friendship.",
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
    text: "{press} has you on the morning call-in show. The first caller asks about [[the towing lots|the garbage strike|your brother-in-law]], live. The whole ward is listening.",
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
    text: "There is a groundbreaking for a [[library|firehouse|senior center]] in your ward. You voted against the money for it. The photographers are waiting.",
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
    text: "At the spring dinner you are seated by [[a ward boss nobody likes|an alderman under indictment]]. The photographers are working the room, and so is the Club.",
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
    text: "The Club wants every vote for the [[sewer bond|budget|new tax on parking]]. Your ward hates it. The roll call starts in ten minutes.",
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
    text: "{kubiak|cap} asks you upstairs and offers you a pastry and a choice: a seat on [[the zoning board|the park district|the transit board]], or his gratitude later.",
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
    text: "The rumor at the courthouse is that subpoenas are coming for every ward office's [[petty cash|phone records|mileage logs]].",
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
    text: "An inspector has shut down {builder}'s job site for [[missing railings|bad wiring|a crane nobody permitted]]. {builder} gave to your campaign.",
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
    text: "Your [[niece's|godson's|neighbor's kid's]] recital is at seven, the same hour as a ward meeting about the [[new stoplight|zoning change|bus route]].",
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
    text: "A bigger house is for sale two blocks away, still in the ward. The seller, who does business with the city, would take a very friendly price.",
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
    text: "{voter}, a precinct worker for forty years, has died. Three wakes tonight, and you can make [[one properly|two if you hurry]]. Families remember who stayed.",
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
    text: "The [[harbor festival|Labor Day|Saint Casimir's day]] parade has one more car near the front, by the cameras. The Club gave it to a rival. Cars cost money.",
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
    text: "The Club's turkeys arrive: [[four hundred|three hundred|five hundred]], with your name on each. {teddy} wants them only at doors that voted. The rest of the ward will hear.",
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
    text: "Snow, and the dispatcher asks which streets in your ward get plowed first. One of them is the Chairman's. One of them has the hospital.",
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
    text: "The [[garbage haulers|bus drivers|crossing guards]] have struck. The Club wants a settlement before the election. The budget wants nothing of the kind.",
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
    text: "There is one line in the budget nobody understands: [[a consulting fee|a fund for civic events|a study of the river]]. It is very large.",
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
    text: "{pol} is holding a rally on your corner, at your hour. Move, and the ward says you blinked. Stay, and the Club says you made a scene.",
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
    text: "{pol}, running in the next ward, wants your endorsement. {pol.he|cap} is not the Club's choice, and {pol.he} is better than the Club's choice.",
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
