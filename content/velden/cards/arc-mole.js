// Arc: the mole hunt (DESIGN.md 24.5). Rupert Ashgrove runs counterintelligence and wants
// help finding the Service's leak. Join him and the trail leads back to him; stay out and
// you become his best suspect. Four endings: The Man Who Was Right, The Open Door,
// Your Own Side, The Wrong Man.
// Counters: mh_leads (what you have on the mole), mh_heat (what the hunt has on you).
// The suspect road runs the questions, the drawer, then the verdict.
Game.pack("velden").cards([

  // ---- The invitation ----
  {
    id: "mh_the_invitation",
    title: "The Hunt",
    arc: "mole",
    tags: ["mole", "service"],
    when: { rank: { min: "case_officer" }, turn: { min: 12 }, flags: { lacks: ["mh_open"] } },
    weight: 8,
    maxPerRun: 1,
    speaker: "ashgrove",
    slots: { secret: { pool: "secret" } },
    background: "bg.quay",
    text: "{ashgrove} has a mole to find: someone keeps handing {secret} to the East, [[three|four|five]] times in [[a year|two winters|eighteen months]]. Joining his hunt puts your friends in his files. Staying out makes you his suspect.",
    left: {
      label: "Join the hunt.",
      meters: { trust: "+m", assets: "-s" },
      set: ["mh_open", "mh_hunter"],
      cast: { ashgrove: { bond: 1 } },
      result: "He gives you a key to a room with no window and a box of files. “Read everything,” he says. “Trust nobody. Present company especially.”"
    },
    right: {
      label: "Stay out of it.",
      meters: { reputation: "+s", trust: "-m" },
      set: ["mh_open"],
      add: { mh_heat: 1 },
      cast: { ashgrove: { bond: -1 } },
      result: "“Of course,” {ashgrove} says. The next morning your name is on a list in his office, typed in the middle, where lists hide things."
    }
  },
  {
    id: "mh_the_reporter",
    title: "Half a Name",
    arc: "mole",
    tags: ["mole", "press"],
    when: { flags: { has: ["mh_open"] }, since: { mh_open: { min: 1 } } },
    weight: 8,
    maxPerRun: 1,
    speaker: "lotte",
    slots: { spot: { pool: "spot" } },
    background: "bg.cafe",
    text: "{lotte} sits down beside you at {spot}, sure there's a mole, with [[a name|half a name|a photograph]] from [[a typist|a driver|a widow]]. Trading what you know costs the Service's trust. Turning her away leaves her guessing, in print.",
    left: {
      label: "Trade what you know.",
      meters: { reputation: "+s", trust: "-m" },
      add: { mh_leads: 1 },
      cast: { lotte: { bond: 1 } },
      result: "She gives you what she has: a cipher clerk who drinks with {ashgrove}. You give her nothing printable. She prints a little anyway, very carefully."
    },
    right: {
      label: "Tell her to drop it.",
      meters: { trust: "+s", suspicion: "+s" },
      cast: { lotte: { bond: -1 } },
      result: "She doesn't. Her next piece says the Service is hunting a mole and can't find its own shoes. The Directorate reads it too."
    }
  },

  // ---- The hunter ----
  {
    id: "mh_the_pattern",
    title: "The Holidays",
    arc: "mole",
    tags: ["mole", "registry"],
    when: { flags: { has: ["mh_hunter"] }, since: { mh_open: { min: 2 } } },
    weight: 60,
    maxPerRun: 1,
    speaker: "narrator",
    slots: { east: { pool: "east" } },
    background: "bg.office",
    text: "In {ashgrove}'s own files the losses on {east} stop whenever he's on leave: [[Easter|August|a fortnight in March]], [[twice|three years running|every time]]. Telling the Chief accuses your boss. Watching longer gives the mole another season.",
    left: {
      label: "Take it to the Chief.",
      meters: { reputation: "+m", trust: "-m" },
      add: { mh_leads: 1 },
      cast: { haldane: { bond: 1 } },
      result: "{haldane} reads it twice and locks it in a drawer. “Bring me something,” he says, “that I can't lock in a drawer.”"
    },
    right: {
      label: "Keep watching him.",
      meters: { assets: "-m", suspicion: "+s" },
      add: { mh_leads: 1 },
      result: "You keep watching. In April a source on {east} stops answering, the week {ashgrove} comes back from a very relaxing holiday."
    }
  },
  {
    id: "mh_the_bait",
    title: "Copy Four",
    arc: "mole",
    tags: ["mole", "tradecraft"],
    when: { flags: { has: ["mh_hunter"] }, count: { mh_leads: { min: 1 } } },
    weight: 60,
    maxPerRun: 1,
    speaker: "narrator",
    slots: { secret: { pool: "secret" } },
    background: "bg.office",
    text: "You could type the next report on {secret} with a different [[date|typo|number]] in each copy, and see which one the East repeats. The bait burns [[a real source|a month of work|an honest report]]. Skipping it gives the mole a free season.",
    left: {
      label: "Bait every copy.",
      meters: { assets: "-m", reputation: "+s" },
      add: { mh_leads: 2 },
      result: "Five weeks later a Directorate cable quotes the planted slip from copy four. Copy four went to {ashgrove}'s desk, and nowhere else."
    },
    right: {
      label: "Send it out clean.",
      meters: { assets: "-s", suspicion: "-s" },
      result: "The report goes out clean and arrives, somewhere, clean. A source in the East is picked up a month later. Nobody can say how."
    }
  },
  {
    id: "mh_the_club",
    title: "The Club",
    arc: "mole",
    tags: ["mole", "service"],
    when: { rank: { min: "head_of_section" }, flags: { has: ["mh_hunter"] }, count: { mh_leads: { min: 3 } } },
    weight: 90,
    maxPerRun: 1,
    speaker: "ashgrove",
    slots: { spot: { pool: "spot" } },
    background: "bg.night",
    text: "Copy four, the holidays, the cipher clerk: it's {ashgrove}. He meets you at {spot}, [[already knowing|half guessing|smiling]], with [[a drink|a cigarette|his car keys]]. Handing him in ends the hunt in triumph. A night's start lets him run, and costs you everything.",
    left: {
      label: "Hand him to the Chief.",
      meters: { reputation: "+l", trust: "+m" },
      end: "the_man_who_was_right",
      cast: { ashgrove: { remember: "watched_him" } },
      result: "You make one telephone call. {ashgrove} finishes his drink while they come up the stairs, and tips the waiter."
    },
    right: {
      label: "Give him a night's start.",
      meters: { trust: "-l", suspicion: "-m" },
      end: "the_open_door",
      cast: { ashgrove: { remember: "vouched_for_him" } },
      result: "You look at your watch and say you'll make the call at nine. He thanks you, the way a man thanks the person holding a door."
    }
  },

  // ---- The suspect ----
  {
    id: "mh_the_questions",
    title: "The Fourth Floor",
    arc: "mole",
    tags: ["mole", "service"],
    when: { count: { mh_heat: { min: 1 } }, since: { mh_open: { min: 2 } }, flags: { lacks: ["mh_questioned", "mh_cleared"] } },
    weight: 60,
    maxPerRun: 1,
    speaker: "ashgrove",
    slots: { spot: { pool: "spot" } },
    background: "bg.office",
    text: "{ashgrove}'s men want you on the [[fourth|top|third]] floor for [[an afternoon|three days|a week]], about every meeting you ever held at {spot}. Answering everything costs your sources their cover, and may clear you. Refusing makes you a better suspect.",
    left: {
      label: "Answer everything.",
      meters: { assets: "-m", trust: "+m" },
      set: ["mh_cleared"],
      result: "You give them every name and every bench. They thank you and close the file. Two of your sources stop coming, because someone was very careful near them."
    },
    right: {
      label: "Demand to see the Chief.",
      meters: { trust: "-m", reputation: "+s" },
      set: ["mh_questioned"],
      add: { mh_heat: 1 },
      result: "{haldane} sends a note saying he has every confidence in you. It's read aloud in the interview room, and the questions start again, slower."
    }
  },
  {
    id: "mh_the_drawer",
    title: "The Drawer",
    arc: "mole",
    tags: ["mole", "tradecraft"],
    when: { flags: { has: ["mh_questioned"], lacks: ["mh_drawer"] }, since: { mh_questioned: { min: 1 } } },
    weight: 60,
    maxPerRun: 1,
    speaker: "narrator",
    slots: { secret: { pool: "secret" } },
    background: "bg.office",
    text: "A roll of microfilm of {secret} turns up in your desk, under [[the stapler|a birthday card|your spare tie]]. You didn't put it there. Reporting it hands {ashgrove} evidence. Burning it is a crime if [[anyone|the cleaner|the night guard]] saw.",
    left: {
      label: "Report the film.",
      meters: { trust: "-m", reputation: "+s" },
      set: ["mh_drawer"],
      add: { mh_heat: 1 },
      result: "You carry it to {ashgrove} yourself. He labels it, thanks you, and asks how long it had been in your drawer. You don't know. That's the trouble."
    },
    right: {
      label: "Burn it in the sink.",
      meters: { suspicion: "+s", trust: "+s" },
      set: ["mh_drawer"],
      add: { mh_heat: 1 },
      result: "It burns blue and smells of vinegar. In the morning the new cleaner asks if something was on fire. She writes your answer down."
    }
  },
  {
    id: "mh_the_verdict",
    title: "The Case Against You",
    arc: "mole",
    tags: ["mole", "service"],
    when: { rank: { min: "head_of_section" }, flags: { has: ["mh_drawer"] }, since: { mh_drawer: { min: 1 } } },
    weight: 90,
    maxPerRun: 1,
    speaker: "ashgrove",
    slots: { spot: { pool: "spot" } },
    background: "bg.ministry",
    text: "{ashgrove} lays out his case: the drawer, the meetings at {spot}, the [[holidays|missing pages|silences]]. It's [[beautifully|very|carefully]] made. Calling him its maker accuses the hunter. Accepting it keeps you out of prison, and out of the Service.",
    left: {
      label: "Accuse him of the frame.",
      meters: { trust: "-l", reputation: "+m" },
      end: "your_own_side",
      cast: { ashgrove: { remember: "watched_him" } },
      result: "You say it in front of {haldane}. {ashgrove} looks sorry for you. Two men from Security are already standing at the door."
    },
    right: {
      label: "Accept a quiet retirement.",
      meters: { trust: "-m", suspicion: "-m" },
      end: "the_wrong_man",
      result: "You sign where they point. {ashgrove} shakes your hand at the lift and says it could have happened to anyone. It didn't. It happened to you."
    }
  }
]);
