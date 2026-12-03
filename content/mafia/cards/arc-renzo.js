// Renzo's arc, "Old Friends" (DESIGN.md 11.3). Who gets the credit, one button, the
// side business, and the Deacon's question. Memories are in cast.js. Flags:
// arc_renzo_credit, arc_renzo_button, arc_renzo_stayed_out, arc_renzo_partner,
// arc_renzo_done.
Game.pack("mafia").cards([

  {
    id: "renzo_the_credit",
    title: "The Credit",
    arc: "renzo",
    tags: ["crew", "scores"],
    when: { turn: { min: 5 }, rank: { max: "soldier" }, cast: { renzo: { status: "active" } }, flags: { lacks: ["arc_renzo_credit"] } },
    weight: 35,
    maxPerRun: 1,
    speaker: "renzo",
    background: "bg.bakery",
    text: "You and {renzo} took a [[jewelry|fur|cigarette]] truck off [[Tannery Row|the expressway|Dock Road]] together, and it went [[perfectly|beautifully|smoothly]]. {crumbs} wants to know, [[at the bakery|over cards|in front of everyone]], whose idea it was. It was half and half. Taking the credit costs you {renzo}. Giving it costs you [[the room|face|standing]].",
    left: {
      label: "Take the credit.",
      meters: { respect: "+m", loyalty: "-s" },
      set: ["arc_renzo_credit"],
      cast: { renzo: { bond: -1, remember: "took_credit" } },
      result: "{crumbs} pinches your cheek. {renzo} laughs along with everybody, and then he goes home early."
    },
    right: {
      label: "Give Renzo the credit.",
      meters: { respect: "-m", loyalty: "+s" },
      set: ["arc_renzo_credit"],
      cast: { renzo: { bond: 1, remember: "shared_credit" } },
      result: "{crumbs} pinches {renzo}'s cheek. {renzo} buys you dinner that night and doesn't let you near the check."
    }
  },
  {
    id: "renzo_one_button",
    title: "One Name",
    arc: "renzo",
    tags: ["crew", "rituals"],
    when: { flags: { has: ["arc_renzo_credit"], lacks: ["arc_renzo_button"] }, since: { arc_renzo_credit: { min: 4 } },
            cast: { renzo: { status: "active" } } },
    weight: 42,
    maxPerRun: 1,
    speaker: "crumbs",
    background: "bg.bakery",
    text: [
      { when: { cast: { renzo: { remembers: "took_credit" } } },
        say: "{crumbs} can put one name forward [[this year|this spring|this Christmas]]. It's you or {renzo}. {renzo} hasn't mentioned {renzo.grudge} [[all year|once all year|in months]]. Taking the button costs a friend. Stepping aside costs you years." },
      "{crumbs} can put one name forward [[this year|this spring|this Christmas]], to be made. It is you or {renzo}, and he wants you two to settle it[[| between you| like men]], because he does not want to be the one who chooses."
    ],
    left: {
      label: "Take the button yourself.",
      meters: { respect: "+l", loyalty: "-s" },
      set: ["arc_renzo_button"],
      cast: { renzo: { bond: -1, remember: "took_his_button" } },
      result: "{crumbs} puts your name forward. {renzo} is the first to shake your hand, and his grip is very firm, and goes on a little long."
    },
    right: {
      label: "Step aside for him.",
      meters: { respect: "-l", loyalty: "+m" },
      set: ["arc_renzo_button"],
      cast: { renzo: { bond: 1, remember: "stepped_aside" } },
      result: "{renzo} is made in [[a basement on Kiln Street|the back of a bakery|a social club upstairs]]. He cries a little in the car afterward and makes you swear never to tell anyone."
    }
  },
  {
    id: "renzo_on_the_side",
    title: "On the Side",
    arc: "renzo",
    tags: ["vice", "crew"],
    when: { flags: { has: ["arc_renzo_button"], lacks: ["arc_renzo_stayed_out", "arc_renzo_partner"] },
            since: { arc_renzo_button: { min: 4 } }, cast: { renzo: { status: "active" } } },
    weight: 45,
    maxPerRun: 1,
    speaker: "renzo",
    background: "bg.night",
    text: "{renzo} is moving pills out of a pharmacy on [[Ferry Street|Mercer Street|Kiln Street]], which the Deacon has forbidden in so many words. The money is [[ridiculous|stupid|very good]]. Joining risks the Deacon. Saying no means {renzo} knows you know.",
    left: {
      label: "Get in on the pills.",
      meters: { cash: "+l", heat: "+m" },
      set: ["arc_renzo_partner"],
      cast: { renzo: { bond: 1 } },
      add: { style_greedy: 1 },
      result: "The money is ridiculous. You buy your mother a dishwasher. {renzo} buys a car he can't explain and explains it anyway."
    },
    right: {
      label: "Stay out of the pills.",
      meters: { cash: "-s", loyalty: "+s" },
      set: ["arc_renzo_stayed_out"],
      result: "“Suit yourself,” {renzo} says, lightly. Now you know, and he knows you know. That's a different kind of partnership."
    }
  },
  {
    id: "renzo_the_deacon_asks",
    title: "What You Know",
    arc: "renzo",
    tags: ["orders", "crew"],
    when: { flags: { has: ["arc_renzo_stayed_out"], lacks: ["arc_renzo_done"] }, since: { arc_renzo_stayed_out: { min: 4 } },
            cast: { renzo: { status: "active" } } },
    weight: 54,
    maxPerRun: 1,
    speaker: "deacon",
    background: "bg.linen",
    text: "The back office at the linen plant. {deacon|cap} asks about your mother, then about [[the weather|the weather|the Yankees|his tomatoes]], then whether you've heard anything about pills on Ferry Street. Giving up {renzo} costs {renzo}. Lying costs you if the Deacon already knows.",
    left: {
      label: "Give him up.",
      meters: { loyalty: "+l", respect: "-m" },
      set: ["arc_renzo_done"],
      cast: { renzo: { status: "dead", remember: "gave_him_up" }, deacon: { bond: 1 } },
      result: "{renzo} goes fishing with two cousins of {crumbs}'s that weekend. His mother still sends you a card every Christmas."
    },
    right: {
      label: "Keep his secret.",
      meters: { loyalty: "-m", respect: "+s" },
      set: ["arc_renzo_done"],
      cast: { renzo: { bond: 1, remember: "kept_his_secret" }, deacon: { bond: -1 } },
      result: "You say you've heard nothing. {deacon|cap} nods for a long time. {renzo} never learns what you did for him, which is how you know you did it."
    }
  },
  {
    id: "renzo_partner_trouble",
    title: "A Pharmacist",
    arc: "renzo",
    tags: ["vice", "law"],
    when: { flags: { has: ["arc_renzo_partner"], lacks: ["arc_renzo_done"] }, since: { arc_renzo_partner: { min: 4 } },
            cast: { renzo: { status: "active" } } },
    weight: 48,
    maxPerRun: 1,
    speaker: "renzo",
    background: "bg.night",
    text: "The pharmacist on Ferry Street was picked up for something unrelated and is [[very|awfully|quite]] frightened. {renzo} always thinks it's fine. Getting out [[costs money|costs cash|costs you money]] and his respect. Staying in [[brings heat|draws heat|brings the police]] if the pharmacist talks.",
    left: {
      label: "Get out now.",
      meters: { cash: "-m", loyalty: "+s" },
      set: ["arc_renzo_done"],
      cast: { renzo: { bond: -1 } },
      result: "You walk away from the money. {renzo} calls you a coward, and then a friend, in the same phone call. The pharmacist says nothing, for now."
    },
    right: {
      label: "Stay in with him.",
      meters: { cash: "+m", heat: "+l" },
      set: ["arc_renzo_done"],
      cast: { renzo: { bond: 1, remember: "kept_his_secret" } },
      result: "You stay in. The pharmacist makes bail and goes back to work, sweating. You and {renzo} are in it together now, all the way down."
    }
  },

  // ---- Payoff and payback ----
  {
    id: "renzo_the_truth",
    title: "The One Who Tells You",
    tags: ["crew", "favors"],
    when: { flags: { has: ["arc_renzo_done"] }, cast: { renzo: { status: "active", bond: { min: 2 } } } },
    weight: 16,
    cooldown: 14,
    speaker: "renzo",
    background: "bg.bar",
    text: [
      { when: { cast: { renzo: { remembers: "stepped_aside" } } },
        say: "{renzo} has never forgotten {renzo.favor}. Tonight, over the third drink, he tells you who in the crew has been talking about you, and what they said. Acting on it [[brings heat|draws heat|brings the police]]. [[Letting it go|Letting it slide|Letting it pass]] lets the talk go on." },
      "{renzo} is the one person left who tells you the truth. Tonight, over the third drink, he tells you who in the crew has been talking about you, and what they said. Acting on it brings heat. Letting it go lets the talk go on."
    ],
    left: {
      label: "Do something about it.",
      meters: { respect: "+m", heat: "+s", loyalty: "-s" },
      result: "You do something about it on Monday. The man who talked doesn't talk anymore, about you or much else."
    },
    right: {
      label: "Thank him. Let it go.",
      meters: { cash: "-s", loyalty: "+m" },
      result: "You buy the round and the one after. You do nothing about what he told you. You file it, the way you file everything he says."
    }
  },
  {
    id: "renzo_old_friends",
    title: "Old Friends",
    tags: ["crew", "disputes"],
    when: { turn: { min: 14 }, flags: { has: ["arc_renzo_button"] }, cast: { renzo: { status: "active", bond: { max: -2 } } } },
    weight: 40,
    maxPerRun: 1,
    speaker: "renzo",
    background: "bg.booth",
    text: [
      { when: { cast: { renzo: { remembers: "took_his_button" } } },
        say: "{renzo} calls to say let's have dinner, the two of us, like before {renzo.grudge}. He has picked the restaurant. {renzo} never picks. Going could be friendship or a setup. [[Refusing|Saying no|Turning it down]] could be the insult that ends it." },
      "{renzo} calls to say let's have dinner, the two of us, like the old days. He has picked the restaurant, a place out past the airport. {renzo} never picks. Going could be friendship or a setup. Refusing could be the insult that ends it."
    ],
    left: {
      label: "Make an excuse.",
      meters: { loyalty: "-s", respect: "-s" },
      result: "You say your mother is sick. He says to give her his love. He means it, which makes it so much worse."
    },
    right: {
      label: "Go to dinner.",
      meters: { loyalty: "+s", heat: "+s" },
      end: "old_friends",
      result: "You go. He has ordered for both of you, the veal, like when you were nineteen. He keeps checking his watch."
    }
  }
]);
