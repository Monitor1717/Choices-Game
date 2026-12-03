// The Volunteer's own cards. Clipboards, believing in something, and the payroll
// with names on it that never come to work. Three of them form the arc that can
// end in The Whistle.
Game.pack("cityhall").cards([

  // ---- Arc: The Whistle ----
  {
    id: "vol_the_payroll",
    title: "Names",
    arc: "vol_whistle",
    tags: ["money", "precinct"],
    when: { origin: "volunteer", turn: { min: 5 } },
    weight: 50,
    maxPerRun: 1,
    speaker: "teddy",
    background: "bg.office",
    text: "On the bus you read the timesheets {teddy} sent: [[six|four|seven]] strangers, and a man you helped bury in March. Delivering [[risks scandal|invites scandal|risks a scandal]]. Asking Teddy [[costs Club favor|costs you Club favor|costs Club goodwill]].",
    left: {
      label: "Deliver the timesheets.",
      meters: { party: "+m", scandal: "+s" },
      set: ["vol_saw_payroll", "vol_signed"],
      result: "You deliver them. The clerk stamps them without reading them, the way {teddy} said she would. You remember the names anyway."
    },
    right: {
      label: "Ask Teddy about the names.",
      meters: { party: "-m", approval: "+s" },
      set: ["vol_saw_payroll"],
      cast: { teddy: { bond: -1 } },
      result: "{teddy} looks at you for a long time. “Those are people who helped,” he says. “Helping is a job too.”"
    }
  },
  {
    id: "vol_delia_calls",
    title: "A Reporter",
    arc: "vol_whistle",
    tags: ["press"],
    when: { origin: "volunteer", flags: { has: ["vol_saw_payroll"] }, since: { vol_saw_payroll: { min: 2 } } },
    weight: 50,
    maxPerRun: 1,
    speaker: "delia",
    background: "bg.diner",
    text: [
      { when: { flags: { has: ["vol_signed"] } },
        say: "{delia} buys you a coffee you did not ask for. She is working on a story about the water department, and someone told her you carry the Ninth Ward's timesheets. Do you read them? Playing dumb costs votes. Telling her risks scandal." },
      "{delia} buys you a coffee you did not ask for. She is working on a story about the water department, and she has heard you asked a question about it. She wants to hear it. Playing dumb costs votes. Telling her risks scandal."
    ],
    left: {
      label: "Say you only carry them.",
      meters: { party: "+s", approval: "-s" },
      result: "“Sure,” {delia} says, and pays for both coffees. She leaves her card on the table anyway."
    },
    right: {
      label: "Tell her what you saw.",
      meters: { scandal: "+m", party: "-m" },
      set: ["vol_told_delia"],
      cast: { delia: { bond: 1 } },
      result: "You tell her, off the record. She writes nothing down. She does not need to. She hands you her card and says to call her if anything changes."
    }
  },
  {
    id: "vol_the_list",
    title: "The List",
    arc: "vol_whistle",
    tags: ["press", "law"],
    when: { origin: "volunteer", flags: { has: ["vol_told_delia"] }, since: { vol_told_delia: { min: 2 } } },
    weight: 60,
    maxPerRun: 1,
    speaker: "delia",
    background: "bg.newsroom",
    text: "{delia} has everything but proof, and you have a timesheet copy in a closet shoebox. Giving it costs the Club entirely. Keeping it closed [[costs votes|costs you votes|costs some votes]].",
    left: {
      label: "Give her the timesheets.",
      meters: { party: "-l", scandal: "+m" },
      end: "the_whistle",
      result: "You meet her in a parking garage, which feels silly until you are doing it."
    },
    right: {
      label: "Keep the shoebox closed.",
      meters: { party: "+m", approval: "-m" },
      cast: { delia: { bond: -1 } },
      result: "You tell {delia} you have nothing. She does not believe you. Neither does the shoebox."
    }
  },

  // ---- The Volunteer's other cards ----
  {
    id: "vol_the_coffee",
    title: "Coffee",
    tags: ["club"],
    when: { origin: "volunteer", rank: "volunteer" },
    weight: 30,
    maxPerRun: 1,
    speaker: "narrator",
    slots: { pol: { person: "pol" } },
    background: "bg.club",
    text: "You have made coffee at the Club every Tuesday for [[two months|ten weeks|three months]]. Today {pol}, a ward boss from across the river, offers you a job that pays better. Staying costs you the raise. Asking costs {teddy}'s favor.",
    left: {
      label: "Stay with Teddy.",
      meters: { party: "+m", chest: "-s" },
      cast: { teddy: { bond: 1 } },
      result: "{teddy} hears about it by lunch. He does not say anything. He starts bringing the doughnuts himself."
    },
    right: {
      label: "Ask what it pays.",
      meters: { chest: "+m", party: "-s" },
      result: "It pays better, {pol.first} says, and in cash. You say you will think about it. The Club hears that you are thinking."
    }
  },
  {
    id: "vol_the_letter",
    title: "A Letter",
    tags: ["home"],
    when: { origin: "volunteer", turn: { min: 7 } },
    weight: 20,
    maxPerRun: 1,
    speaker: "narrator",
    background: "bg.home",
    text: "A law school you applied to before you met {teddy} has written back. They would be pleased to have you in the fall. Holding your place costs a deposit, and {teddy} will hear. The drawer costs you the other life.",
    left: {
      label: "Put it in a drawer.",
      meters: { party: "+m", approval: "-s" },
      result: "You put it in the drawer with your diploma. On bad days you open the drawer and look at both of them."
    },
    right: {
      label: "Ask them to hold your place.",
      meters: { chest: "-s", party: "-s" },
      result: "You send them a deposit you cannot afford, for a place you might not take. It feels like the first decision that is entirely yours."
    }
  }
]);
