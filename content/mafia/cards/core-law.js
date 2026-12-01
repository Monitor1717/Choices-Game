// Lying low: the ways to make the law look somewhere else, and what each one
// costs. Heat falls when you pay people off, go quiet, or hand them somebody else.
Game.pack("mafia").cards([
  {
    id: "law_florida",
    title: "Very Good This Time of Year",
    tags: ["law", "orders"],
    when: { rank: { max: "soldier" }, meters: { heat: { min: 50 } } },
    weight: 14,
    speaker: "crumbs",
    background: "bg.bakery",
    text: "{crumbs} says the weather in Florida is [[very good|lovely|perfect]] this time of year, for you specifically. He has [[a cousin|a brother-in-law|an old friend]] with a motel near the dog track. He says it the way a doctor mentions [[a second opinion|a specialist|that you should sit down]].",
    left: {
      label: "Stay and work.",
      meters: { cash: "+m", heat: "+s", loyalty: "-s" },
      result: "You stay. {crumbs} stops mentioning the weather. The [[two|three]] detectives who were asking about you start asking other people."
    },
    right: {
      label: "Go to Florida.",
      meters: { heat: "-l", cash: "-m", respect: "-s" },
      result: "Three months of [[sunburn|shuffleboard|early dinners]] and the dog track. When you come back, nobody has been asking about you. Somebody has your stool."
    }
  },
  {
    id: "law_a_name",
    title: "Any Name",
    tags: ["law", "crew"],
    when: { rank: { max: "soldier" }, flags: { lacks: ["did_give_a_name"] } },
    speaker: "prokop",
    slots: { patsy: { person: "kid" } },
    background: "bg.booth",
    text: "{prokop} needs an arrest for the [[truck on Dock Road|fire on Halyard Street|thing at the bowling alley]] before the month is out. Any name will do. He'd rather not use yours. {patsy} was nowhere near it.",
    left: {
      label: "Give him nothing.",
      meters: { heat: "+s", respect: "+s" },
      cast: { prokop: { bond: -1 } },
      result: "{prokop} finishes his coffee and writes your name on a napkin, slowly, so you can watch him spell it."
    },
    right: {
      label: "Give him {patsy.first}.",
      meters: { heat: "-l", loyalty: "-m" },
      set: ["did_give_a_name"],
      cast: { prokop: { bond: 1 } },
      result: "{patsy.first} is picked up eating breakfast. He does eighteen months and asks everybody inside who gave him up."
    }
  },
  {
    id: "law_the_name_comes_back",
    title: "Eighteen Months",
    tags: ["law", "crew"],
    when: { rank: { max: "soldier" }, flags: { has: ["did_give_a_name"] }, since: { did_give_a_name: { min: 8 } } },
    weight: 24,
    speaker: "narrator",
    background: "bg.street",
    text: "The kid who did [[eighteen months|two years|fourteen months]] for something he didn't do is out. He has been to [[the bakery|the club|the bakery and the club]] [[twice|three times|twice this week]] asking who gave his name to {prokop}, and he doesn't seem to want an apology.",
    left: {
      label: "Tell him it was {prokop}.",
      meters: { heat: "+m", respect: "-s" },
      clear: ["did_give_a_name"],
      cast: { prokop: { bond: -2 } },
      result: "He believes you, mostly. He puts a brick through {prokop}'s windshield, and {prokop} knows exactly who to thank."
    },
    right: {
      label: "Pay him for his time.",
      meters: { cash: "-l", loyalty: "-s" },
      clear: ["did_give_a_name"],
      result: "Every month of it at a fair rate, in a paper bag. He takes it and stops asking. {crumbs} wants to know why you paid him."
    }
  },
  {
    id: "law_the_alibi",
    title: "Booth Four",
    tags: ["law", "favors"],
    when: { rank: { max: "soldier" } },
    speaker: "witness",
    slots: { witness: { person: "townie" } },
    background: "bg.booth",
    text: "Detectives are asking where you were Thursday night. {witness}, who works the night counter at the diner on Dock Road, remembers you in booth four until dawn, if you want {witness.him} to. Memory like that has a price.",
    left: {
      label: "Refuse the alibi.",
      meters: { heat: "+s", respect: "+s" },
      result: "You tell them you were home alone, asleep, like a citizen. They write it down with a smile you don't care for."
    },
    right: {
      label: "Pay for {witness.his} memory.",
      meters: { heat: "-l", cash: "-m" },
      result: "{witness.first} describes booth four in such detail that the detectives get hungry. They don't come back."
    }
  },
  {
    id: "law_the_bakery_phone",
    title: "A Code Anyone Could Break",
    tags: ["law", "crew"],
    when: { rank: { max: "soldier" } },
    speaker: "crumbs",
    background: "bg.bakery",
    text: "{crumbs} keeps using the bakery phone to talk about [[the truck|Thursday|the count|the thing with the dentist]], in a code [[anyone could break|a child could break|that fools nobody]]. Last week a phone company van spent [[two days|three days|a whole week]] on the pole across the street, fixing nothing.",
    left: {
      label: "Keep quiet about it.",
      meters: { loyalty: "+s", heat: "+s" },
      result: "He goes on ordering flour that isn't flour. Somewhere downtown, a woman in headphones types every word of it."
    },
    right: {
      label: "Tell him the phone is hot.",
      meters: { heat: "-m", loyalty: "-s" },
      cast: { crumbs: { bond: -1 } },
      result: "“You think I'm stupid?” He moves his calls to the payphone on the corner, then tells everyone the payphone was his idea."
    }
  }
]);
