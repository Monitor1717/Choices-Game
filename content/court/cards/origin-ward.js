// The Ward's own cards (DESIGN.md 25.4). Raised by the Crown after your parents fell from
// favor; everyone knows the story but you. Carrying your father's friends' letter leads
// to The Old Warrant; a name grown too bright leads to Your Father's Friends.
Game.pack("court").cards([

  {
    id: "ward_the_portrait",
    title: "Turned to the Wall",
    tags: ["family", "secrets"],
    when: { origin: "ward", turn: { min: 2 } },
    weight: 50,
    maxPerRun: 1,
    speaker: "narrator",
    background: "bg.gallery",
    text: "In the [[far|north|old]] gallery you find a portrait turned to the wall, and the face on it is yours, twenty years older, [[in a lord's chain|in hunting green|in a velvet cap]]. Asking Lady Sabine about it costs you not knowing. Turning it back costs you the only picture of him.",
    left: {
      label: "Turn the portrait back.",
      meters: { grace: "+s", repute: "-s" },
      result: "You turn it to the wall again. A servant who saw you tells another, and the gallery decides you know more than you do."
    },
    right: {
      label: "Ask Lady Sabine about it.",
      meters: { allies: "+s", grace: "-s" },
      set: ["ward_asked"],
      result: "{corrow} looks at the portrait for a long time and says, not here. She names a day, and a garden."
    }
  },
  {
    id: "ward_sabine_tells",
    title: "What Your Father Did",
    tags: ["family", "corrow"],
    when: { origin: "ward", flags: { has: ["ward_asked"] }, since: { ward_asked: { min: 3 } } },
    weight: 70,
    maxPerRun: 1,
    speaker: "corrow",
    background: "bg.garden",
    text: "{corrow} tells you: your father plotted to put Prince Ansel on the throne a decade early, and Lord Vell signed the warrant. Forgiving it costs you your anger. Swearing on it costs you, because Vell still signs warrants.",
    left: {
      label: "Let it lie.",
      meters: { grace: "+m", repute: "-s" },
      result: "You thank her and go back to the gallery. {vell} nods to you that evening, for the first time, as if he knows."
    },
    right: {
      label: "Swear on your father's name.",
      meters: { repute: "+m", grace: "-m" },
      cast: { vell: { bond: -1 } },
      set: ["ward_vowed"],
      result: "You swear it under the yew. {corrow} says that's how he sounded, and that it's why she stopped visiting him."
    }
  },
  {
    id: "ward_the_old_friends",
    title: "An Old Friend of Your Father's",
    tags: ["family", "plot"],
    when: { origin: "ward", flags: { has: ["ward_vowed"] }, since: { ward_vowed: { min: 3 } } },
    weight: 70,
    maxPerRun: 1,
    speaker: "narrator",
    slots: { friend: { person: "lord" } },
    background: "bg.night",
    text: "{friend} stops you in the courtyard and says your father's friends are alive and want you to carry one letter to the Prince. Carrying it puts your name beside theirs. Refusing costs you the only family you have left.",
    left: {
      label: "Refuse the letter.",
      meters: { grace: "+s", allies: "-m" },
      result: "{friend.first} says your father would have carried it. You say that's why he's dead. Neither of you sleeps."
    },
    right: {
      label: "Carry it to the Prince.",
      meters: { allies: "+m", grace: "-s" },
      set: ["ward_carried"],
      result: "{ansel} reads the letter twice and burns it in the candle. He says your father was a brave fool, and asks you to ride with him."
    }
  },
  {
    id: "ward_the_warrant",
    title: "The Old Warrant",
    tags: ["family", "vell"],
    when: { origin: "ward", flags: { has: ["ward_carried"] }, since: { ward_carried: { min: 4 } } },
    weight: 90,
    maxPerRun: 1,
    speaker: "vell",
    background: "bg.council",
    text: "{vell} has your father's old warrant on the council table, with the name scraped off and a space left blank. He asks, kindly, what you carried to the Prince. Telling him names your father's friends. Lying costs you, if he already knows.",
    left: {
      label: "Give him their names.",
      meters: { grace: "+m", allies: "-xl" },
      result: "Four old men are arrested in a week. {vell} tears up the warrant in front of you. You keep the pieces, and can't say why."
    },
    right: {
      label: "Lie to him.",
      meters: { repute: "+s", grace: "-s" },
      end: "the_old_warrant",
      result: "He already knows. He fills in the blank in his own neat hand, and blots it, and calls for Captain Varga."
    }
  },
  {
    id: "ward_the_allowance",
    title: "The Ward's Allowance",
    tags: ["money", "vell"],
    when: { origin: "ward", turn: { min: 4 } },
    weight: 30,
    maxPerRun: 1,
    speaker: "vell",
    slots: { lord: { person: "lord" } },
    background: "bg.council",
    text: "{vell} has halved your allowance from the Crown, saying a ward of your age should be finding a place. Asking the Queen to restore it costs you a favor. Copying letters for {lord} costs you a gentleman's standing.",
    left: {
      label: "Ask the Queen.",
      meters: { purse: "+s", grace: "-m" },
      result: "{queen|cap} restores it with a wave, and asks who cut it. You tell her. {vell} doesn't look at you for a month."
    },
    right: {
      label: "Copy letters for {lord.first}.",
      meters: { purse: "+s", repute: "-s" },
      result: "You copy letters for {lord.first} at a penny a page. Your handwriting becomes the best at court, and the least seen."
    }
  },
  {
    id: "ward_the_supper_seat",
    title: "Near the Queen",
    tags: ["queen", "supper"],
    when: { origin: "ward", turn: { min: 5 } },
    weight: 30,
    maxPerRun: 1,
    speaker: "queen",
    slots: { rival: { person: "courtier" } },
    background: "bg.gallery",
    text: "{queen|cap} seats you beside her at supper and asks about your lessons. The court watches every forkful, {rival} most of all. Staying costs you every rival it makes. Asking to sit lower costs you her kindness.",
    left: {
      label: "Ask to sit lower.",
      meters: { allies: "+s", grace: "-s" },
      result: "She lets you, with a small sigh. The lords at the low end make room for you, and decide you're no threat. For now."
    },
    right: {
      label: "Stay beside her.",
      meters: { grace: "+m", allies: "-m" },
      result: "You talk about verbs in the old tongue for an hour. Four families who wanted that seat for their children never forgive the verbs."
    }
  },
  {
    id: "ward_the_estate",
    title: "Your Father's House",
    tags: ["family", "money"],
    when: { origin: "ward", turn: { min: 8 } },
    weight: 30,
    maxPerRun: 1,
    speaker: "narrator",
    slots: { lord: { person: "lord" }, house: { pool: "estate" } },
    background: "bg.estate",
    text: "Your father's confiscated house, {house}, is going to {lord} for unnamed services. Petitioning costs fees and reminds the court whose child you are. Letting it go costs you the last thing with his name.",
    left: {
      label: "Let the house go.",
      meters: { grace: "+s", repute: "-s" },
      result: "{lord.first} moves in by midsummer and has your father's arms painted over. You ride past once, and don't stop."
    },
    right: {
      label: "Petition for the house.",
      meters: { repute: "+s", purse: "-m" },
      result: "The petition takes a year and three lawyers. You get the orchard, and {lord.first} keeps the house and sends you the apples."
    }
  },
  {
    id: "ward_vell_explains",
    title: "Lord Vell Explains",
    tags: ["family", "vell"],
    when: { origin: "ward", turn: { min: 12 }, cast: { vell: { status: "active" } } },
    weight: 25,
    maxPerRun: 1,
    speaker: "vell",
    background: "bg.chamber",
    text: "{vell}, older now, asks you to his rooms and says he'd sign your father's warrant again, and here is why. He offers you his papers on the plot. Reading them costs you the father you imagined. Refusing costs you Vell's respect.",
    left: {
      label: "Refuse the papers.",
      meters: { repute: "+m", allies: "-m" },
      cast: { vell: { bond: -1 } },
      result: "He puts them back in the drawer and locks it. He says you're more like your mother. You don't know if that's praise."
    },
    right: {
      label: "Read the papers.",
      meters: { allies: "+m", repute: "-m" },
      cast: { vell: { bond: 1 } },
      result: "Your father wanted the throne for himself, not for the Prince. You read it twice, and give the papers back, and thank him."
    }
  }
]);
