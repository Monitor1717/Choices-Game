// Demotion (DESIGN.md 14.16 and 25.3). Here it is losing the room: favor or allies at
// 20 or under for six seasons. One called-in card per rank above Page, named by that
// rank's `demote` rule in pack.js: step down, or refuse and pay in the meters that are
// already low. Then two cards that demote directly, and three for a career climbing back.
Game.pack("court").cards([

  // ---- Called in: one per rank ----
  {
    id: "demote_courtier",
    kind: "demotion",
    title: "Your Room in the East Wing",
    tags: ["household", "favor"],
    speaker: "corrow",
    background: "bg.gallery",
    text: "{corrow} says your room in the east wing is wanted for [[a cousin of the Queen's|a Morrow guest|a bishop's nephew]], and your place at the long table with it. Going quietly back to page's work keeps your name clean. Refusing makes her explain why, aloud.",
    left: {
      label: "Go back to carrying gloves.",
      rank: "down",
      meters: { grace: "+s" },
      result: "You move your things to the pages' dormitory in one trip. The new courtier in your room asks you to carry his letters, kindly."
    },
    right: {
      label: "Make her explain it.",
      meters: { grace: "-m", repute: "-s" },
      result: "She explains it at length, in the gallery, in a carrying voice. You keep the room for a season. Nobody visits you in it."
    }
  },
  {
    id: "demote_steward",
    kind: "demotion",
    title: "The Keys",
    tags: ["household", "council"],
    speaker: "vell",
    background: "bg.kitchen",
    text: "{vell} says the Household has run badly this [[year|winter|season]] and the Queen has noticed the soup. He wants the keys back, quietly. Handing them over keeps you at court. Refusing makes him list your failures to the council.",
    left: {
      label: "Hand back the keys.",
      rank: "down",
      meters: { grace: "+s" },
      result: "The new Steward takes the keys and the seating plan and changes everything you did, slowly, so you can watch."
    },
    right: {
      label: "Make him list them.",
      meters: { grace: "-m", allies: "-m" },
      result: "He lists them, all of them, in council. The soup is mentioned four times. You keep the keys and lose the room's respect."
    }
  },
  {
    id: "demote_privy_councillor",
    kind: "demotion",
    title: "The Chair Is Wanted",
    tags: ["council", "queen"],
    speaker: "queen",
    background: "bg.council",
    text: "{queen|cap} says the council needs [[fresh voices|a younger man|someone from the Assembly]], and offers you the Household again, kindly. Accepting keeps her goodwill. Refusing makes her take the chair back before the whole council.",
    left: {
      label: "Take the Household back.",
      rank: "down",
      meters: { grace: "+s" },
      result: "You leave the council table with a bow. Your successor sits down before you reach the door, and adjusts the cushion."
    },
    right: {
      label: "Ask to keep the chair.",
      meters: { grace: "-m", repute: "-m" },
      result: "She lets you keep it for now, in a voice the whole council hears. Nobody passes you the papers after that."
    }
  },
  {
    id: "demote_chancellor",
    kind: "demotion",
    title: "The Seals",
    tags: ["council", "kingdom"],
    speaker: "queen",
    background: "bg.throne",
    text: "{queen|cap} holds out her hand for the Great Seals. You may keep your seat at the council table, she says, if you give them up gracefully. Giving them up keeps you on the council. Refusing makes her send Captain Varga for them.",
    left: {
      label: "Give up the seals.",
      rank: "down",
      meters: { grace: "+s" },
      result: "You hand them over in their box. She thanks you warmly, which is how she ends things. Your successor's name is painted on by evening."
    },
    right: {
      label: "Keep them a while longer.",
      meters: { grace: "-m", allies: "-m" },
      result: "{varga} doesn't come that day, or the next. You sleep with the box under your bed and don't sleep much."
    }
  },

  // ---- Direct demotions ----
  {
    id: "dem_the_bad_supper",
    title: "The Bad Supper",
    tags: ["household", "rivals"],
    when: { rank: "steward", meters: { allies: { max: 25 } } },
    weight: 10,
    maxPerRun: 1,
    speaker: "narrator",
    slots: { dish: { pool: "dish" }, cook: { person: "servant" } },
    background: "bg.kitchen",
    text: "The {dish} at the Morrow supper was served cold, twice, and {cook} made sure the Ambassador noticed. Stepping down spares the Queen the shame. Staying costs you whatever the kitchen tries next.",
    left: {
      label: "Step down from the Household.",
      rank: "down",
      meters: { grace: "+s", allies: "+s" },
      result: "You give up the keys yourself, with dignity. The Queen thanks you for sparing her the trouble of asking."
    },
    right: {
      label: "Hold on to the keys.",
      meters: { grace: "-m", allies: "-s" },
      result: "The next supper, the wine is sour. The one after, the chairs are short. The kitchen has a long memory and many hands."
    }
  },
  {
    id: "dem_the_lost_vote",
    title: "The Lost Vote",
    tags: ["council", "assembly"],
    when: { rank: { min: "privy_councillor" }, meters: { allies: { max: 25 } } },
    weight: 10,
    maxPerRun: 1,
    speaker: "assembly",
    slots: { lord: { person: "lord" } },
    background: "bg.council",
    text: "{assembly|cap}, led by {lord}, has voted down your bill by [[forty|thirty|sixty]] votes and passed a motion of no confidence in you. Stepping down a rank lets the Queen keep you. Staying makes her choose between you and her taxes.",
    left: {
      label: "Step down a rank.",
      rank: "down",
      meters: { allies: "+m", repute: "+m" },
      result: "The Assembly cheers your going, and then votes the taxes. The Queen is grateful in private and cool in public."
    },
    right: {
      label: "Make the Queen choose.",
      meters: { grace: "-l", allies: "-m" },
      result: "She chooses you, this time, and the taxes fail. She mentions it at every council for a year."
    }
  },

  // ---- Climbing back ----
  {
    id: "dem_after_the_successor",
    title: "Your Successor",
    tags: ["rivals", "household"],
    when: { flags: { has: ["demoted"] } },
    weight: 30,
    maxPerRun: 1,
    speaker: "rival",
    slots: { rival: { person: "courtier" } },
    background: "bg.gallery",
    text: "{rival}, who took your old place, asks your advice where the gallery can hear, to be seen asking. Helping {rival.first} costs you the satisfaction of watching {rival.him} fail. Refusing costs you the gallery's sympathy.",
    left: {
      label: "Help {rival.first} properly.",
      meters: { allies: "+l", repute: "-m" },
      result: "Your advice is good. {rival.first} takes the credit, then quietly sends you a case of wine. The gallery notices both."
    },
    right: {
      label: "Give harmless advice.",
      meters: { repute: "+m", allies: "-m" },
      result: "{rival.first} follows your advice and nothing happens at all. The gallery decides you're a good loser, which is almost a compliment."
    }
  },
  {
    id: "dem_after_pell",
    title: "The Fool's Bench",
    tags: ["pell", "favor"],
    when: { flags: { has: ["demoted"] }, cast: { pell: { status: "active" } } },
    weight: 30,
    maxPerRun: 1,
    speaker: "pell",
    background: "bg.gallery",
    text: "{pell} sits beside you on the bench by the gallery door, where the fallen wait to be noticed. He offers to make the Queen laugh about you. Letting him costs you dignity. Refusing costs you the quickest way back into her eye.",
    left: {
      label: "Let the fool help.",
      meters: { grace: "+m", repute: "-s" },
      cast: { pell: { bond: 1 } },
      result: "He does a very good impression of you being demoted. {queen|cap} laughs, and calls you over, and says you look thinner."
    },
    right: {
      label: "Wait with dignity.",
      meters: { repute: "+s", grace: "-s" },
      result: "You wait a month on the bench. The Queen passes you eleven times. On the twelfth she nods."
    }
  },
  {
    id: "dem_after_the_climb",
    title: "The Long Way Back",
    tags: ["favor", "allies"],
    when: { flags: { has: ["demoted"] }, turn: { min: 6 } },
    weight: 30,
    maxPerRun: 1,
    speaker: "narrator",
    slots: { gift: { pool: "gift" } },
    background: "bg.throne",
    text: "There's an opening to climb back: {gift}, sent to the Queen in your name, would remind her you exist. It costs a season's money. Climbing slowly, by being useful, costs you years you may not have at court.",
    left: {
      label: "Send the gift.",
      meters: { grace: "+l", purse: "-l" },
      result: "She keeps it on her table for a week. Then she asks after you at supper, and someone says you've been very patient."
    },
    right: {
      label: "Be useful instead.",
      meters: { allies: "+l", grace: "-m" },
      result: "You make yourself indispensable to three lords in a year. None of them is the Queen. All of them mention you to her."
    }
  }
]);
