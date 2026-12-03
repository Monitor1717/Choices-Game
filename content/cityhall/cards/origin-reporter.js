// The Reporter's own cards. Notebooks, old sources, and the book everybody at City
// Hall is afraid you will write. Three of them form the arc that can end in
// The Memoir.
Game.pack("cityhall").cards([

  // ---- Arc: The Memoir ----
  {
    id: "rep_the_notebooks",
    title: "Notebooks",
    arc: "rep_memoir",
    tags: ["press", "home"],
    when: { origin: "reporter", turn: { min: 4 } },
    weight: 50,
    maxPerRun: 1,
    speaker: "narrator",
    background: "bg.home",
    text: "You still write everything down at night: who said what at the Club, who paid for lunch, who cried at a funeral. If the Club learns the notebooks exist, it costs Club favor and risks scandal. Burning them costs the only honest record.",
    left: {
      label: "Keep writing.",
      meters: { party: "-m", scandal: "+s" },
      set: ["rep_notes"],
      result: "You keep writing. It helps you sleep. It would not help anyone at the Club sleep, if they knew."
    },
    right: {
      label: "Burn the notebooks.",
      meters: { party: "+m", approval: "-s", scandal: "-s" },
      result: "You burn them in the backyard grill one by one. It takes all afternoon. You remember most of it anyway."
    }
  },
  {
    id: "rep_the_publisher",
    title: "An Offer",
    arc: "rep_memoir",
    tags: ["press", "money"],
    when: { origin: "reporter", flags: { has: ["rep_notes"] }, since: { rep_notes: { min: 4 } } },
    weight: 50,
    maxPerRun: 1,
    speaker: "narrator",
    background: "bg.diner",
    text: "An editor from a publishing house in New York has heard, from somebody at the Ledger, that you are keeping notebooks. She would like to buy the book they will turn into. She names a number bigger than your house.",
    left: {
      label: "Sign the contract.",
      meters: { chest: "+l", party: "-m" },
      set: ["rep_signed"],
      result: "You sign it at the diner. The advance clears on Tuesday. You tell nobody, which in Port Calder means three people know by Thursday."
    },
    right: {
      label: "Say you're not done yet.",
      meters: { chest: "-s", approval: "+s" },
      result: "She gives you her card and says the offer will be there when you are done. You put the card in a notebook."
    }
  },
  {
    id: "rep_the_manuscript",
    title: "The Manuscript",
    arc: "rep_memoir",
    tags: ["press", "club"],
    when: { origin: "reporter", flags: { has: ["rep_signed"] }, since: { rep_signed: { min: 3 } } },
    weight: 60,
    maxPerRun: 1,
    speaker: "narrator",
    background: "bg.home",
    text: "Your manuscript is done: four hundred pages naming every man above the bakery, due Friday. The Club doesn't know. Sending it costs the Club entirely. Returning the advance costs a fortune.",
    left: {
      label: "Send it in.",
      meters: { party: "-l", scandal: "+m" },
      end: "the_memoir",
      result: "You mail it on Thursday, from the post office across from City Hall, so you can watch the building while you do."
    },
    right: {
      label: "Give back the advance.",
      meters: { chest: "-l", party: "+s" },
      result: "You return every dollar. The manuscript goes into the closet, with the notebooks. Now and then, late, you read a chapter."
    }
  },

  // ---- The Reporter's other cards ----
  {
    id: "rep_the_old_source",
    title: "A Source",
    tags: ["press", "money"],
    when: { origin: "reporter", cast: { ada: { status: "active" } } },
    weight: 25,
    maxPerRun: 1,
    speaker: "ada",
    background: "bg.office",
    text: "{ada}, your old source, has found [[forty|twenty-six|thirty-one]] payroll names in your ward that nobody's met. Asking her to wait [[risks scandal|invites scandal|risks a scandal]]. Cleaning it up [[costs Club favor|costs you Club favor|costs Club goodwill]].",
    left: {
      label: "Ask her to wait a year.",
      meters: { party: "+m", scandal: "+s" },
      cast: { ada: { bond: -1, remember: "ghost_names" } },
      result: "{ada} writes down the date you asked. She has a very good memory, and a very good filing system."
    },
    right: {
      label: "Help her clean it up.",
      meters: { party: "-m", scandal: "-s" },
      cast: { ada: { bond: 1 } },
      result: "The names come off the payroll by the end of the month. {ada} says it is nice to work with someone who reads."
    }
  },
  {
    id: "rep_the_quiet_beat",
    title: "Nobody Calls",
    tags: ["press", "home"],
    when: { origin: "reporter", meters: { scandal: { max: 35 } }, turn: { min: 6 } },
    weight: 40,
    cooldown: 10,
    speaker: "narrator",
    background: "bg.newsroom",
    text: "The newsroom stopped calling. A [[kid from the suburbs|sports writer|night editor]] has your desk. For a reporter, silence is loud. Enjoying it [[costs Club favor|costs you Club favor|costs Club goodwill]]. Calling your editor invites scandal.",
    left: {
      label: "Enjoy the quiet.",
      meters: { scandal: "-m", party: "-s" },
      result: "You read the paper without looking for your name. It is not there. It is not there for a long time."
    },
    right: {
      label: "Call your old editor.",
      meters: { scandal: "+m", chest: "-s" },
      result: "Your old editor buys you a drink and asks what you are up to. By the second drink you have told him three things you should not have."
    }
  },
  {
    id: "rep_the_last_paragraph",
    title: "The Last Paragraph",
    tags: ["press", "home"],
    when: { origin: "reporter", meters: { scandal: { max: 20 } } },
    weight: 60,
    cooldown: 8,
    speaker: "narrator",
    background: "bg.newsroom",
    text: "A piece on reporters turned politicians puts you in the last paragraph, misspelled. The [[copy desk|city desk|night desk]] offers a correction. Letting it go [[costs Club favor|costs you Club favor|costs Club goodwill]]. A correction invites scandal.",
    left: {
      label: "Clip it and let it go.",
      meters: { scandal: "-l", party: "-s" },
      result: "You clip the piece and put it in a drawer. Nobody else clips it. By spring, nobody misspells your name, because nobody writes it."
    },
    right: {
      label: "Ask for a correction.",
      meters: { scandal: "+m", party: "-s" },
      result: "The correction runs on page two, bigger than the piece. Your old colleague says it is the most anyone has read about you in a year."
    }
  },

  // ---- The late years ----
  {
    id: "rep_the_obituary",
    title: "The File Obituary",
    tags: ["press"],
    when: { origin: "reporter", age: { min: 60 } },
    weight: 60,
    cooldown: 14,
    speaker: "narrator",
    background: "bg.newsroom",
    text: "Your old paper asks you, as a courtesy, to read the obituary it keeps on file for you. It is long and fair, with one paragraph you would cut. Cutting it costs a favor from the Club. Leaving it costs you votes.",
    left: {
      label: "Have the Club get it cut.",
      meters: { party: "-l", approval: "+s" },
      result: "The paragraph goes. The Chairman mentions it twice that winter, in passing, the way he mentions anything he expects to be paid for."
    },
    right: {
      label: "Leave the paragraph in.",
      meters: { approval: "-l", party: "+s" },
      result: "Somebody at the paper reads it aloud at a bar. By spring the paragraph is a story, and the story is about you."
    }
  },
  {
    id: "rep_the_last_edition",
    title: "The Last Edition",
    tags: ["press"],
    when: { origin: "reporter", age: { min: 64 } },
    weight: 60,
    cooldown: 14,
    speaker: "narrator",
    background: "bg.newsroom",
    text: "Your old newsroom is closing, and they want you to speak at the party for the last edition. Going costs you a night the Club wanted. Staying away costs you the reporters, who still cover you.",
    left: {
      label: "Speak at the last edition.",
      meters: { party: "-l", scandal: "+s" },
      result: "You speak for twenty minutes and tell one story you should not have. Every reporter in the room writes it down."
    },
    right: {
      label: "Send a statement instead.",
      meters: { approval: "-l", party: "+s" },
      result: "Your statement is read aloud between two toasts. Nobody claps. The next week, the coverage gets colder."
    }
  }
]);
