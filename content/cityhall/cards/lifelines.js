// Lifelines (DESIGN.md 7.5 and 14.7). Each cancels one meter ending, once per run,
// at most 2 per run. Both choices pull the meter back by at least l, and both cost
// something. The engine shows the first one in pack order whose when passes. No
// origin starts with a bond high enough to open one, so each is earned.
Game.pack("cityhall").cards([

  {
    id: "life_lindqvist_motion",
    kind: "lifeline",
    title: "A Motion to Dismiss",
    intercepts: { meter: "scandal", edge: "max" },
    when: { cast: { lindqvist: { status: "active", bond: { min: 2 } } } },
    speaker: "lindqvist",
    background: "bg.court",
    text: "The grand jury sits Monday. {lindqvist} found [[a misdated warrant|a witness with a prior|an agent who talked]], and bills hourly. The motion costs a fortune. A small plea [[costs votes|costs you votes|costs some votes]].",
    left: {
      label: "Pay for the motion.",
      meters: { scandal: "-l", chest: "-xl" },
      result: "The judge throws out half the case on a Friday afternoon. {lindqvist}'s bill arrives on Monday morning, in a thick envelope."
    },
    right: {
      label: "Plead to a small charge.",
      meters: { scandal: "-l", approval: "-m", party: "-s" },
      result: "You plead to a filing violation from your first campaign. A fine and a lecture. Everybody in the city hears the word plead."
    }
  },
  {
    id: "life_ada_books",
    kind: "lifeline",
    title: "A Line in the Budget",
    intercepts: { meter: "chest", edge: "min" },
    when: { cast: { ada: { status: "active", bond: { min: 2 } } } },
    speaker: "ada",
    background: "bg.office",
    text: "The war chest is empty and the filing deadline is Friday. {ada} has found [[an unspent printing fund|a line for civic events|a consultant's contract nobody uses]] that could pay for a mailing. Moving it risks scandal. A Club loan costs Club favor.",
    left: {
      label: "Let her move it.",
      meters: { chest: "+l", scandal: "+m" },
      cast: { ada: { bond: -1 } },
      result: "The mailing goes out on city paper with your face on it. {ada} does not write down why. She does not need to. She remembers."
    },
    right: {
      label: "Borrow from the Club.",
      meters: { chest: "+l", party: "-m" },
      result: "{kubiak|cap} lends it at the Club's rate, which is not a number but a feeling. You will be paying it back in votes for years."
    }
  },
  {
    id: "life_kowal_vouches",
    kind: "lifeline",
    title: "Mrs. Kowal Speaks Up",
    intercepts: { meter: "approval", edge: "min" },
    when: { cast: { kowal: { status: "active", bond: { min: 2 } } } },
    speaker: "kowal",
    background: "bg.precinct",
    text: "The polls say you are finished. Then {kowal}, ninety years old, stands up at the ward meeting and says you kept your promise about the streetlight. Letting her carry it costs Club favor. Standing beside her costs money in new promises.",
    left: {
      label: "Let her speak for you.",
      meters: { approval: "+l", party: "-m" },
      cast: { kowal: { bond: -1 } },
      result: "The ward meeting goes quiet. The Ledger prints her picture on page one. You owe her now, and she knows exactly how much."
    },
    right: {
      label: "Stand up beside her.",
      meters: { approval: "+l", chest: "-m" },
      result: "You stand beside her and promise three more streetlights, in writing. She keeps the paper in her hymnal, next to the first one."
    }
  },
  {
    id: "life_teddy_slate",
    kind: "lifeline",
    title: "Back on the Slate",
    intercepts: { meter: "party", edge: "min" },
    when: { cast: { teddy: { status: "active", bond: { min: 2 } } } },
    speaker: "teddy",
    background: "bg.club",
    text: "The Club crossed you off the slate. {teddy} spends two hours upstairs and returns: you're back, and owe him the Ninth Ward forever. The ward [[costs votes|costs you votes|costs some votes]]. Paying the Club costs a fortune.",
    left: {
      label: "Give him the ward.",
      meters: { party: "+l", approval: "-m" },
      cast: { teddy: { bond: -1 } },
      result: "Your name goes back on the slate in pencil. {teddy} picks your staff, your precinct captains, and the color of your yard signs."
    },
    right: {
      label: "Pay the Club instead.",
      meters: { party: "+l", chest: "-l" },
      result: "You write a check to the Club's building fund. The building has not needed a fund since 1952. Your name goes back on the slate in ink."
    }
  }
]);
