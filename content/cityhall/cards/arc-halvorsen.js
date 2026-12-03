// Arc: the federal case (DESIGN.md 23.5 and 7.3). Assistant U.S. Attorney Ruth
// Halvorsen is patient, polite, and the cooperation route. A subpoena, a photograph,
// the offer; then either a long war with her that can end in contempt or in her giving
// up, or a life of feeding her that ends in Found Out, Government Witness, or
// Indicted Anyway.
// Counters: hal_trust (what she has from you), hal_risk (how close the Club is),
// hal_stalls (how long you have been giving her nothing), hal_lies (what you told the
// grand jury).
Game.pack("cityhall").cards([

  // ---- First contact ----
  {
    id: "hal_the_subpoena",
    title: "A Subpoena",
    arc: "halvorsen",
    tags: ["law"],
    when: { rank: { min: "captain" }, turn: { min: 6 }, cast: { halvorsen: { status: "absent" } } },
    weight: 40,
    maxPerRun: 1,
    speaker: "halvorsen",
    background: "bg.office",
    text: "A woman in a gray coat waits with a subpoena for your [[precinct books|campaign files|petty cash records]]: {halvorsen}, federal. “It's nothing yet.” Losing the files [[risks scandal|invites scandal|risks a scandal]] and votes. Handing them over [[costs Club favor|costs you Club favor|costs Club goodwill]].",
    left: {
      label: "Say the files were lost.",
      meters: { scandal: "+m", party: "+m", approval: "-m" },
      set: ["hal_open", "hal_cold"],
      cast: { halvorsen: { status: "active", bond: -1 } },
      result: "“Lost,” she repeats, and writes it down. “I'll make a note to find them.” She leaves her card on the desk, face up."
    },
    right: {
      label: "Hand over the files.",
      meters: { scandal: "+m", party: "-m" },
      set: ["hal_open"],
      cast: { halvorsen: { status: "active" } },
      result: "She signs for every box and thanks you by name. The Club hears about the boxes before she reaches the elevator."
    }
  },
  {
    id: "hal_the_photo",
    title: "The Bakery",
    arc: "halvorsen",
    tags: ["law", "club"],
    when: { flags: { has: ["hal_open"], lacks: ["hal_photo"] } },
    weight: 50,
    maxPerRun: 1,
    speaker: "halvorsen",
    background: "bg.street",
    text: [
      { when: { flags: { has: ["hal_cold"] } },
        say: "{halvorsen} takes the other end of your bench [[outside the courthouse|at the bus stop|in Kerrigan Park]]. She found your lost files behind the bakery, and a photo: you, leaving it, with an envelope. Asking what she wants costs Club favor. A cover story risks scandal." },
      "{halvorsen} takes the other end of your bench [[outside the courthouse|at the bus stop|in Kerrigan Park]] and shows you a photograph: you, coming out of the bakery, with an envelope. “You're the forty-first.” Asking what she wants costs Club favor. A cover story risks scandal."
    ],
    left: {
      label: "Ask what she wants.",
      meters: { scandal: "+s", party: "-m" },
      set: ["hal_photo"],
      result: "“Everything, eventually,” she says. “Today, nothing.” She gets on the bus without paying, and the driver lets her."
    },
    right: {
      label: "Say it was a birthday card.",
      meters: { scandal: "+m", party: "+s" },
      set: ["hal_photo"],
      result: "“Happy birthday,” she says, and puts the photograph back in her coat. She has a second copy in the other pocket."
    }
  },
  {
    id: "hal_the_squeeze",
    title: "The Squeeze",
    arc: "halvorsen",
    tags: ["law", "favors"],
    when: { flags: { has: ["hal_photo"], lacks: ["hal_gave", "hal_contact", "hal_war"] } },
    weight: 50,
    maxPerRun: 1,
    speaker: "halvorsen",
    slots: { staffer: { person: "staffer" } },
    background: "bg.court",
    text: "{halvorsen} has {staffer}, your [[driver|scheduler|nephew's friend]], at the federal building over a [[ghost payroll check|car the city paid for|second city salary]]. Giving her a name costs Club favor. A lawyer costs money, and leaves the case open.",
    left: {
      label: "Give her something small.",
      meters: { scandal: "-m", party: "-m", chest: "+s" },
      set: ["hal_gave"],
      result: "You give her a contractor who was going to be indicted anyway. {staffer} is home for dinner and never asks how."
    },
    right: {
      label: "Hire {staffer.him} a lawyer.",
      meters: { chest: "-m", scandal: "+s" },
      set: ["hal_gave"],
      result: "{staffer} pleads to a fine and a lecture. {halvorsen} sends you a note congratulating you on your choice of counsel."
    }
  },
  {
    id: "hal_the_offer",
    title: "The Offer",
    arc: "halvorsen",
    tags: ["law", "club"],
    when: { flags: { has: ["hal_gave"], lacks: ["hal_contact", "hal_war"] } },
    weight: 60,
    maxPerRun: 1,
    speaker: "halvorsen",
    background: "bg.night",
    text: "{halvorsen} walks the river with you [[after a council meeting|at midnight|in the rain]]. Help her, and plead to [[one count|a misdemeanor|nothing much]]. Or she builds a case alone. No [[risks scandal|invites scandal|risks a scandal]]. Yes [[costs Club favor|costs you Club favor|costs Club goodwill]], forever.",
    left: {
      label: "Tell her no.",
      meters: { party: "+m", scandal: "+s" },
      set: ["hal_war"],
      result: "“All right,” she says, as if you had told her the time. She turns up her collar and walks the other way."
    },
    right: {
      label: "Say yes.",
      meters: { scandal: "-l", party: "-m" },
      set: ["hal_contact"],
      add: { hal_trust: 1 },
      result: "She gives you a phone number that rings in an empty office. “You'll hate this,” she says. “Everybody does. Then they're glad.”"
    }
  },

  // ---- The war ----
  {
    id: "hal_the_grand_jury",
    title: "The Grand Jury",
    arc: "halvorsen",
    tags: ["law"],
    when: { flags: { has: ["hal_war"] } },
    weight: 35,
    maxPerRun: 1,
    speaker: "halvorsen",
    background: "bg.court",
    text: "Twenty-three citizens in folding chairs. {halvorsen} asks whether you've carried money from the bakery to [[a contractor|a judge|an alderman]]. Denying it under oath [[risks scandal|invites scandal|risks a scandal]]. The Fifth [[costs votes|costs you votes|costs some votes]].",
    left: {
      label: "Say you never have.",
      meters: { scandal: "+m", party: "+m" },
      add: { hal_lies: 1 },
      result: "You say no, clearly, under oath. {halvorsen} thanks you. She has a photograph in her folder that she does not take out."
    },
    right: {
      label: "Take the Fifth.",
      meters: { approval: "-m", party: "+s", scandal: "-s" },
      result: "You take the Fifth [[nineteen|twenty-six|thirty]] times. The jurors write something down each time. One of them counts out loud."
    }
  },
  {
    id: "hal_the_raid",
    title: "Boxes on the Sidewalk",
    arc: "halvorsen",
    tags: ["law", "club"],
    when: { flags: { has: ["hal_war"] }, turn: { min: 9 } },
    weight: 30,
    maxPerRun: 1,
    speaker: "narrator",
    background: "bg.club",
    text: "Agents carry boxes out of the Fifth Street Club at [[six in the morning|noon|the lunch rush]], cameras across the street. {kubiak|cap} watches every box. Standing with him [[risks scandal|invites scandal|risks a scandal]]. Staying home [[costs Club favor|costs you Club favor|costs Club goodwill]].",
    left: {
      label: "Stand next to the Chairman.",
      meters: { party: "+m", scandal: "+s" },
      result: "You stand with {kubiak} on the sidewalk for two hours. It is on every station. He does not thank you, which is how you know he noticed."
    },
    right: {
      label: "Stay home today.",
      meters: { scandal: "-s", party: "-m" },
      result: "You watch it on television in your kitchen. The Club watches who is not on the sidewalk."
    }
  },
  {
    id: "hal_contempt",
    title: "One More Question",
    arc: "halvorsen",
    tags: ["law"],
    when: { flags: { has: ["hal_war"] }, count: { hal_lies: { min: 1 } }, meters: { scandal: { min: 55 } } },
    weight: 50,
    maxPerRun: 1,
    speaker: "halvorsen",
    background: "bg.court",
    text: "The grand jury calls you back. {halvorsen} has the bakery photo enlarged on an easel and asks again. You're still under oath. Refusing brings a big scandal. Correcting your testimony costs the Club.",
    left: {
      label: "Refuse to answer.",
      meters: { party: "+m", scandal: "+l" },
      end: "contempt_of_court",
      result: "You refuse. The judge asks twice more. Then the marshal stands up."
    },
    right: {
      label: "Correct your testimony.",
      meters: { scandal: "-m", party: "-l" },
      result: "You correct it. One sentence. {halvorsen} nods once. Upstairs above the bakery, they will know which sentence by dinner."
    }
  },
  {
    id: "hal_outlasted",
    title: "A Transfer",
    arc: "halvorsen",
    tags: ["law", "press"],
    when: { flags: { has: ["hal_war"] }, since: { hal_war: { min: 11 } }, meters: { scandal: { max: 50 } } },
    weight: 40,
    maxPerRun: 1,
    speaker: "delia",
    background: "bg.newsroom",
    text: "{delia} says {halvorsen} was promoted to Washington, her case handed to a stranger. Any comment? No comment [[costs votes|costs you votes|costs some votes]]. Wishing her well [[costs Club favor|costs you Club favor|costs Club goodwill]].",
    left: {
      label: "Say no comment.",
      meters: { party: "+m", approval: "-m" },
      cast: { halvorsen: { status: "absent" } },
      result: "The new man closes the case in a month. Upstairs above the bakery, someone opens a bottle that has waited four years."
    },
    right: {
      label: "Wish her well, on the record.",
      meters: { approval: "+m", party: "-s" },
      cast: { halvorsen: { status: "absent" } },
      result: "It runs as the last line of the story. A week later a card comes from Washington: “Not finished,” it says. “Just busy.”"
    }
  },

  // ---- Cooperation ----
  {
    id: "hal_coop_the_payroll",
    title: "Copies",
    arc: "halvorsen",
    tags: ["law", "money"],
    when: { flags: { has: ["hal_contact"] } },
    weight: 30,
    maxPerRun: 1,
    speaker: "halvorsen",
    background: "bg.office",
    text: "{halvorsen} wants the real [[Ninth Ward|street department|water department]] payroll from {ada}, who keeps it in [[a locked drawer|her briefcase|a safe]] and notices everything. Copying [[costs Club favor|costs you Club favor|costs Club goodwill]] if caught. Stalling [[risks scandal|invites scandal|risks a scandal]].",
    left: {
      label: "Copy the pages.",
      meters: { scandal: "-m", party: "-m" },
      add: { hal_trust: 1, hal_risk: 1 },
      result: "You copy [[twelve|forty|twenty]] pages after hours, and put every one back. On Monday {ada} straightens the folders in the drawer, which were already straight."
    },
    right: {
      label: "Stall {halvorsen}.",
      meters: { party: "+s", scandal: "+m" },
      add: { hal_stalls: 1 },
      result: "You tell {halvorsen} the drawer is locked. She says locks are a matter of patience, and makes a note of how much of hers you have used."
    }
  },
  {
    id: "hal_coop_feed_a_rival",
    title: "Someone Else's Ward",
    arc: "halvorsen",
    tags: ["law", "rivals"],
    when: { flags: { has: ["hal_contact"] } },
    weight: 30,
    maxPerRun: 1,
    speaker: "halvorsen",
    slots: { pol: { person: "pol" } },
    background: "bg.diner",
    text: "You know {pol}'s [[snow contract|cousin on the payroll|second set of books]]. Giving {pol.him} to {halvorsen} buys [[a week|a month|ten days]] and [[costs Club favor|costs you Club favor|costs Club goodwill]]. Giving nothing [[risks scandal|invites scandal|risks a scandal]].",
    left: {
      label: "Give her nothing this month.",
      meters: { party: "+m", scandal: "+s" },
      add: { hal_stalls: 1 },
      result: "The phone in the empty office rings every afternoon at four. Then it stops ringing, which is worse."
    },
    right: {
      label: "Give her the other ward.",
      meters: { scandal: "-m", party: "-s" },
      add: { hal_trust: 1, hal_risk: 1 },
      result: "{pol} is indicted in the spring. The Club sends flowers to {pol.his} family. Somebody upstairs wonders out loud who knew."
    }
  },
  {
    id: "hal_coop_the_wire",
    title: "The Spring Dinner",
    arc: "halvorsen",
    tags: ["law", "club"],
    when: { flags: { has: ["hal_contact"] }, count: { hal_trust: { min: 2 } } },
    weight: 40,
    maxPerRun: 1,
    speaker: "halvorsen",
    background: "bg.club",
    text: "{halvorsen} wants you wired at the Club's spring dinner [[Saturday|next week|after the primary]], mic in [[a tie clip|a lapel pin|your glasses]]. Wearing it [[costs votes|costs you votes|costs some votes]], and maybe more. Refusing [[risks scandal|invites scandal|risks a scandal]].",
    left: {
      label: "Wear it.",
      meters: { scandal: "-l", approval: "-m" },
      add: { hal_trust: 1, hal_risk: 1 },
      result: "You sweat through four courses. {kubiak|cap} spends the dinner on the Little League, the price of coal, and a contract that closes on Friday."
    },
    right: {
      label: "Refuse the wire.",
      meters: { party: "+m", scandal: "+s" },
      add: { hal_stalls: 1 },
      result: "She does not argue. She asks, pleasantly, who will be sitting at the head table."
    }
  },
  {
    id: "hal_coop_the_hug",
    title: "A Long Hello",
    arc: "halvorsen",
    tags: ["club", "law"],
    when: { flags: { has: ["hal_contact"] }, count: { hal_risk: { min: 2 } } },
    weight: 50,
    maxPerRun: 1,
    speaker: "teddy",
    background: "bg.club",
    text: "{teddy} hugs you at [[a wake|a wedding|the spring dinner]], hands smoothing down your back, checking for a wire. Pulling away [[costs Club favor|costs you Club favor|costs Club goodwill]]. Patting him back [[risks scandal|invites scandal|risks a scandal]].",
    left: {
      label: "Pat him down right back.",
      meters: { party: "+m", scandal: "+s" },
      result: "You pat him down right back, laughing. He laughs too, a beat late, and asks after your family, one name at a time."
    },
    right: {
      label: "Step back.",
      meters: { party: "-m", scandal: "-s" },
      add: { hal_risk: 1 },
      result: "You step back and fix your tie. {teddy} says you were always ticklish. For the rest of the night he talks to everyone in the room but you."
    }
  },
  {
    id: "hal_coop_pull_me_out",
    title: "Pull Me Out",
    arc: "halvorsen",
    tags: ["law"],
    when: { flags: { has: ["hal_contact"] }, count: { hal_risk: { min: 2 } } },
    weight: 50,
    maxPerRun: 1,
    speaker: "halvorsen",
    background: "bg.night",
    text: "A car with no plates has sat outside your house [[three nights|since Sunday|all week]], not {halvorsen}'s. She answers: “Tonight, if you want.” Leaving costs the Club forever. Staying [[risks scandal|invites scandal|risks a scandal]].",
    left: {
      label: "End it tonight.",
      meters: { party: "-l", scandal: "-l" },
      set: ["hal_pulled"],
      result: "A motel in another state, under a name you have to practice. {halvorsen} arrives with doughnuts and three boxes of files. “From the beginning,” she says."
    },
    right: {
      label: "Stay one more month.",
      meters: { party: "+s", scandal: "+m" },
      end: "found_out",
      result: "One more month."
    }
  },
  {
    id: "hal_coop_the_stand",
    title: "The Stand",
    arc: "halvorsen",
    tags: ["law", "club"],
    when: { flags: { has: ["hal_pulled"] } },
    weight: 90,
    maxPerRun: 1,
    speaker: "halvorsen",
    background: "bg.court",
    text: "Federal court, ninth floor. {kubiak|cap}'s lawyers, {teddy}'s, and [[eleven|nine|fourteen]] more, pads squared. {halvorsen} sits in front. Testifying costs the Club, all of it. Forgetting brings all the scandal.",
    left: {
      label: "Testify.",
      meters: { party: "-xl", scandal: "-l" },
      end: "government_witness",
      result: "You testify for nine days, from the first envelope to the last. Nobody at the long table looks up from a legal pad."
    },
    right: {
      label: "Say you remember nothing.",
      meters: { party: "+m", scandal: "+xl" },
      end: "indicted_anyway",
      result: "You remember nothing, under oath, for most of an afternoon. {halvorsen} closes her file before the judge finishes his question."
    }
  },
  {
    id: "hal_coop_she_is_done",
    title: "She Is Done",
    arc: "halvorsen",
    tags: ["law"],
    when: { flags: { has: ["hal_contact"], lacks: ["hal_pulled"] }, count: { hal_stalls: { min: 2 } } },
    weight: 70,
    maxPerRun: 1,
    speaker: "halvorsen",
    background: "bg.diner",
    text: "{halvorsen} sits across from you at the diner [[at seven|at lunch|on a Sunday]]. Three months and nothing usable. She opens a calendar. A real name [[costs Club favor|costs you Club favor|costs Club goodwill]]. Asking what's next brings all the scandal.",
    left: {
      label: "Give her a real name.",
      meters: { party: "-l", scandal: "-m" },
      add: { hal_trust: 2 },
      result: "You write a name on a napkin. She reads it twice, folds it into her coat, and pays for your eggs."
    },
    right: {
      label: "Ask what she'll do.",
      meters: { party: "+s", scandal: "+xl" },
      end: "indicted_anyway",
      result: "She tells you."
    }
  }
]);
