// The Lawyer's own cards. The firm, the clients, and the line between writing the
// city's contracts and winning them. Two of them form the arc that can end in
// Senior Partner.
Game.pack("cityhall").cards([

  // ---- Arc: Senior Partner ----
  {
    id: "law_the_client_vote",
    title: "Conflict",
    arc: "law_partner",
    tags: ["law", "money"],
    when: { origin: "lawyer", turn: { min: 6 } },
    weight: 50,
    maxPerRun: 1,
    speaker: "narrator",
    slots: { contract: { pool: "contract" } },
    background: "bg.chamber",
    text: "The contract for {contract} comes up. The [[winning|lowest|only]] bidder is a Prescott and Vail client, and you wrote [[half|all|most]] of the bid. The ethics form asks about conflicts. Voting [[risks scandal|invites scandal|risks a scandal]]. Recusing [[costs Club favor|costs you Club favor|costs Club goodwill]].",
    left: {
      label: "Vote for the client.",
      meters: { chest: "+m", scandal: "+m" },
      set: ["law_voted_client"],
      result: "It passes by one vote: yours. The firm sends flowers to your office, and a very large check to your campaign, on the same day."
    },
    right: {
      label: "Recuse yourself.",
      meters: { party: "-m", scandal: "-s" },
      result: "You step out of the chamber for the vote. It passes anyway. The firm sends a note asking what you think you are for."
    }
  },
  {
    id: "law_the_corner_office",
    title: "The Forty-First Floor",
    arc: "law_partner",
    tags: ["money", "club"],
    when: { origin: "lawyer", flags: { has: ["law_voted_client"] }, since: { law_voted_client: { min: 3 } } },
    weight: 60,
    maxPerRun: 1,
    speaker: "narrator",
    background: "bg.office",
    text: "Prescott and Vail offers a corner office, a partnership, and four times your pay, for City Hall knowledge. Taking it costs the Club. Staying [[costs money|costs cash|costs you money]].",
    left: {
      label: "Take the corner office.",
      meters: { chest: "+l", party: "-l" },
      end: "senior_partner",
      result: "You resign on a Friday. On Monday you are back at City Hall, in a better suit, on the other side of the table."
    },
    right: {
      label: "Stay in office.",
      meters: { chest: "-m", party: "+m" },
      result: "You say no. The managing partner smiles and says the office will be there. It will. Offices like that always are."
    }
  },

  // ---- The Lawyer's other cards ----
  {
    id: "law_the_brief",
    title: "The Brief",
    tags: ["law", "orders"],
    when: { origin: "lawyer" },
    weight: 25,
    maxPerRun: 1,
    speaker: "dorrance",
    background: "bg.hall",
    text: "The city is being sued over [[the towing lots|a police chase|the school roofs]], and {dorrance} asks you to write the city's answer over the weekend. It is a bad case for the city. Winning it costs votes. Advising a settlement costs Club favor.",
    left: {
      label: "Write it, brilliantly.",
      meters: { party: "+m", chest: "-s", approval: "-s" },
      cast: { dorrance: { bond: 1 } },
      result: "You win on a technicality nobody else saw. The family that sued gets nothing. {dorrance} tells everyone you are a genius."
    },
    right: {
      label: "Tell him to settle.",
      meters: { approval: "+s", party: "-m" },
      result: "The city settles for a fair amount. {dorrance} pays it and says you have a lot to learn about loyalty, and maybe he is right."
    }
  },
  {
    id: "law_lindqvist_calls",
    title: "A Small Thing",
    tags: ["law", "favors"],
    when: { origin: "lawyer", cast: { lindqvist: { status: "active" } } },
    weight: 25,
    maxPerRun: 1,
    speaker: "lindqvist",
    slots: { builder: { person: "builder" } },
    background: "bg.diner",
    text: "{lindqvist}'s client {builder} needs [[a permit moved up|an inspection rescheduled|a stop-work order lifted]], and {lindqvist} never billed your first two years. Doing it [[risks scandal|invites scandal|risks a scandal]]. A counter-bill [[costs money|costs cash|costs you money]] and Club favor.",
    left: {
      label: "Do the small thing.",
      meters: { party: "+m", scandal: "+m", chest: "+m" },
      result: "The permit moves. {lindqvist} sends a bill to {builder.first} for an hour of your time, and pays you half, in cash, which you do not ask about."
    },
    right: {
      label: "Send him a bill instead.",
      meters: { chest: "-m", scandal: "-m", party: "-m" },
      cast: { lindqvist: { bond: -1 } },
      result: "You send {lindqvist} an invoice for his two years, itemized, with interest. He frames it. He also stops calling."
    }
  }
]);
