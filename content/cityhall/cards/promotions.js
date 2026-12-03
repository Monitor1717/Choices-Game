// Promotions (DESIGN.md 8.3, 8.4, 14.7, and 23.3). One card per rank, named by that
// rank's offer in pack.js. The accepting side has promote: true. Only the first
// refusal's cost is written here; the engine raises it for each refusal after that.
// Also here: the three seat fallbacks, for when no story has opened a seat.
Game.pack("cityhall").cards([

  // ---- The four offers ----
  {
    id: "promo_election_day",
    kind: "promotion",
    title: "Election Day",
    tags: ["precinct", "orders"],
    speaker: "teddy",
    slots: { school: { pool: "street" } },
    background: "bg.precinct",
    text: "The captain of the precinct at the school on {school} has the flu on election day. {teddy} calls you at six in the morning. “It comes in by [[two hundred|a hundred and eighty|two hundred and ten]] or it doesn't come in,” he says. “Can you count?”",
    left: {
      label: "Stay a volunteer.",
      meters: { party: "-l" },
      result: "{teddy} gives it to his nephew, who brings it in by ninety and gets the job anyway. You hand out sample ballots on the corner until the polls close."
    },
    right: {
      label: "Run the precinct.",
      promote: true,
      meters: { chest: "-m" },
      result: "It comes in by [[two hundred and four|two hundred and twelve|a hundred and ninety-nine]]. You do not ask how [[the nursing home|the shelter|the nuns]] voted so quickly. {teddy} writes your name on a list."
    }
  },
  {
    id: "promo_the_ward",
    kind: "promotion",
    title: "The Ward",
    tags: ["club", "orders"],
    speaker: "kubiak",
    slots: { ward: { pool: "ward" } },
    background: "bg.club",
    text: "Upstairs above the bakery, {kubiak} slides a sample ballot across the table. Your name is on it, for alderman of {ward}. “The Club slates you,” he says. “The voters [[agree with us|confirm it|usually come around]].”",
    left: {
      label: "Turn the seat down.",
      meters: { approval: "-l" },
      result: "The Club slates a funeral director instead. He wins by four thousand votes and still sends flowers to everyone who asks."
    },
    right: {
      label: "Take the seat.",
      promote: true,
      meters: { chest: "-m" },
      result: "You win by [[three thousand|thirty-one hundred|twenty-eight hundred]] votes. Your first morning, there is a line outside your office of people who want jobs, and two of them are your cousins."
    }
  },
  {
    id: "promo_the_gavel",
    kind: "promotion",
    title: "The Gavel",
    tags: ["club", "orders"],
    speaker: "dorrance",
    background: "bg.chamber",
    text: "{dorrance} wants you to run the council for him. “Every ordinance comes through your desk,” he says. “Every budget line. [[Every friend I have|Every enemy I have|Every alderman in the city]] will want something from you by Friday.”",
    left: {
      label: "Turn the gavel down.",
      meters: { party: "-l" },
      result: "The gavel goes to an alderman from the Thirty-First who has never once voted no. You vote the way he tells you to now."
    },
    right: {
      label: "Take the gavel.",
      promote: true,
      meters: { approval: "-m" },
      result: "The council elects you [[forty-one to nine|thirty-eight to twelve|forty-four to six]]. The nine who voted no send you a cake. You have it tested."
    }
  },
  {
    id: "promo_the_chair",
    kind: "promotion",
    title: "The Chair",
    tags: ["club", "orders"],
    speaker: "kubiak",
    background: "bg.club",
    text: "{kubiak} has the bakery send up coffee and a box of [[paczki|crullers|jelly doughnuts]]. The Club will slate you for mayor. “You will win,” he says. “Then you will remember, every morning, who decided that you would.”",
    left: {
      label: "Turn down the chair.",
      meters: { party: "-xl" },
      result: "The Club slates someone else, who wins. He remembers every morning who turned it down first, and so does the Club."
    },
    right: {
      label: "Take the chair. Become Mayor.",
      promote: true,
      meters: { chest: "-m", party: "-m" },
      result: "You win by a hundred thousand votes. At the party you thank the voters, your family, and the Club, in that order. {kubiak|cap} notices the order."
    }
  },

  // ---- The seat fallbacks ----
  {
    id: "seat_the_alderman_retires",
    kind: "scheduled",
    title: "An Open Seat",
    tags: ["club"],
    when: { flags: { lacks: ["ward_open"] } },
    speaker: "teddy",
    slots: { pol: { person: "pol" }, ward: { pool: "ward" } },
    background: "bg.club",
    warning: "{teddy} says the alderman of {ward} has been seeing a cardiologist.",
    text: "{pol}, alderman of {ward} for twenty-six years, announces at a [[pancake breakfast|ribbon cutting|wake]] that this term will be the last. By lunch, {teddy} has a list of who wants the seat. Your name is on it, near the bottom.",
    left: {
      label: "Ask Teddy to move you up.",
      meters: { party: "+s", chest: "-m" },
      set: ["ward_open"],
      result: "{teddy} moves you up two lines. It costs you a dinner, a donation, and a promise about his nephew."
    },
    right: {
      label: "Work the ward yourself.",
      meters: { approval: "+s", party: "-s" },
      set: ["ward_open"],
      result: "You knock on every door in {ward} by Easter. The Club notices that the ward has noticed you."
    }
  },
  {
    id: "seat_the_gavel_opens",
    kind: "scheduled",
    title: "The Gavel Opens",
    tags: ["club", "law"],
    when: { flags: { lacks: ["gavel_open"] } },
    speaker: "narrator",
    slots: { pol: { person: "pol" } },
    background: "bg.chamber",
    warning: "{teddy} says the council president has hired a criminal lawyer.",
    text: "The council president, {pol}, is indicted on a Tuesday for [[a no-bid towing contract|a cousin on four payrolls|a condo he did not pay for]]. The gavel sits on the desk all week. Everyone walks around it.",
    left: {
      label: "Count your votes quietly.",
      meters: { party: "+s", scandal: "+s" },
      set: ["gavel_open"],
      result: "You count twenty-six votes by Friday, which is enough, and two of them are honest."
    },
    right: {
      label: "Visit him in his office.",
      meters: { approval: "+s", party: "-s" },
      set: ["gavel_open"],
      result: "You bring {pol.first} a coffee and sit with {pol.him} while {pol.he} packs. {pol.he|cap} tells you which aldermen can be counted on, and which ones counted on {pol.him}."
    }
  },
  {
    id: "seat_dorrance_steps_down",
    kind: "scheduled",
    title: "Twenty Years",
    tags: ["club", "rituals"],
    when: { flags: { lacks: ["chair_empty"] } },
    speaker: "dorrance",
    background: "bg.hall",
    warning: "{teddy} says the Mayor has stopped coming in on Mondays.",
    text: "{dorrance} calls you into his office and closes the door. Twenty years is enough, he says. He wants to see his grandchildren in [[daylight|the summer|something other than photographs]]. The Club will decide who comes next, and it has started deciding.",
    left: {
      label: "Help him write the speech.",
      meters: { approval: "+s", chest: "-s" },
      set: ["chair_empty"],
      cast: { dorrance: { bond: 1 } },
      result: "You write it with him in an afternoon. He takes out every line that sounds like you. It is a very good speech."
    },
    right: {
      label: "Go see the Chairman.",
      meters: { party: "+s", approval: "-s" },
      set: ["chair_empty"],
      cast: { dorrance: { bond: -1 } },
      result: "You are upstairs at the Club before the Mayor's car leaves the garage. {kubiak|cap} is not surprised to see you. He has saved you a chair."
    }
  }
]);
