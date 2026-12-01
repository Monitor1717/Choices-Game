// The late years (DESIGN.md 6.5). From 55 the life gets harder to hold: the
// young ones circle, the body slows, and old cases come back. These cards swing
// hard so that most careers end before old age at 68 does it for them.
Game.pack("mafia").cards([

  {
    id: "late_the_stairs",
    title: "The Stairs",
    tags: ["crew", "home"],
    when: { age: { min: 55 } },
    weight: { base: 58, mods: [{ when: { rank: "boss" }, mul: 0.6 }] },
    cooldown: 14,
    speaker: "narrator",
    background: "bg.bar",
    text: "The [[club|social club|club on Kiln Street]] has been upstairs for [[thirty|forty|thirty-five]] years and you never minded. Now the stairs take you a while, and the [[young guys|new men|kids from your crew]] wait at the top, very patiently, counting.",
    left: {
      label: "Move the club downstairs.",
      meters: { cash: "-l", loyalty: "+s" },
      result: "You buy the [[storefront|tailor shop|shoe repair]] below and move everything down. The crew says it's nicer. Everybody in Port Calder knows why you moved."
    },
    right: {
      label: "Keep climbing the stairs.",
      meters: { respect: "-l", heat: "-s" },
      result: "You take the stairs every day, slowly, with a hand on the rail. Nobody says anything. Nobody has to."
    }
  },
  {
    id: "late_the_young_guy",
    title: "Ready",
    tags: ["crew", "rivals"],
    when: { age: { min: 55 } },
    weight: { base: 58, mods: [{ when: { rank: "boss" }, mul: 0.6 }] },
    cooldown: 14,
    speaker: "narrator",
    slots: { kid: { person: "wiseguy" } },
    background: "bg.booth",
    text: "{kid} is thirty, earns twice what you did at thirty, and has started finishing your sentences at the table. Everybody says he's ready. Nobody says for what.",
    left: {
      label: "Bring him up.",
      meters: { loyalty: "+m", respect: "-l" },
      result: "You give {kid.first} a seat beside you. He's grateful. He also starts taking the calls you used to take, and the men stop calling you first."
    },
    right: {
      label: "Put him in his place.",
      meters: { respect: "+m", loyalty: "-l" },
      add: { style_violent: 1 },
      result: "You dress him down in front of the whole table. {kid.first} takes it, smiling. Half the table goes to dinner with him afterward."
    }
  },
  {
    id: "late_the_cardiologist",
    title: "The Cardiologist",
    tags: ["home", "crew"],
    when: { age: { min: 55 } },
    weight: { base: 58, mods: [{ when: { rank: "boss" }, mul: 0.6 }] },
    cooldown: 16,
    speaker: "narrator",
    background: "bg.office",
    text: "Your [[cardiologist|heart doctor|doctor]] wants you to slow down: no [[cigars|cigarettes|grappa]], no veal, no driving across town at [[two|three|one]] in the morning to settle things. He says it like a man who has never [[settled anything|settled anything|had to settle anything]].",
    left: {
      label: "Slow down.",
      meters: { cash: "-m", respect: "-m" },
      result: "You stay home at night. The crew learns to settle things without you, and to keep the money it used to bring you for settling them."
    },
    right: {
      label: "Ignore the doctor.",
      meters: { respect: "+s", loyalty: "-l" },
      result: "You order the veal and spend [[February|March|the winter]] in Saint Brendan's. The crew runs itself for a month, and finds it likes running itself."
    }
  },
  {
    id: "late_the_saturdays",
    title: "Every Saturday",
    tags: ["rituals", "law"],
    when: { age: { min: 55 } },
    weight: { base: 58, mods: [{ when: { rank: "boss" }, mul: 0.6 }] },
    cooldown: 14,
    speaker: "narrator",
    background: "bg.street",
    text: "There's a funeral every Saturday now: men you came up with, [[one at a time|one by one|one a week]]. At [[each wake|every wake|each funeral home]] the widows look at you [[the way you look at a calendar|like you are next on a list|the way you look at a weather report]].",
    left: {
      label: "Go to every one.",
      meters: { cash: "-l", respect: "+s" },
      result: "You go to every one, with a thick envelope for [[every widow|each widow|every family]]. It adds up. The widows say kind things about you, in the past tense."
    },
    right: {
      label: "Stop going.",
      meters: { respect: "-l", loyalty: "-s" },
      result: "You stop going. The widows notice. The men who will be at your funeral notice too, and they make a note of it."
    }
  },
  {
    id: "late_the_wrong_name",
    title: "The Wrong Name",
    tags: ["crew", "orders"],
    when: { age: { min: 55 } },
    weight: { base: 58, mods: [{ when: { rank: "boss" }, mul: 0.6 }] },
    cooldown: 16,
    speaker: "narrator",
    background: "bg.linen",
    text: "At the [[Sunday table|club|Sunday dinner]] you call a man by his [[father's|uncle's|brother's]] name. He laughs. Everybody laughs. The next Sunday, [[two|three]] of them are writing down [[everything you say|what you say|every name you use]].",
    left: {
      label: "Make an example.",
      meters: { respect: "+m", loyalty: "-l", heat: "+s" },
      result: "You take the notebook from one of them and [[put his hand in a car door|throw it in the gravy|break his pencil, and then his finger]]. Nobody writes anything down again. Nobody forgets, either."
    },
    right: {
      label: "Laugh with them.",
      meters: { respect: "-l", loyalty: "+s" },
      result: "You laugh about it for a month. So does everyone else, for longer, and not always where you can hear."
    }
  },
  {
    id: "late_the_old_case",
    title: "No Statute",
    tags: ["law", "money"],
    when: { age: { min: 55 } },
    weight: { base: 58, mods: [{ when: { rank: "boss" }, mul: 0.6 }] },
    cooldown: 18,
    speaker: "narrator",
    background: "bg.office",
    text: "A [[prosecutor|young prosecutor|county prosecutor]] has reopened a case from when you were [[twenty-five|twenty-three|twenty-seven]]. Murder has no statute of limitations. Neither, it turns out, does a prosecutor whose [[father|uncle|grandfather]] worked the case.",
    left: {
      label: "Hire the best lawyer.",
      meters: { cash: "-l", heat: "-m" },
      result: "Your lawyer costs more than the house. He finds a witness who's dead and a detective who's senile. The case goes back in its box, for now."
    },
    right: {
      label: "Skip the lawyer. Ride it out.",
      meters: { heat: "+l", respect: "+s" },
      result: "You let it ride. The prosecutor is patient, and young, and has nothing else to do. You're on the front page again, in a photograph from when you had hair."
    }
  },
  {
    id: "late_the_new_rules",
    title: "New Rules",
    tags: ["rivals", "vice"],
    when: { age: { min: 55 }, rank: { min: "soldier" } },
    weight: { base: 58, mods: [{ when: { rank: "boss" }, mul: 0.6 }] },
    cooldown: 14,
    speaker: "narrator",
    background: "bg.street",
    text: "The young ones [[sell powder|sell pills|sell powder by the gram]], [[talk on car phones|carry beepers|drive foreign cars]], and wear their money on their [[wrists|necks|fingers]]. They think the old rules are for old men, and they say so where old men can hear.",
    left: {
      label: "Let them earn.",
      meters: { cash: "+m", heat: "+m", respect: "-s" },
      result: "You let them earn and take your piece. The money is enormous. So is the indictment the government starts drafting, with your name near the top."
    },
    right: {
      label: "Enforce the rules.",
      meters: { respect: "+m", loyalty: "-l" },
      result: "You enforce the rules. The young ones nod, and go on selling, a little more quietly, and stop inviting you to anything."
    }
  },
  {
    id: "late_the_hip",
    title: "A New Hip",
    tags: ["home", "crew"],
    when: { age: { min: 55 } },
    weight: { base: 58, mods: [{ when: { rank: "boss" }, mul: 0.6 }] },
    cooldown: 16,
    speaker: "narrator",
    background: "bg.home",
    text: "Three weeks in Saint Brendan's with a new [[hip|hip|knee]]. The crew visits in [[shifts|pairs|shifts, like a wake]] and brings [[cannoli|sfogliatelle|a tray of ziti]], and asks how you're feeling in a voice that sounds like an estimate.",
    left: {
      label: "Let the crew run it.",
      meters: { respect: "-l", cash: "+s" },
      result: "The crew runs it fine for three weeks, and the envelopes come on time. That's exactly what everyone talks about at your welcome-home party."
    },
    right: {
      label: "Run it from the bed.",
      meters: { heat: "+s", cash: "-m" },
      result: "You run everything from the bed. [[The night nurse|The orderly|Your roommate]] is a cousin of somebody at the FBI. Your hospital room becomes the best-wired room in Port Calder."
    }
  },
  {
    id: "late_the_last_will",
    title: "The Will",
    tags: ["home", "money"],
    when: { age: { min: 55 } },
    weight: { base: 58, mods: [{ when: { rank: "boss" }, mul: 0.6 }] },
    cooldown: 18,
    speaker: "narrator",
    background: "bg.home",
    slots: { lawyer: { person: "townsman" } },
    text: "[[Your lawyer, {lawyer},|{lawyer}, your lawyer,|Your lawyer]] says somebody your age needs a will. He has never written one for money that doesn't exist on paper. Your [[children|kids|family]] would like to know how much doesn't exist.",
    left: {
      label: "Keep it in your head.",
      meters: { loyalty: "-m", respect: "-m" },
      result: "You keep it in your head. Your children stop asking. Your [[son-in-law|daughter-in-law|nephew]] starts asking the captains instead, which is worse."
    },
    right: {
      label: "Put it on paper.",
      meters: { cash: "-l", loyalty: "+s" },
      result: "You put it all on paper, in [[a safe deposit box|a lawyer's safe|a bank vault downtown]]. Your children are grateful. The IRS finds the box within the year, and takes its share, and then some."
    }
  },
  {
    id: "late_one_more",
    title: "One More",
    tags: ["scores", "crew"],
    when: { age: { min: 55 } },
    weight: { base: 58, mods: [{ when: { rank: "boss" }, mul: 0.6 }] },
    cooldown: 18,
    speaker: "narrator",
    slots: { old: { person: "wiseguy" } },
    background: "bg.yard",
    text: "{old}, who came up with you, has a last score: a jewelry wholesaler, a Saturday, two old men and no guns. He says it would be like old times. That's what worries you.",
    left: {
      label: "Turn the score down.",
      meters: { respect: "-m", loyalty: "-m" },
      result: "You pass. {old.first} does it with somebody younger, and it goes fine, and he never calls you again. He tells everybody why."
    },
    right: {
      label: "Do one last score.",
      meters: { cash: "+l", heat: "+m" },
      result: "Two old men, a Saturday, no guns. It goes perfectly until the wholesaler's camera, which neither of you knew existed, because it didn't when you were young."
    }
  },
  {
    id: "late_who_is_next",
    title: "Who Comes After",
    tags: ["crew", "disputes"],
    when: { age: { min: 55 }, rank: { min: "capo" } },
    weight: { base: 58, mods: [{ when: { rank: "boss" }, mul: 0.6 }] },
    cooldown: 16,
    speaker: "narrator",
    slots: { one: { person: "wiseguy" }, two: { person: "wiseguy" } },
    background: "bg.booth",
    text: "Your crew has started asking, carefully, who takes over when you're gone. {one} and {two} each think the answer is obvious. They have different answers.",
    left: {
      label: "Name nobody.",
      meters: { loyalty: "-m", respect: "-m" },
      result: "You name nobody. They both start acting like it is them. Your crew splits into two crews, and both of them still report to you, for now."
    },
    right: {
      label: "Name {one.first}.",
      meters: { loyalty: "-l", respect: "+s" },
      result: "You name {one.first}. {two.first} shakes his hand and takes eight men across the river to start his own crew."
    }
  },

  // From 62 the end comes faster. Fewer cards, bigger swings.
  {
    id: "late_the_pastry",
    title: "Pastry",
    tags: ["crew", "home"],
    when: { age: { min: 62 } },
    weight: 72,
    cooldown: 12,
    speaker: "narrator",
    slots: { one: { person: "wiseguy" } },
    background: "bg.home",
    text: "{one} and another of your men come to the house on a Sunday, with pastry, to talk about your health. In thirty years nobody in your crew has ever brought pastry.",
    left: {
      label: "Throw them out.",
      meters: { respect: "+m", loyalty: "-xl" },
      result: "You throw them out, pastry and all. They go quietly. They go straight to a diner, where four more of your men are waiting for them."
    },
    right: {
      label: "Step back a little.",
      meters: { respect: "-xl", loyalty: "+m" },
      result: "You let {one.first} take the Monday meetings. Then the Tuesday ones. By spring you hear about the meetings afterward, from your wife."
    }
  },
  {
    id: "late_the_old_mans_case",
    title: "An Old Man's Case",
    tags: ["law", "money"],
    when: { age: { min: 62 } },
    weight: 72,
    cooldown: 14,
    speaker: "narrator",
    background: "bg.office",
    text: "The government would rather convict an old one than chase a young one. Old defendants [[die before the appeals|die before the appeals are done|don't live through appeals]]. A grand jury hears your name every [[Tuesday|Thursday|week]] now.",
    left: {
      label: "Spend whatever it takes.",
      meters: { cash: "-xl", heat: "-m" },
      result: "Three lawyers, two doctors, and a note about your heart. The grand jury takes the summer off. Your savings don't come back from theirs."
    },
    right: {
      label: "Wait them out.",
      meters: { heat: "+l", respect: "+s" },
      result: "You wait them out, and they wait you out, and they're better at it. They have pensions, and nothing else to do."
    }
  },
  {
    id: "late_the_other_table",
    title: "The Other Table",
    tags: ["crew", "rivals"],
    when: { age: { min: 62 }, rank: { min: "capo" } },
    weight: 72,
    cooldown: 12,
    speaker: "narrator",
    slots: { capo: { person: "wiseguy" } },
    background: "bg.bar",
    text: "Your soldiers still kiss your cheek. Then they drive across town to eat at {capo}'s table, where the talk is about the next twenty years.",
    left: {
      label: "Let them go.",
      meters: { loyalty: "-xl", cash: "+s" },
      result: "You let them go. They still send your envelope, a little lighter each month, with a nice card."
    },
    right: {
      label: "Call them back.",
      meters: { loyalty: "+m", cash: "-l", respect: "-m" },
      result: "You call them back with money, because that's what you've left. They come back. They eat your food and talk about {capo.first}."
    }
  },
  {
    id: "late_the_ice",
    title: "The Ice",
    tags: ["home", "crew"],
    when: { age: { min: 62 } },
    weight: 72,
    cooldown: 14,
    speaker: "narrator",
    background: "bg.street",
    text: "You slip on the ice outside the club and lie there a minute, in front of everyone, before two of the young guys help you up. They're very gentle about it.",
    left: {
      label: "Thank them.",
      meters: { respect: "-xl", loyalty: "+s" },
      result: "You thank them. It's the right thing to do. It's also the story everybody tells about you for the rest of the winter."
    },
    right: {
      label: "Say you meant to.",
      meters: { respect: "-m", loyalty: "-m" },
      result: "You say you were checking the sidewalk for the city. Nobody laughs. Nobody believes you, either, and that's worse."
    }
  }
]);
