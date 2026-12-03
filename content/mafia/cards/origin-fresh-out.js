// Fresh Out's own cards. Parole, a city that changed without him, what he is owed,
// and who has his spot. Three of them form the arc that can end in What You're Owed.
Game.pack("mafia").cards([

  // ---- Arc: What You're Owed ----
  {
    id: "fresh_out_the_number",
    title: "The Number",
    arc: "fresh_out_owed",
    tags: ["money", "crew"],
    when: { origin: "fresh_out", turn: { min: 4 } },
    weight: 50,
    maxPerRun: 1,
    speaker: "crumbs",
    background: "bg.bakery",
    text: [
      { when: { flags: { has: ["arc_owed_asked"] } },
        say: "{crumbs} brings it up [[before you can|first|over coffee, before you can]]. “You asked where the rest is. The books were bad for [[a few years|a while|three years running]]. We sent {bernie} what we could.” The figure he names wouldn't cover [[the collect calls|the collect calls|the bus fare to visiting day|the phone bill]]." },
      "{crumbs} sits you down in [[the flour room|the back booth|his office over the bakery]]. “I know what you're thinking[[, so let's not make you say it|. Don't say it|, so let me say it first]]. The family looked after you. We sent {bernie} [[something every month|an envelope every month|what we could, every month]].” The figure he names would not cover the collect calls."
    ],
    left: {
      label: "Accept what they sent.",
      meters: { loyalty: "+m", respect: "-m" },
      clear: ["arc_owed_asked"],
      result: "“That's a stand-up guy,” he says, relieved. It's the name of a thing they do to people, and you know it."
    },
    right: {
      label: "Call out the shortfall.",
      meters: { respect: "+l", loyalty: "-m" },
      set: ["arc_owed_pressed"],
      clear: ["arc_owed_asked"],
      cast: { crumbs: { bond: -1 } },
      result: "He writes it on a paper bag, looks at it, and folds the bag into his pocket. “I'll take it upstairs,” he says."
    }
  },
  {
    id: "fresh_out_upstairs",
    title: "A Fair Number",
    arc: "fresh_out_owed",
    tags: ["money", "orders"],
    when: { origin: "fresh_out", flags: { has: ["arc_owed_pressed"] }, since: { arc_owed_pressed: { min: 3 } } },
    weight: 70,
    maxPerRun: 1,
    speaker: "deacon",
    background: "bg.linen",
    text: "In the linen plant's back office, {deacon} lays the paper bag on his desk. “This is a fair number.” He offers you [[half|half of it]], [[today|right now]], and his hand. Taking half [[costs face|costs you face|costs some face]]. Demanding all costs real loyalty.",
    left: {
      label: "Take half. Kiss the hand.",
      meters: { cash: "+xl", loyalty: "+s", respect: "-m" },
      schedule: [{ card: "csq_the_other_half", in: [4, 10], chance: 0.8, note: "That was half. The old man still owes you the other half." }],
      clear: ["arc_owed_pressed"],
      result: "He counts it out himself, which is an honor. Half of ten years fits in a shirt box. You carry it home on the bus."
    },
    right: {
      label: "Demand all of it.",
      meters: { respect: "+m", loyalty: "-l" },
      set: ["arc_owed_final"],
      clear: ["arc_owed_pressed"],
      cast: { deacon: { bond: -1 } },
      result: "He nods as though you have said something wise. “Give me a little time,” he says. “To get it together.”"
    }
  },
  {
    id: "fresh_out_come_alone",
    title: "It's a Lot to Carry",
    arc: "fresh_out_owed",
    tags: ["money", "orders"],
    when: { origin: "fresh_out", flags: { has: ["arc_owed_final"] }, since: { arc_owed_final: { min: 2 } } },
    weight: 80,
    maxPerRun: 1,
    speaker: "crumbs",
    background: "bg.night",
    text: "{crumbs} calls: they have your money, all of it, in cash. Come to the linen plant tonight, alone. “It's a lot to carry.” His voice is very even. Going may be the last trip you take. Walking away costs the money and face.",
    left: {
      label: "Walk away from the money.",
      meters: { loyalty: "+m", respect: "-l" },
      clear: ["arc_owed_final"],
      result: "A long quiet on the line. “That's generous,” {crumbs} says, and his voice shakes a little. You never hear about the number again."
    },
    right: {
      label: "Go and get your money.",
      meters: { cash: "+xl", loyalty: "-s" },
      end: "what_youre_owed",
      result: "You put on the good coat. The plant is dark except for the loading bay, and the bay door is already up."
    }
  },

  // ---- Parole ----
  {
    id: "fresh_out_pay_stub",
    title: "A Real Job",
    tags: ["law"],
    when: { origin: "fresh_out", flags: { lacks: ["did_buy_noshow"] } },
    weight: 18,
    speaker: "marsh",
    background: "bg.office",
    text: "{marsh} wants a urine sample [[now|today]] and a pay stub by [[the first|the fifteenth]] from a real job. “The bakery doesn't count.” A real job costs money and face. A no-show job [[costs money|costs cash|costs you money]], and it's a lie.",
    left: {
      label: "Get a real job.",
      meters: { heat: "-l", cash: "-s", respect: "-m" },
      result: "You stack pallets at a cold storage for six dollars an hour. A made man in a hairnet. {marsh} calls the foreman twice."
    },
    right: {
      label: "Buy a no-show job.",
      meters: { heat: "-m", cash: "-m" },
      set: ["did_buy_noshow"],
      result: "A shop owner puts you on the books as a stock clerk, for a fee. The pay stub is real. Nothing else about it is."
    }
  },
  {
    id: "fresh_out_the_apron",
    title: "The Apron",
    tags: ["law", "money"],
    when: { origin: "fresh_out", flags: { has: ["did_buy_noshow"] }, since: { did_buy_noshow: { min: 3 } } },
    weight: 26,
    speaker: "owner",
    slots: {
      owner: { person: "civilian" },
      shop:  { pool: "business", tags: ["protected"] },
      sum:   { pool: "sum", tags: ["small"] }
    },
    text: "{owner} at {shop} carries you as a clerk. {marsh} comes Thursday. The lie now costs {sum} more a month, and an apron. Paying costs money and face. Threatening [[draws heat|brings heat|draws attention]].",
    left: {
      label: "Threaten the owner.",
      meters: { respect: "+s", heat: "+m" },
      clear: ["did_buy_noshow"],
      result: "{owner.first} keeps you on the books for free after that, and flinches when the phone rings. {marsh} notices people who flinch."
    },
    right: {
      label: "Pay. Wear the apron.",
      meters: { cash: "-m", respect: "-s", heat: "-s" },
      result: "{marsh} watches you price cans for ten minutes. “You're slow,” she says, and makes a note. It's a good note."
    }
  },
  {
    id: "fresh_out_curfew",
    title: "Nine O'Clock",
    tags: ["law", "crew"],
    when: { origin: "fresh_out" },
    weight: 18,
    speaker: "marsh",
    background: "bg.office",
    text: "{marsh} set your curfew at [[nine|nine-thirty|eight]]. Tonight {crumbs} counts the week at [[the club|the bakery]] and wants every made man there. Breaking curfew [[draws heat|brings heat|draws attention]]. Staying home costs loyalty.",
    left: {
      label: "Break curfew. Go anyway.",
      meters: { loyalty: "+s", heat: "+m" },
      result: "The phone rings in your empty apartment at 9:04, and again at 9:30. {marsh} writes both times down in ink."
    },
    right: {
      label: "Be home by curfew.",
      meters: { heat: "-m", loyalty: "-m" },
      result: "She calls at four minutes past and you pick up on the second ring. At the count, your chair sits empty, and people look at it."
    }
  },
  {
    id: "fresh_out_the_wake",
    title: "Known Felons",
    tags: ["rituals", "law"],
    when: { origin: "fresh_out" },
    weight: 18,
    speaker: "narrator",
    slots: { dead: { person: "wiseguy" } },
    background: "bg.church",
    text: "They're waking {dead} tonight. Everyone you know will be there, and your release says you can't stand in a room with them. {marsh} reads the obituaries. Going [[draws heat|brings heat|draws attention]]. Flowers instead [[costs face|costs you face|costs some face]].",
    left: {
      label: "Send flowers. Stay home.",
      meters: { heat: "-s", respect: "-m" },
      result: "Your wreath is the biggest in the room. People read the card, look for you, and draw their own conclusions."
    },
    right: {
      label: "Go anyway. Carry the coffin.",
      meters: { respect: "+s", loyalty: "+s", heat: "+m" },
      result: "You take the front left corner. Across the street a camera takes all six of you, and yours is the face with paperwork."
    }
  },

  // ---- The city, and the people in it ----
  {
    id: "fresh_out_the_corner",
    title: "So How Do We Do This",
    tags: ["rivals", "money"],
    when: { origin: "fresh_out" },
    weight: 18,
    maxPerRun: 1,
    speaker: "renzo",
    background: "bg.street",
    text: "{renzo} ran your corner for ten years, [[well|very well|better than well]]. Better than you, people say. He meets you there [[with his hands in his pockets|in a new coat|with two coffees]]: “So how do we do this?” Splitting [[costs face|costs you face|costs some face]]. Taking it back [[costs loyalty|costs you loyalty|costs some loyalty]].",
    left: {
      label: "Split it. He stays.",
      meters: { cash: "+m", respect: "-m" },
      cast: { renzo: { bond: 1 } },
      result: "You shake on half. He keeps the stool by the payphone. You get the folding chair, and a view of the stool."
    },
    right: {
      label: "It was yours. Take it back.",
      meters: { cash: "+l", respect: "+s", loyalty: "-m" },
      cast: { renzo: { bond: -1 } },
      result: "He hands over the route book without a word. Every page is in his handwriting, and it's neater than yours."
    }
  },
  {
    id: "fresh_out_the_drawer",
    title: "The Drawer",
    tags: ["home"],
    when: { origin: "fresh_out", cast: { bernie: { status: "active" } } },
    weight: 18,
    speaker: "bernie",
    background: "bg.home",
    text: "{bernie} kept ten years of [[visiting-day bus transfers|visiting-day bus tickets]] in a drawer. [[Tonight|On Sunday]] {bernie.he} sets it on the table. “I just want you to [[look at it|see it]].” Staying costs a night's work. Leaving costs {bernie}.",
    left: {
      label: "Stay home. Look at it.",
      meters: { loyalty: "-s", cash: "-s" },
      cast: { bernie: { bond: 1 } },
      result: "Five hundred and some transfers. You go through them one at a time. Neither of you says anything, and it helps."
    },
    right: {
      label: "Leave. You have work.",
      meters: { loyalty: "+s", cash: "+s" },
      cast: { bernie: { bond: -1 } },
      result: "{bernie} puts the drawer back and closes it with one finger. You make the count. You count it wrong twice."
    }
  },
  {
    id: "fresh_out_the_club",
    title: "The Two-Year Plan",
    tags: ["rituals"],
    when: { origin: "fresh_out" },
    weight: 18,
    speaker: "clerk",
    slots: {
      clerk: { person: "kid" },
      changed: { pool: "changed" }
    },
    background: "bg.street",
    text: "Your old social club on Ferry Street is {changed} now, and the kid behind the counter has never heard of you or {crumbs}. Teaching him the name [[draws heat|brings heat|draws the heat]]. Buying something and leaving [[costs face|costs you face|costs some face]].",
    left: {
      label: "Tell him who you are.",
      meters: { respect: "+s", heat: "+s" },
      result: "You explain it slowly, with your hand on the counter. {clerk.first} understands by the end. He also calls somebody after you go."
    },
    right: {
      label: "Buy something. Leave.",
      meters: { cash: "-s", heat: "-m", respect: "-s" },
      result: "You walk out with a bag and a receipt, like anybody. Nobody on Ferry Street turns to look. Ten years ago they crossed over."
    }
  },
  {
    id: "fresh_out_cellmate",
    title: "The Bottom Bunk",
    tags: ["scores", "favors"],
    when: { origin: "fresh_out" },
    weight: 18,
    speaker: "pal",
    slots: {
      pal: { person: "townsman" },
      sum: { pool: "sum", tags: ["mid"] }
    },
    background: "bg.home",
    text: "{pal}, your bunkmate for six years, is at your door with a duffel and a plan: a jewelry wholesaler, a van. He needs {sum}, a driver, and a bed. Backing it pays and [[draws heat|brings heat|draws attention]]. Bus fare [[costs face|costs you face|costs some face]].",
    left: {
      label: "Give him bus fare.",
      meters: { cash: "-s", respect: "-m" },
      result: "He takes the fare and looks at your apartment on the way out. “They got you tame,” he says. He says it to other people too."
    },
    right: {
      label: "Back his jewelry job.",
      meters: { cash: "+l", heat: "+m", loyalty: "-s" },
      result: "It goes almost the way he drew it. You clear a good week's money, and {crumbs} hears about it from somebody else."
    }
  },
  {
    id: "fresh_out_your_seat",
    title: "Your Old Seat",
    tags: ["disputes", "crew"],
    when: { origin: "fresh_out" },
    weight: 18,
    speaker: "mazzeo",
    background: "bg.bar",
    text: "{mazzeo} was [[parking cars|sweeping the bakery]] when you went in. Now he's made, has your seat at the [[card table|bar|back table]], and doesn't get up. “{player.nick}.” Standing over him costs loyalty. Another chair costs real face.",
    left: {
      label: "Take another chair.",
      meters: { loyalty: "+s", respect: "-l" },
      result: "You sit by the door, where the kids sit. He deals you in last and calls you “old-timer” every hand."
    },
    right: {
      label: "Stand there until he moves.",
      meters: { respect: "+l", loyalty: "-s" },
      cast: { mazzeo: { bond: -1 } },
      result: "It takes four minutes. Nobody deals. Then he picks up his drink and moves, and the chair is still warm. You hate that."
    }
  },

// ---- More of the deck (Milestone 5: 20 cards per origin) ----
  {
    id: "fresh_out_the_test",
    title: "The Cup",
    tags: ["law", "crew"],
    when: { origin: "fresh_out", cast: { marsh: { status: "active" } } },
    weight: 12,
    cooldown: 16,
    speaker: "marsh",
    background: "bg.precinct",
    text: "{marsh} wants a urine sample [[Monday|first thing Monday]]. Saturday the crew throws your welcome-home party, with [[everything you missed|a bathtub of everything]]. Skipping it costs loyalty. Going and staying clean [[costs face|costs you face|costs some face]].",
    left: {
      label: "Skip the party.",
      meters: { loyalty: "-m", heat: "-s" },
      result: "You stay home and watch television. The crew has the party without you, and talks about you the whole time, mostly kindly."
    },
    right: {
      label: "Go, and stay clean.",
      meters: { respect: "-m", loyalty: "+s" },
      result: "You go and drink club soda all night. The crew thinks prison made you strange. {marsh} gets a clean cup and looks almost disappointed."
    }
  },
  {
    id: "fresh_out_the_new_rules",
    title: "How It Works Now",
    tags: ["crew", "orders"],
    when: { origin: "fresh_out" },
    weight: 12,
    maxPerRun: 1,
    speaker: "kid",
    slots: { kid: { person: "wiseguy" } },
    background: "bg.bar",
    text: "{kid}, in grade school when you went in, explains how things work now: beepers, no talking in cars, envelopes through a car wash. Slowly. Listening [[costs face|costs you face|costs some face]]. Putting him in his place costs loyalty.",
    left: {
      label: "Listen and learn.",
      meters: { respect: "-m", heat: "-s" },
      result: "You listen to all of it. Some of it is even useful. {kid.first} tells everybody that the old man is all right, for an old man."
    },
    right: {
      label: "Put him in his place.",
      meters: { respect: "+m", loyalty: "-s" },
      result: "You explain to him what ten years without saying a name feels like. He stops explaining things, and starts asking."
    }
  },
  {
    id: "fresh_out_the_halfway_house",
    title: "The Halfway House",
    tags: ["home", "law"],
    when: { origin: "fresh_out", turn: { max: 16 } },
    weight: 14,
    maxPerRun: 1,
    speaker: "roommate",
    slots: { roommate: { person: "townsman" } },
    background: "bg.home",
    text: "{roommate} at the halfway house went through your locker. Your watch and {crumbs}' envelope are gone, and he's reading a magazine. Getting it back [[draws heat|brings heat|draws attention]]. Letting it go costs money and face.",
    left: {
      label: "Get it back.",
      meters: { respect: "+s", heat: "+m" },
      add: { style_violent: 1 },
      result: "You get it back. It takes four seconds. The house manager writes it up, and {marsh} reads the report, twice, with a pen in her hand."
    },
    right: {
      label: "Let the theft go.",
      meters: { cash: "-s", respect: "-s" },
      result: "You let it go. You need to get out of this house more than you need the watch. {roommate.first} wears it to breakfast the next morning."
    }
  },
  {
    id: "fresh_out_old_debt",
    title: "Owed",
    tags: ["collections", "crew"],
    when: { origin: "fresh_out", turn: { min: 4 } },
    weight: 12,
    maxPerRun: 1,
    speaker: "debtor",
    slots: { debtor: { person: "townsman" }, sum: { pool: "sum", tags: ["mid"] } },
    background: "bg.street",
    text: "Before you went in, {debtor} owed you {sum}, and assumed it went away with you. New car, new wife, same face, now white. Collecting with interest [[draws heat|brings heat|draws attention]]. Calling it even costs money and face.",
    left: {
      label: "Collect, with interest.",
      meters: { cash: "+m", heat: "+s" },
      result: "You collect it, and the interest, at his kitchen table, while his new wife makes coffee. He pays in cash. He has been keeping cash, just in case."
    },
    right: {
      label: "Call it even.",
      meters: { cash: "-s", respect: "-s" },
      result: "You call it even. {debtor.first} is so grateful he cries. He tells people about it, which helps you less than you hoped."
    }
  },
  {
    id: "fresh_out_the_warehouse",
    title: "A Real Job",
    tags: ["law", "money"],
    when: { origin: "fresh_out", cast: { marsh: { status: "active" } } },
    weight: 12,
    maxPerRun: 1,
    speaker: "marsh",
    background: "bg.yard",
    text: "{marsh} found you a real job: [[a warehouse on Quarry Road|a bottling plant on Dock Road]], loading trucks at [[six|seven]] in the morning. Nobody else has offered you anything you wouldn't lie about. Taking it costs loyalty. Skipping it [[draws heat|brings heat|draws attention]].",
    left: {
      label: "Take the job.",
      meters: { heat: "-m", loyalty: "-s" },
      result: "You take it. Your back hurts and the pay is terrible. You're home by four, and {marsh} signs your form without looking up, which is almost a smile."
    },
    right: {
      label: "Skip the interview.",
      meters: { heat: "+s", cash: "+m" },
      result: "You skip it and spend the morning at the club. {marsh} writes the date in your file. She writes everything in your file."
    }
  },
  {
    id: "fresh_out_the_witness",
    title: "Two Blocks Over",
    tags: ["law", "rivals"],
    when: { origin: "fresh_out", turn: { min: 6 } },
    weight: 12,
    maxPerRun: 1,
    speaker: "narrator",
    slots: { witness: { person: "townsman" } },
    background: "bg.street",
    text: "{witness}, who testified against you, is out too, two blocks over, and walks his dog past the club at seven. The crew has noticed you noticing. Leaning on him [[draws heat|brings heat|draws attention]]. Leaving him alone [[costs face|costs you face|costs some face]].",
    left: {
      label: "Leave him alone.",
      meters: { respect: "-m", heat: "-s" },
      result: "You leave him alone. He walks the dog past the club every night anyway. One night he nods at you. You don't nod back."
    },
    right: {
      label: "Lean on him.",
      meters: { respect: "+m", heat: "+m" },
      result: "You have a word, on the corner, about nothing. The next week he moves to his sister's in Ohio. The dog goes too."
    }
  },
  {
    id: "fresh_out_the_letters",
    title: "The Letters",
    tags: ["home", "crew"],
    when: { origin: "fresh_out" },
    weight: 12,
    maxPerRun: 1,
    speaker: "kid",
    slots: { kid: { person: "kid" } },
    background: "bg.home",
    text: "{kid}, a neighbor's boy, wrote you about baseball every month you were inside. Now he's seventeen and wants a job. Bringing him in [[draws heat|brings heat|draws attention]]. A straight job costs money, and his disappointment.",
    left: {
      label: "Get him a job, a straight one.",
      meters: { cash: "-s", loyalty: "-s" },
      result: "You get him a job at a hardware store that pays the crew. He's disappointed. You tell him that's the best thing you've ever done for anybody."
    },
    right: {
      label: "Bring him into the crew.",
      meters: { loyalty: "+m", heat: "+s" },
      result: "You bring {kid.first} around the club. He's quick and polite and keeps his mouth shut. Everybody likes him. That's what worries you."
    }
  }
]);
