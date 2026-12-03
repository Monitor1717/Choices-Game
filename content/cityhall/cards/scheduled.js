// Scheduled consequence cards. Each one is queued by a choice on an earlier card
// (its `schedule`), lands a few seasons later, and shows where it came from.
// Carried slots bring back the same person and thing. See DESIGN.md section 12.
Game.pack("cityhall").cards([

  // ---- From The Count (street_the_count) ----
  {
    id: "csq_the_high_number",
    kind: "scheduled",
    title: "Making It True",
    tags: ["precinct", "law"],
    speaker: "teddy",
    background: "bg.precinct",
    warning: "{teddy} says he is looking forward to Tuesday.",
    text: "Four p.m. election day, [[sixty|forty-five|eighty]] votes short of your promise to {teddy}. A Club man brings voters who have [[moved away|vanished|died]]. Voting the list [[risks scandal|invites scandal|risks a scandal]]. Coming in short [[costs Club favor|costs you Club favor|costs Club goodwill]].",
    left: {
      label: "Let him vote the list.",
      meters: { party: "+m", scandal: "+m" },
      result: "You make the number by nine votes. Two of the voters on the list, the Ledger reports later, were dogs."
    },
    right: {
      label: "Send him away. Come in short.",
      meters: { party: "-m", approval: "+s" },
      cast: { teddy: { bond: -1, remember: "lost_precinct" } },
      result: "You come in short by fifty-one. {teddy} does not shout. He just writes a new number next to your name."
    }
  },

  // ---- From Low Bid (mid_the_contract) ----
  {
    id: "csq_the_low_bidder",
    kind: "scheduled",
    title: "The Low Bidder",
    tags: ["law", "money"],
    speaker: "narrator",
    slots: { builder: { person: "builder" }, contract: { pool: "contract" } },
    background: "bg.court",
    warning: "{teddy} says the company that lost {contract} has hired lawyers.",
    text: "The company that lost {contract} sued, subpoenaing everything you signed. {builder} calls from a pay phone: it'll be fine. Lindqvist [[costs money|costs cash|costs you money]]. The city's lawyers risk scandal.",
    left: {
      label: "Hire Howard Lindqvist.",
      meters: { chest: "-m", scandal: "-s" },
      set: ["lawyer_hired"],
      result: "Lindqvist reads the file and says it is a very interesting file. He means expensive."
    },
    right: {
      label: "Leave it to the city's lawyers.",
      meters: { scandal: "+m", party: "+s" },
      result: "The city's lawyers settle for a million dollars of the city's money. Your name stays in the file, where anyone can read it."
    }
  }
]);
