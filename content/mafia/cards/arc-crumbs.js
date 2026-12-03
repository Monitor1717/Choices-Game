// Crumbs's arc, "The Bakery" (DESIGN.md 11.3). The intros set where you stand. Then
// the short count, the witness, the day he goes away (which opens the captain's
// seat), and the day he comes home. Memories are in cast.js. Flags:
// arc_crumbs_short, arc_crumbs_witness, arc_crumbs_leaned, arc_crumbs_clean,
// arc_crumbs_florida, arc_crumbs_inside, arc_crumbs_home.
Game.pack("mafia").cards([

  {
    id: "crumbs_the_short_count",
    title: "The Short Count",
    arc: "crumbs",
    tags: ["crew", "money"],
    when: { turn: { min: 4 }, rank: { max: "soldier" }, cast: { crumbs: { status: "active" } },
            flags: { lacks: ["arc_crumbs_short"] } },
    weight: 35,
    maxPerRun: 1,
    speaker: "crumbs",
    background: "bg.bakery",
    text: "The [[Dock Road|Tannery Row|Ferry Street]] score came to [[nine|eight|ten]] thousand. Your end, from {crumbs}, is [[six|five|seven]] hundred. He counts it slowly, with [[flour|powdered sugar|cannoli cream]] on his thumb. Thanking him costs you [[the difference|the rest|what's missing]]. Going to the Deacon costs you {crumbs}.",
    left: {
      label: "Accept it. Say thank you.",
      meters: { cash: "-m", loyalty: "+s" },
      set: ["arc_crumbs_short"],
      cast: { crumbs: { bond: 1, remember: "swallowed_short" } },
      result: "You say thank you. {crumbs} pats your face. “Good kid. Patient.” Patience, it turns out, is worth about two thousand dollars a score."
    },
    right: {
      label: "Complain to the Deacon.",
      meters: { cash: "+m", loyalty: "-m" },
      set: ["arc_crumbs_short"],
      cast: { crumbs: { bond: -1, remember: "went_over_head" }, deacon: { bond: 1 } },
      result: "{deacon|cap} hears you out and has the difference sent over. {crumbs} brings it himself. He's very polite about it, and he will be for years."
    }
  },
  {
    id: "crumbs_the_witness",
    title: "The Witness",
    arc: "crumbs",
    tags: ["law", "crew"],
    when: { flags: { has: ["arc_crumbs_short"], lacks: ["arc_crumbs_witness"] }, since: { arc_crumbs_short: { min: 4 } },
            rank: { max: "soldier" }, cast: { crumbs: { status: "active" } } },
    weight: 42,
    maxPerRun: 1,
    speaker: "crumbs",
    slots: { witness: { person: "civilian" } },
    background: "bg.bakery",
    text: [
      { when: { cast: { crumbs: { remembers: "went_over_head" } } },
        say: "A grand jury has dug up an old fire at a laundromat. {witness} saw {crumbs} that night. He asks you to have a word with {witness.him}. Leaning on a witness [[brings heat|draws heat|brings the police]]. Saying no tells {crumbs} what kind of soldier you are." },
      "A grand jury has dug up an old fire at a laundromat. {witness} saw {crumbs} that night, and has a good memory. He asks you to have a word with {witness.him}. A short word."
    ],
    left: {
      label: "Lean on the witness.",
      meters: { heat: "+m", loyalty: "+m" },
      set: ["arc_crumbs_witness", "arc_crumbs_leaned"],
      add: { style_violent: 1 },
      cast: { crumbs: { bond: 1, remember: "leaned_on_witness" } },
      result: "You have a word with {witness.first} in a stairwell. The next week {witness.he} remembers nothing at all, not even the year."
    },
    right: {
      label: "Keep your hands clean.",
      meters: { heat: "-s", loyalty: "-m" },
      set: ["arc_crumbs_witness", "arc_crumbs_clean"],
      cast: { crumbs: { bond: -1, remember: "kept_clean" } },
      result: "You tell him you aren't the man for it. {crumbs} finds somebody else, who isn't the man for it either. {witness.first} testifies in a new coat."
    }
  },

  // ---- He goes away. Either way the captain's seat opens. ----
  {
    id: "crumbs_florida",
    title: "Retired",
    arc: "crumbs",
    tags: ["crew", "rituals"],
    when: { flags: { has: ["arc_crumbs_leaned"], lacks: ["arc_crumbs_florida"] }, since: { arc_crumbs_witness: { min: 4 } },
            rank: "soldier", cast: { crumbs: { status: "active" } } },
    weight: 48,
    maxPerRun: 1,
    speaker: "crumbs",
    background: "bg.bakery",
    text: "The Deacon says {crumbs} made too much noise beating the case, so he's retiring to Florida. He asks who should get the crew. Asking for it looks hungry. Letting him choose means waiting to hear your name.",
    left: {
      label: "Ask for the crew yourself.",
      meters: { respect: "+s", loyalty: "-s" },
      set: ["arc_crumbs_florida", "capo_seat_open"],
      cast: { crumbs: { status: "away" } },
      result: "{crumbs} laughs until he coughs. “At least you asked,” he says. He leaves the espresso machine to the dishwasher."
    },
    right: {
      label: "Let him choose.",
      meters: { respect: "-s", loyalty: "+s" },
      set: ["arc_crumbs_florida", "capo_seat_open"],
      cast: { crumbs: { status: "away", bond: 1, remember: "named_by_him" } },
      result: "He says your name to the Deacon, and you weren't supposed to hear it, and you did. He leaves you the good espresso machine."
    }
  },
  {
    id: "crumbs_inside",
    title: "Kiln County",
    arc: "crumbs",
    tags: ["law", "crew"],
    when: { flags: { has: ["arc_crumbs_clean"], lacks: ["arc_crumbs_inside"] }, since: { arc_crumbs_witness: { min: 4 } },
            rank: "soldier", cast: { crumbs: { status: "active" } } },
    weight: 70,
    maxPerRun: 1,
    speaker: "crumbs",
    background: "bg.precinct",
    text: "{crumbs} gets five years at Kiln County for the laundromat fire. He doesn't look at you once. The crew needs a captain by Monday. Taking his chair wins the crew and loses him. Paying his commissary keeps him, at a price.",
    left: {
      label: "Put money on his books.",
      meters: { cash: "-m", loyalty: "+s" },
      set: ["arc_crumbs_inside", "capo_seat_open"],
      cast: { crumbs: { status: "away", bond: 1 } },
      schedule: [{ card: "crumbs_visitors", in: [6, 12], note: "Crumbs has a long time to think at Kiln County." }],
      result: "You put money on his commissary every month. He never writes to thank you. He does stop telling people you're the reason."
    },
    right: {
      label: "Sit in his chair.",
      meters: { respect: "+m", loyalty: "-m" },
      set: ["arc_crumbs_inside", "capo_seat_open"],
      cast: { crumbs: { status: "away", bond: -1, remember: "took_his_chair" } },
      schedule: [{ card: "crumbs_visitors", in: [6, 12], note: "Crumbs has a long time to think at Kiln County." }],
      result: "You sit in his chair at the bakery on Monday. It's still warm, somehow. Somebody tells him by Wednesday."
    }
  },

  // ---- Kiln County: he can trade you, or come home ----
  {
    id: "crumbs_visitors",
    kind: "scheduled",
    title: "Visitors in Suits",
    tags: ["law", "crew"],
    when: { flags: { has: ["arc_crumbs_inside"], lacks: ["arc_crumbs_home"] }, cast: { crumbs: { status: "away", bond: { max: -1 } } } },
    speaker: "narrator",
    background: "bg.precinct",
    warning: "{renzo} says Crumbs has had visitors at Kiln County. Not family.",
    text: "Word comes out of Kiln County that {crumbs} has had visitors, twice, and neither of them was his sister. He has eighteen months left. Trusting him bets the crew on a cheap man. Silencing him inside [[brings heat|draws heat|brings the police]], and the bakery knows why.",
    left: {
      label: "Trust him to stay quiet.",
      meters: { loyalty: "+s", respect: "-s" },
      end: "trail_of_crumbs",
      result: "You trust him. It's the kind of thing he'd have called you a good kid for."
    },
    right: {
      label: "Have him silenced inside.",
      meters: { heat: "+l", loyalty: "-m" },
      cast: { crumbs: { status: "dead" } },
      add: { style_violent: 1 },
      result: "{crumbs} slips in the shower at Kiln County. The bakery closes for a day. You send the biggest wreath, and everyone notices."
    }
  },
  {
    id: "crumbs_comes_home",
    title: "Home from Kiln County",
    arc: "crumbs",
    tags: ["crew", "disputes"],
    when: { flags: { has: ["arc_crumbs_inside"], lacks: ["arc_crumbs_home"] }, since: { arc_crumbs_inside: { min: 16 } },
            cast: { crumbs: { status: "away" } } },
    weight: 48,
    maxPerRun: 1,
    speaker: "narrator",
    background: "bg.bakery",
    text: [
      { when: { cast: { crumbs: { remembers: "took_his_chair" } } },
        say: "{crumbs} is home, thinner, in an old suit. He stands next to his old chair at the bakery, where you're sitting. Half the crew stands up. Keeping the chair splits the crew. Giving him men makes him a captain under you, for now." },
      "{crumbs} is home, thinner, in an old suit. He sits at the counter of his old bakery and orders a coffee, and he wants his crew back. Some of it would go."
    ],
    left: {
      label: "Refuse. The crew is yours.",
      meters: { respect: "+m", loyalty: "-m" },
      set: ["arc_crumbs_home"],
      cast: { crumbs: { status: "active", bond: -1 } },
      result: "{crumbs} finishes his coffee and leaves a quarter. By spring, three of your men are eating lunch at his table."
    },
    right: {
      label: "Give him a crew.",
      meters: { respect: "-m", loyalty: "+s" },
      set: ["arc_crumbs_home"],
      cast: { crumbs: { status: "active", bond: 1 } },
      result: "You give him four men and the Tuesday game. He takes them without a word, and sends you a tray of sfogliatelle every Sunday."
    }
  },
  {
    id: "crumbs_the_old_hand",
    title: "The Old Hand",
    tags: ["crew", "disputes"],
    when: { flags: { has: ["arc_crumbs_home"] }, cast: { crumbs: { status: "active", bond: { max: -1 } } } },
    weight: 16,
    cooldown: 10,
    speaker: "crumbs",
    background: "bg.bakery",
    text: "{crumbs} tells your crew how generous captains were in his day. Two earners are late with their envelopes, and both had lunch at the bakery. An example [[brings heat|draws heat|brings the police]]. [[Letting it go|Letting it slide|Letting it pass]] pays for his lunches.",
    left: {
      label: "Make an example.",
      meters: { respect: "+m", heat: "+s", loyalty: "-s" },
      cast: { crumbs: { bond: -1 } },
      result: "You make an example of the later of the two earners. {crumbs} sends a get well card, signed by the whole bakery."
    },
    right: {
      label: "Let the late envelopes go.",
      meters: { cash: "-m", loyalty: "+s" },
      result: "You let it ride. The envelopes come in late and a little light, and {crumbs} gets fat on the difference, which he'd call fair."
    }
  }
]);
