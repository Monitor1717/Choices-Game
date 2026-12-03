// The late years, and the cooling-off cards. The late-years cards come from 60, often,
// and every choice costs a large step, so a long career is a risky one and few reach
// Emeritus. The cooling-off cards come when Scandal runs hot, and both choices bring it
// down at a price.
Game.pack("cityhall").cards([

  // ---- The late years ----
  {
    id: "late_the_young_challenger",
    title: "The Young One",
    tags: ["rivals", "precinct"],
    when: { age: { min: 60 } },
    weight: { base: 28, mods: [{ when: { rank: "mayor" }, mul: 0.6 }, { when: { age: { min: 70 } }, mul: 1.5 }] },
    cooldown: 12,
    speaker: "narrator",
    slots: { pol: { person: "pol" } },
    background: "bg.street",
    text: "{pol}, [[thirty-one|twenty-nine|thirty-four]], with a [[cable show|bicycle|law degree]], runs on one idea: you've been there too long. Running on the future [[costs money|costs cash|costs you money]]. Your record [[costs votes|costs you votes|costs some votes]].",
    left: {
      label: "Run on the future.",
      meters: { chest: "-l", approval: "+m" },
      result: "You spend the war chest on a campaign about tomorrow. It looks expensive, which is the point, and a little desperate."
    },
    right: {
      label: "Run on your record.",
      meters: { approval: "-l", party: "+m" },
      result: "You list forty years of streetlights. {pol} lists your age. The voters can count both."
    }
  },
  {
    id: "late_the_memory",
    title: "A Name",
    tags: ["home", "precinct"],
    when: { age: { min: 62 } },
    weight: { base: 28, mods: [{ when: { rank: "mayor" }, mul: 0.6 }, { when: { age: { min: 70 } }, mul: 1.5 }] },
    cooldown: 12,
    speaker: "narrator",
    slots: { voter: { person: "voter" } },
    background: "bg.precinct",
    text: "At a ward meeting you call {voter} by [[the wrong name|a dead man's name|your mother's name]], twice, on film, played [[thousands of|ten thousand|many]] times. Joking [[costs votes|costs you votes|costs some votes]]. A doctor [[costs Club favor|costs you Club favor|costs Club goodwill]].",
    left: {
      label: "Laugh it off on the radio.",
      meters: { approval: "-l", scandal: "+m" },
      result: "You make a joke about it on the morning show. Half the city laughs with you. The other half keeps watching the clip."
    },
    right: {
      label: "See a doctor, publicly.",
      meters: { approval: "+s", party: "-l" },
      result: "The doctor says you are fine, for your age. The Club hears only the last three words."
    }
  },
  {
    id: "late_the_succession_talk",
    title: "Who Comes Next",
    tags: ["club", "orders"],
    when: { age: { min: 62 }, rank: { min: "alderman" } },
    weight: { base: 28, mods: [{ when: { rank: "mayor" }, mul: 0.6 }, { when: { age: { min: 70 } }, mul: 1.5 }] },
    cooldown: 12,
    speaker: "kubiak",
    background: "bg.club",
    text: "{kubiak|cap} asks, over coffee, who you see coming after you. He has a name in mind, not one you would have picked, and it is not a question. Accepting it costs the ward's votes. Naming your own costs Club favor.",
    left: {
      label: "Accept his name.",
      meters: { party: "+m", approval: "-l" },
      result: "His name it is. You start bringing the young man to meetings. The ward starts asking him its questions instead of you."
    },
    right: {
      label: "Name your own successor.",
      meters: { party: "-l", approval: "+s" },
      result: "You name a young captain from your own ward. The Chairman nods and writes nothing down, which you have learned to dread."
    }
  },
  {
    id: "late_the_old_debts",
    title: "Old Debts",
    tags: ["favors", "money"],
    when: { age: { min: 64 } },
    weight: { base: 28, mods: [{ when: { rank: "mayor" }, mul: 0.6 }, { when: { age: { min: 70 } }, mul: 1.5 }] },
    cooldown: 12,
    speaker: "narrator",
    slots: { voterman: { person: "voterman" } },
    background: "bg.diner",
    text: "{voterman}, who did you a very large favor [[thirty|forty|twenty-five]] years ago, is old now and wants repaying before he dies. He has the details written down. A favor in kind risks scandal now. Cash costs a lot of money.",
    left: {
      label: "Pay him in a favor.",
      meters: { scandal: "+m", chest: "+s", party: "-m" },
      result: "You make the call he wants made. It is the kind of call that was easy back then, and is not easy now."
    },
    right: {
      label: "Pay him in cash.",
      meters: { chest: "-l", scandal: "+s" },
      result: "You pay him out of the chest, in an envelope, like the old days. He counts it twice and calls it even."
    }
  },
  {
    id: "late_the_fall",
    title: "The Ice",
    tags: ["home"],
    when: { age: { min: 66 } },
    weight: { base: 28, mods: [{ when: { rank: "mayor" }, mul: 0.6 }, { when: { age: { min: 70 } }, mul: 1.5 }] },
    cooldown: 12,
    speaker: "narrator",
    slots: { street: { pool: "street" } },
    background: "bg.street",
    text: "You slip on ice outside [[City Hall|the Club|your own door]] and break [[a wrist|a hip|an ankle]]. Six weeks, says the doctor; the council meets Tuesday. Resting [[costs Club favor|costs you Club favor|costs Club goodwill]]. Going [[costs money|costs cash|costs you money]] and pain.",
    left: {
      label: "Take the six weeks.",
      meters: { party: "-l", chest: "+s" },
      result: "You take the six weeks. The council gets along without you. It gets along so well that people notice."
    },
    right: {
      label: "Go to the meeting.",
      meters: { approval: "+m", chest: "-l", party: "-s" },
      result: "You arrive in a wheelchair, in pain, and win the vote. The surgeon you need afterward is very expensive."
    }
  },
  {
    id: "late_the_funeral_list",
    title: "Another Funeral",
    tags: ["rituals", "club"],
    when: { age: { min: 62 } },
    weight: { base: 28, mods: [{ when: { rank: "mayor" }, mul: 0.6 }, { when: { age: { min: 70 } }, mul: 1.5 }] },
    cooldown: 12,
    speaker: "narrator",
    slots: { pol: { person: "pol" } },
    background: "bg.church",
    text: "{pol}, who rose with you, is dead, the [[third|fourth|fifth]] funeral this year. Young bosses count who's left. Working the lunch [[costs votes|costs you votes|costs some votes]]. The eulogy [[costs Club favor|costs you Club favor|costs Club goodwill]].",
    left: {
      label: "Work the lunch.",
      meters: { party: "+m", approval: "-l" },
      result: "You spend the lunch making deals over the potato salad. Someone says it is in poor taste. Someone else says it is the old way."
    },
    right: {
      label: "Give the eulogy.",
      meters: { approval: "+s", party: "-l" },
      result: "You speak for twenty minutes. The old people cry. The young people check the time. Both of them notice how old you look."
    }
  },
  {
    id: "late_the_last_campaign",
    title: "One More Time",
    tags: ["precinct", "money"],
    when: { age: { min: 66 } },
    weight: { base: 28, mods: [{ when: { rank: "mayor" }, mul: 0.6 }, { when: { age: { min: 70 } }, mul: 1.5 }] },
    cooldown: 12,
    speaker: "narrator",
    background: "bg.precinct",
    text: "It is time to file for one more term. Your feet hurt. Your donors are retiring. Your captains are [[their sons|their daughters|their grandchildren]] now. A small campaign looks tired. A big one costs everything left in the chest.",
    left: {
      label: "Run a small campaign.",
      meters: { approval: "-l", chest: "+s" },
      result: "You run on name and habit. It is enough, barely. The margin is the smallest of your life."
    },
    right: {
      label: "Run a big one.",
      meters: { chest: "-l", approval: "+m" },
      result: "You spend everything you have left on one more campaign. You win. The bank account looks like it ran too."
    }
  },
  {
    id: "late_the_biography",
    title: "The Biography",
    tags: ["press", "home"],
    when: { age: { min: 64 } },
    weight: { base: 28, mods: [{ when: { rank: "mayor" }, mul: 0.6 }, { when: { age: { min: 70 } }, mul: 1.5 }] },
    cooldown: 12,
    speaker: "delia",
    slots: { street: { pool: "street" } },
    background: "bg.newsroom",
    text: "{delia} is writing a long piece about your career, [[for the Sunday magazine|for a book|for the Ledger's anniversary]], from [[ninety|sixty|a hundred and four]] interviews. Talking to her risks scandal and Club favor. Declining lets everyone else tell it, and costs votes.",
    left: {
      label: "Give her everything.",
      meters: { scandal: "+m", approval: "+m", party: "-m" },
      result: "You talk for nine hours. The piece is fair, brilliant, and full of things you said after the sixth hour."
    },
    right: {
      label: "Decline.",
      meters: { approval: "-l", scandal: "+m" },
      result: "The piece runs without you, built from everyone else. Some of them have been waiting a long time."
    }
  },
  {
    id: "late_the_grandchild",
    title: "The Grandchild",
    tags: ["home"],
    when: { age: { min: 60 } },
    weight: { base: 28, mods: [{ when: { rank: "mayor" }, mul: 0.6 }, { when: { age: { min: 70 } }, mul: 1.5 }] },
    cooldown: 12,
    speaker: "narrator",
    background: "bg.home",
    text: "Your [[grandson|granddaughter|godchild]] asks what you actually do all day. You start to explain, and find you cannot make it sound like anything you would want a child to do.",
    left: {
      label: "Bring the child to work.",
      meters: { approval: "+m", scandal: "+m", chest: "-m" },
      result: "The child sits in on a zoning hearing and asks a question nobody can answer. It is quoted in the paper, unfortunately."
    },
    right: {
      label: "Spend more time at home.",
      meters: { party: "-l", approval: "-m" },
      result: "You start leaving at five. The Club notices five o'clock. The child learns to play cribbage, very well."
    }
  },
  {
    id: "late_the_pension",
    title: "Your Pension",
    tags: ["money", "law"],
    when: { age: { min: 64 } },
    weight: { base: 28, mods: [{ when: { rank: "mayor" }, mul: 0.6 }, { when: { age: { min: 70 } }, mul: 1.5 }] },
    cooldown: 12,
    speaker: "ada",
    background: "bg.office",
    text: "{ada} says that if you retire this year, your pension is figured on your best [[three|five|four]] years. Stay, and the new rules [[cut it|freeze it|make it complicated]]. An exception for yourself risks scandal and votes. Staying costs money.",
    left: {
      label: "Ask for an exception.",
      meters: { chest: "+m", scandal: "+m", approval: "-m" },
      result: "A council committee grants one alderman an exception to the new rules. {delia} needs one afternoon to find out which."
    },
    right: {
      label: "Stay anyway.",
      meters: { chest: "-l", party: "+s" },
      result: "You stay. The pension shrinks. You tell people you are not in it for the money, and for once it is true."
    }
  },

  // ---- Cooling off: when Scandal runs hot ----
  {
    id: "late_the_stairs",
    title: "The Stairs",
    tags: ["home", "club"],
    when: { age: { min: 62 } },
    weight: { base: 28, mods: [{ when: { rank: "mayor" }, mul: 0.6 }, { when: { age: { min: 70 } }, mul: 1.5 }] },
    cooldown: 12,
    speaker: "narrator",
    background: "bg.club",
    text: "The Club meets [[twenty-two|nineteen|twenty-six]] steps above the bakery, and the young ones start without you. Climbing [[costs votes|costs you votes|costs some votes]], at your pace. Meeting downstairs [[costs Club favor|costs you Club favor|costs Club goodwill]].",
    left: {
      label: "Keep climbing.",
      meters: { approval: "-l", party: "+s" },
      result: "You take every step, one hand on the rail. You arrive red in the face and cast the deciding vote, and spend the next day in bed."
    },
    right: {
      label: "Ask to meet downstairs.",
      meters: { party: "-l", approval: "+s" },
      result: "The Club moves the meeting to the bakery for you, once. Everyone eats a cruller and talks about how good you look."
    }
  },
  {
    id: "late_the_name_slip",
    title: "Wrong Name",
    tags: ["press", "precinct"],
    when: { age: { min: 64 } },
    weight: { base: 28, mods: [{ when: { rank: "mayor" }, mul: 0.6 }, { when: { age: { min: 70 } }, mul: 1.5 }] },
    cooldown: 12,
    speaker: "delia",
    background: "bg.street",
    text: "At a ribbon cutting you thank the [[wrong captain|late Mayor before Dorrance|wrong parish]], warmly, at length. {delia} wrote it down. Asking her to drop it [[risks scandal|invites scandal|risks a scandal]]. Radio jokes cost votes.",
    left: {
      label: "Ask her to let it go.",
      meters: { scandal: "+m", approval: "-m" },
      result: "{delia} lets it go, and writes about why she let it go instead. It runs on a Sunday, with a photograph of you squinting."
    },
    right: {
      label: "Laugh it off on the radio.",
      meters: { approval: "-l", chest: "-s" },
      result: "You buy an hour of radio and make jokes about your age. Some are funny. The ones that are not funny are the ones people repeat."
    }
  },
  {
    id: "late_the_portrait",
    title: "The Portrait",
    tags: ["rituals", "money"],
    when: { age: { min: 62 }, rank: { min: "alderman" } },
    weight: { base: 28, mods: [{ when: { rank: "mayor" }, mul: 0.6 }, { when: { age: { min: 70 } }, mul: 1.5 }] },
    cooldown: 12,
    speaker: "narrator",
    background: "bg.hall",
    text: "The council wants your portrait beside dead aldermen: [[six|eight|five]] sittings and a check, called an honor in a retirement voice. Sitting [[costs money|costs cash|costs you money]]. Refusing [[costs Club favor|costs you Club favor|costs Club goodwill]].",
    left: {
      label: "Sit for the painter.",
      meters: { chest: "-l", party: "+s" },
      result: "The portrait comes out well. You look like someone people used to vote for. They hang it the week after your next primary."
    },
    right: {
      label: "Say you are not done yet.",
      meters: { party: "-l", approval: "+s" },
      result: "You say it loudly, at the council meeting, into a live microphone. The room goes quiet in the way rooms go quiet around a widow."
    }
  },
  {
    id: "late_the_doctor",
    title: "Doctor's Orders",
    tags: ["home"],
    when: { age: { min: 64 } },
    weight: { base: 28, mods: [{ when: { rank: "mayor" }, mul: 0.6 }, { when: { age: { min: 70 } }, mul: 1.5 }] },
    cooldown: 12,
    speaker: "june",
    background: "bg.home",
    text: "Your heart is [[tired|enlarged|keeping its own hours]]. Give up salt, stairs, politics, says the doctor; {june} underlines politics. Half days cost Club favor. Full days cost votes.",
    left: {
      label: "Cut back to half days.",
      meters: { party: "-l", chest: "-s" },
      result: "Half days at City Hall turn out to be the half when nothing happens. The other half happens without you, in rooms you used to fill."
    },
    right: {
      label: "Keep the full schedule.",
      meters: { approval: "-l", scandal: "+s" },
      cast: { june: { bond: -1 } },
      result: "You keep every meeting and fall asleep in two of them. A staffer wakes you for the vote, and somebody in the gallery takes a picture."
    }
  },
  {
    id: "late_the_last_friend",
    title: "The Last of Them",
    tags: ["club", "rituals"],
    when: { age: { min: 66 } },
    weight: { base: 28, mods: [{ when: { rank: "mayor" }, mul: 0.6 }, { when: { age: { min: 70 } }, mul: 1.5 }] },
    cooldown: 12,
    speaker: "narrator",
    slots: { pol: { person: "pol" } },
    background: "bg.church",
    text: "{pol}, the last from your first precinct, is buried Thursday, and the family wants your words. True stories cost Club favor. Safe ones cost votes.",
    left: {
      label: "Tell the true stories.",
      meters: { approval: "+s", party: "-l" },
      result: "You tell the one about the ballot box and the snowstorm. Half the church laughs. The other half is from the Club, and does not."
    },
    right: {
      label: "Keep to the safe ones.",
      meters: { approval: "-l", party: "+s" },
      result: "You say {pol.he} loved the ward and the ward loved {pol.him}. It is true and it is nothing. You go home and cannot remember what you said."
    }
  },
  {
    id: "late_the_successor_kid",
    title: "Someone to Hand It To",
    tags: ["rivals", "favors"],
    when: { age: { min: 66 }, rank: { min: "alderman" } },
    weight: { base: 28, mods: [{ when: { rank: "mayor" }, mul: 0.6 }, { when: { age: { min: 70 } }, mul: 1.5 }] },
    cooldown: 12,
    speaker: "teddy",
    slots: { aide: { person: "staffer" } },
    background: "bg.office",
    text: "{teddy} asks your plans for the ward. {aide} has run your office [[nine|eleven|seven]] years and takes the Club's calls now. Naming {aide.him} [[costs votes|costs you votes|costs some votes]]. Naming nobody [[costs Club favor|costs you Club favor|costs Club goodwill]].",
    left: {
      label: "Name {aide} as heir.",
      meters: { party: "+s", approval: "-l" },
      result: "{aide} thanks you, takes the ward book home, and returns it with a new index. The voters start asking {aide.him} first."
    },
    right: {
      label: "Name nobody yet.",
      meters: { party: "-l", chest: "+s" },
      result: "{teddy} says the Club can wait. Then it stops waiting, and starts having lunch with {aide} on Wednesdays."
    }
  },
  {
    id: "cool_the_quiet_year",
    title: "A Quiet Year",
    tags: ["law", "home"],
    when: { meters: { scandal: { min: 50 } } },
    weight: 24, cooldown: 6,
    speaker: "narrator",
    background: "bg.home",
    text: "Your lawyer wants a quiet year: no [[envelopes|lunches|favors]], nothing on paper. Quiet for the Club [[costs Club favor|costs you Club favor|costs Club goodwill]]. Quiet for the ward [[costs votes|costs you votes|costs some votes]].",
    left: {
      label: "Go quiet for the Club.",
      meters: { scandal: "-m", party: "-m" },
      result: "You stop returning the Club's calls about favors. The Club notices the silence, and decides what it means."
    },
    right: {
      label: "Go quiet for the ward.",
      meters: { scandal: "-m", approval: "-m" },
      result: "The ward's requests sit in a drawer for a year. The potholes stay potholes. Nobody can say you took anything."
    }
  },
  {
    id: "cool_the_bookkeeper",
    title: "The Bookkeeper",
    tags: ["money", "law"],
    when: { meters: { scandal: { min: 50 } } },
    weight: 24, cooldown: 6,
    speaker: "narrator",
    slots: { staffer: { person: "staffer" } },
    background: "bg.office",
    text: "{staffer}, a bookkeeper who used to work for the [[tax office|state auditor|comptroller]], could find the problems in your campaign accounts before someone else does. {staffer.he|cap} charges by the problem. Doing it yourself saves money, and misses things.",
    left: {
      label: "Clean them up yourself.",
      meters: { scandal: "-s", approval: "-s", chest: "+s" },
      result: "You spend weekends with the shoebox of receipts. You fix some things, and make a few new ones."
    },
    right: {
      label: "Hire {staffer.him}.",
      meters: { scandal: "-m", chest: "-s", approval: "-s" },
      result: "{staffer} finds [[eleven|nine|fourteen]] problems and fixes most of them. The bill is itemized, by problem."
    }
  },
  {
    id: "cool_the_charity",
    title: "A Good Cause",
    tags: ["rituals", "money"],
    when: { meters: { scandal: { min: 50 } } },
    weight: 22, cooldown: 6,
    speaker: "narrator",
    background: "bg.church",
    text: "The [[children's hospital|food bank|parish school]] needs a chairman for its drive: photographs of you doing good, which the papers have stopped printing. Chairing means asking the Club's donors, which costs Club favor. A check costs money.",
    left: {
      label: "Chair the drive.",
      meters: { scandal: "-m", party: "-m" },
      result: "You raise more than anyone ever has, half of it from people who owe you. The photographs are lovely."
    },
    right: {
      label: "Just write a check.",
      meters: { scandal: "-s", chest: "-s" },
      result: "Your check is printed in the program, in the middle of the list, where nobody reads."
    }
  },
  {
    id: "cool_the_new_staff",
    title: "Clean House",
    tags: ["orders", "law"],
    when: { meters: { scandal: { min: 60 } }, rank: { min: "alderman" } },
    weight: 16, cooldown: 6,
    speaker: "narrator",
    background: "bg.office",
    text: "Two people on your staff are the reason for most of the stories about you. One is [[Teddy's nephew|a Club man|your oldest friend]]. Letting them go ends the stories, and costs Club favor. Moving them down the hall risks scandal when reporters find the door.",
    left: {
      label: "Move them to another office.",
      meters: { scandal: "-s", party: "+s", approval: "-s" },
      result: "They move down the hall to a different door. The reporters find the new door in about a week."
    },
    right: {
      label: "Let them both go.",
      meters: { scandal: "-l", party: "-m" },
      result: "You let them go on a Friday. The stories stop by Monday. The Club asks where its people are supposed to work now."
    }
  },
  {
    id: "cool_the_apology",
    title: "An Apology",
    tags: ["press", "precinct"],
    when: { meters: { scandal: { min: 65 } } },
    weight: 16, cooldown: 6,
    speaker: "narrator",
    background: "bg.hall",
    text: "Your press aide wants a general apology on camera for [[the lunches|the envelopes|the garage]]. The Club hates apologies. Apologizing to the ward [[costs money|costs cash|costs you money]]. A general one [[costs Club favor|costs you Club favor|costs Club goodwill]].",
    left: {
      label: "Apologize to the ward only.",
      meters: { scandal: "-s", chest: "-s" },
      result: "You hold a town meeting and take every question. It runs three hours. It does not make the evening news, which helps."
    },
    right: {
      label: "Apologize, generally.",
      meters: { scandal: "-m", party: "-m" },
      result: "You apologize for mistakes that were made. The phrase is quoted everywhere, and everyone notices who made them."
    }
  },
  {
    id: "cool_the_lawyer_lunch",
    title: "Counsel",
    tags: ["law", "money"],
    when: { meters: { scandal: { min: 60 } }, cast: { lindqvist: { status: "active" } } },
    weight: 16, cooldown: 6,
    speaker: "lindqvist",
    background: "bg.office",
    text: "{lindqvist} read the papers and proposes a [[retainer|meeting|plan]] for the coming season, billing already. Waiting [[costs money|costs cash|costs you money]]. Signing costs more money.",
    left: {
      label: "Thank him, and wait.",
      meters: { scandal: "-s", chest: "-s" },
      result: "{lindqvist} bills you for the thanks. You keep the receipt. You may need it for something, someday."
    },
    right: {
      label: "Sign on with him.",
      meters: { scandal: "-m", chest: "-m" },
      cast: { lindqvist: { bond: 1 } },
      result: "{lindqvist} files three motions before anyone has filed anything against you. The stories get careful, and quieter."
    }
  }
]);
