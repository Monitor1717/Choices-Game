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
    text: "Vescari Linen & Uniform Supply, the back office. {deacon|cap} has the paper bag flat on his desk. “This is a fair number,” he says softly. “Nobody says it isn't fair.” He offers you [[half|half of it]], [[today|today, in cash|right now]], and his hand.",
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
    text: "{crumbs} calls. They have your money. All of it, the full number, in cash. He wants you at the linen plant tonight, after the shift lets out. “Come alone,” he says. “It's a lot to carry.” His voice is very even.",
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
    text: "Parole. {marsh} doesn't look up from your file. She wants a urine sample [[now|now|today]] and a pay stub by [[the first|the fifteenth|the end of the month]], from a real job, with a real boss she can call. “The bakery doesn't count,” she says, [[still reading|turning a page|without looking up]].",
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
    text: "{owner} at {shop} carries you on the books as a clerk. Now {marsh} has called twice and comes Thursday. {owner.first} wants {sum} more a month for the lying, and you in an apron.",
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
    text: "{marsh} has set your curfew at [[nine|nine-thirty|eight]]. The crew's business starts at [[ten|eleven|midnight]]. Tonight {crumbs} is counting the week at [[the club|the bakery|the social club]] and wants every made man at [[the table|the table|the count]].",
    left: {
      label: "Break curfew. Go anyway.",
      meters: { loyalty: "+s", heat: "+m" },
      result: "The phone rings in your empty apartment at 9:04, and again at 9:30. {marsh} writes both times down in ink."
    },
    right: {
      label: "Be home by curfew.",
      meters: { heat: "-m", loyalty: "-m" },
      result: "She calls at four minutes past and you pick up on the second ring. At the club, your chair sits empty, and people look at it."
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
    text: "They're waking {dead} tonight. Everyone you know will be there, and by the terms of your release you may not stand in a room with any of them. {marsh} reads the obituaries. She has told you so.",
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
    text: "{renzo} ran your corner for ten years and ran it [[well|very well|better than well]]. Better than you did, people say, which you could have gone your whole life without hearing. He meets you there [[with his hands in his pockets|in a new coat|with two coffees]]. “So how do we do this?”",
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
    text: "{bernie} has ten years of [[visiting-day bus transfers|visiting-day bus tickets|bus transfers from visiting days]] in a kitchen drawer, every one, in order. [[Tonight|After dinner|On Sunday]] {bernie} sets the drawer on the table between you. “I'm not asking for anything. I just want you to [[look at it|see it|look at it, once]].”",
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
    text: "Your old social club on Ferry Street is {changed} now. The kid behind the counter has never heard of you, of {crumbs}, or of the club. You could teach him the name. Somebody would hear that you did.",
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
    text: "{pal}, who had the bunk under yours for six years, is at your door with a duffel and a plan. The plan involves a jewelry wholesaler and a van. He needs {sum}, a driver, and somewhere to sleep, in that order.",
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
    text: "{mazzeo} was [[parking cars|sweeping the bakery|running numbers for kids]] when you went in. Now he's made, he has your old seat at the [[card table|bar|back table]], and he doesn't get up when you walk over. “{player.nick},” he says. “They let you keep the name, huh.”",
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
    text: "{marsh} wants a urine sample [[Monday|Monday morning|first thing Monday]]. The crew is throwing you a welcome-home party Saturday, with [[everything a party used to have|everything you missed|a bathtub of everything]]. You haven't had a Saturday in ten years.",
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
    text: "{kid}, who was in grade school when you went in, explains to you how things work now: beepers, nobody talks in cars, the envelope goes through a car wash. He explains it slowly, like you are his grandfather.",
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
    text: "{roommate}, who shares your room at the halfway house, has been going through your locker. Your watch is gone, and so is the envelope {crumbs} gave you. He's sitting on his bed, reading a magazine.",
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
    text: "Before you went in, {debtor} owed you {sum}. He assumed that debt went away when you did. He has a new car, a new wife, and the same face, which has just turned white.",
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
    text: "{marsh} has found you a real job interview: a [[warehouse on Quarry Road|bottling plant on Dock Road|lumber yard by the rail yard]], loading trucks, [[six|five-thirty|seven]] in the morning. It's the first thing anyone has offered you since you got home that you wouldn't have to lie about.",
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
    text: "{witness}, who testified against you ten years ago, is out now too, and lives two blocks over. He walks his dog past the club every night at seven. The crew has noticed you noticing.",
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
    text: "{kid}, a neighbor's boy, wrote to you every month you were inside, about baseball. He's seventeen now. He'd like to meet you, and he'd like a job, and he has clearly been practicing what to say.",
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
