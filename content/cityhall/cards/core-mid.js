// Core cards for the middle of the ladder: Alderman and Council President.
// Jobs, contracts, zoning, and the council's Tuesdays.
Game.pack("cityhall").cards([

  {
    id: "mid_the_contract",
    title: "Low Bid",
    tags: ["money", "law"],
    when: { rank: { min: "alderman", max: "council_president" } },
    speaker: "builder",
    slots: { builder: { person: "builder" }, contract: { pool: "contract" } },
    background: "bg.office",
    text: "{builder} did not submit the low bid for {contract}. He would like it if the low bidder's paperwork turned out to have [[a problem|a missing signature|a date that is wrong]]. He has given to every campaign you have ever run.",
    left: {
      label: "Let the low bid stand.",
      meters: { approval: "+s", chest: "-s", scandal: "-s" },
      result: "The low bidder does the job badly and on time. {builder.first} gives to your opponent's campaign, and says so at the Club."
    },
    right: {
      label: "Find the problem.",
      meters: { chest: "+m", scandal: "+s" },
      add: { style_greedy: 1 },
      schedule: [{ card: "csq_the_low_bidder", in: [3, 6], chance: 0.5, carry: ["builder", "contract"], note: "{builder.first} got {contract} through you." }],
      result: "The low bidder's insurance form is a day late. {builder.first} gets {contract}. His next check to your campaign arrives the same week."
    }
  },
  {
    id: "mid_the_cousin",
    title: "Family",
    tags: ["favors", "club"],
    when: { rank: { min: "alderman", max: "council_president" } },
    speaker: "pol",
    slots: { pol: { person: "pol" }, job: { pool: "job" } },
    background: "bg.club",
    text: "{pol}, a ward boss who has never asked you for anything, asks you to find [[a nephew|a cousin|a brother-in-law]] work as {job}. The nephew has [[a record|no driver's license|opinions about work]]. {pol.he|cap} knows.",
    left: {
      label: "Find him the job.",
      meters: { party: "+m", scandal: "+s", approval: "-s" },
      result: "He shows up twice a week. {pol.first} remembers it at every vote for the rest of {pol.his} career."
    },
    right: {
      label: "Say the jobs are frozen.",
      meters: { approval: "+s", party: "-m", scandal: "-s" },
      result: "{pol.first} says {pol.he} understands. At the next council vote, {pol.he} understands in the other direction."
    }
  },
  {
    id: "mid_the_ordinance",
    title: "Tuesday",
    tags: ["club", "orders"],
    when: { rank: { min: "alderman", max: "council_president" } },
    speaker: "dorrance",
    slots: { ward: { pool: "ward" } },
    background: "bg.chamber",
    text: "{dorrance} needs your vote on an ordinance that closes the firehouse in {ward} to pay for [[the convention center|a parking garage downtown|the new police radios]]. The firehouse is [[eighty|ninety|a hundred and four]] years old. So are some of the voters.",
    left: {
      label: "Vote with the Mayor.",
      meters: { party: "+m", approval: "-m" },
      result: "It passes by one vote. The firemen march past your office the next morning with a coffin labeled with your name."
    },
    right: {
      label: "Vote to save the firehouse.",
      meters: { approval: "+m", party: "-m" },
      cast: { dorrance: { bond: -1 } },
      result: "It fails by one vote. The firemen buy you breakfast. {dorrance} buys you nothing for a year."
    }
  },
  {
    id: "mid_the_zoning",
    title: "Variance",
    tags: ["money", "precinct"],
    when: { rank: { min: "alderman", max: "council_president" } },
    speaker: "builder",
    slots: { builder: { person: "builder" }, street: { pool: "street" } },
    background: "bg.street",
    text: "{builder} wants to put [[a strip mall|a car wash|a forty-unit apartment building]] on the empty lot on {street}. The neighbors want a park. The lot has been empty for [[eleven|nine|sixteen]] years, and the neighbors have never offered to pay for anything.",
    left: {
      label: "Grant the variance.",
      meters: { chest: "+m", approval: "-m" },
      result: "{builder.first} builds it in a year. The neighbors hold a meeting about you, and {builder.first} pays for the coffee."
    },
    right: {
      label: "Push for the park.",
      meters: { approval: "+m", chest: "-s" },
      result: "You get the park through the council by inches. It has four benches and a drinking fountain that works one day in three."
    }
  },
  {
    id: "mid_the_ward_office",
    title: "Office Hours",
    tags: ["precinct", "favors"],
    when: { rank: { min: "alderman", max: "council_president" } },
    speaker: "voter",
    slots: { voter: { person: "voter" } },
    background: "bg.office",
    text: "There are [[twenty-two|thirty|nineteen]] people in the hallway outside your ward office on Saturday morning. The first is {voter}, who wants [[a tree cut down|a tree planted|a neighbor's dog arrested]] and has brought a folder.",
    left: {
      label: "See everyone, all day.",
      meters: { approval: "+m", chest: "-s", party: "-s" },
      result: "You see all of them. You miss the Club's Saturday lunch. {voter.first} leaves with a promise and the folder."
    },
    right: {
      label: "Leave it to the staff.",
      meters: { party: "+s", approval: "-m" },
      result: "Your staff writes down every complaint, nicely. The people in the hallway notice that you went out the back."
    }
  },
  {
    id: "mid_the_budget",
    title: "The Budget",
    tags: ["money", "club"],
    when: { rank: "council_president" },
    speaker: "ada",
    background: "bg.office",
    text: "{ada} says the budget is [[nine|twelve|fourteen]] million short. She can find it in two places: the Club's patronage jobs, or the libraries. She says it flatly, the way she says everything, and waits to see which one you flinch at.",
    left: {
      label: "Cut the patronage jobs.",
      meters: { party: "-l", approval: "+m" },
      cast: { ada: { bond: 1 } },
      result: "Three hundred jobs go. {ada} looks at you differently afterward. So does every ward boss in the Club."
    },
    right: {
      label: "Close the libraries on Sundays.",
      meters: { party: "+m", approval: "-m" },
      result: "The libraries close on Sundays. A nine-year-old writes you a letter in crayon. It runs in the Ledger."
    }
  },
  {
    id: "mid_the_lobbyist",
    title: "Lunch",
    tags: ["money", "favors"],
    when: { rank: { min: "alderman", max: "council_president" } },
    speaker: "narrator",
    slots: { pol: { person: "staffer" }, sum: { pool: "sum", tags: ["big"] } },
    background: "bg.diner",
    text: "{pol} represents [[the cable company|the towing companies|the hospital association]] and would like to buy you lunch, every week, for the rest of the session. {pol.he|cap} mentions that {pol.his} clients give {sum} a year to people they have lunch with.",
    left: {
      label: "Eat at your desk.",
      meters: { scandal: "-m", approval: "+s", party: "-s" },
      result: "You eat a sandwich at your desk for two years. {pol.first}'s clients have lunch with your opponent instead."
    },
    right: {
      label: "Have lunch.",
      meters: { chest: "+m", scandal: "+m" },
      add: { style_greedy: 1 },
      result: "The lunches are long. The checks are prompt. {delia} has a source in the restaurant, which you learn about later."
    }
  },
  {
    id: "mid_the_strike",
    title: "The Strike",
    tags: ["orders", "precinct"],
    when: { rank: { min: "alderman", max: "council_president" } },
    speaker: "narrator",
    slots: { pol: { person: "pol" } },
    background: "bg.street",
    text: "The sanitation workers walk out on a Monday. By Thursday the garbage on [[Canal Street|Pell Street|Larkin Street]] is as high as the mailboxes. {pol}, the union's president, says {pol.he} will talk only to someone who can deliver.",
    left: {
      label: "Wait them out.",
      meters: { party: "+m", approval: "-m", chest: "+s" },
      result: "It takes three weeks and a lot of rats. The union remembers who waited, and so does the Ledger's photographer."
    },
    right: {
      label: "Give the union its raise.",
      meters: { approval: "+m", chest: "-s" },
      result: "The trucks are out by Friday. The union endorses you in the spring. The budget does not endorse anyone."
    }
  },
  {
    id: "mid_the_gift",
    title: "A Gift",
    tags: ["money", "law"],
    when: { rank: { min: "alderman", max: "council_president" } },
    speaker: "narrator",
    slots: { builder: { person: "builder" } },
    background: "bg.home",
    text: "A [[new furnace|new roof|set of storm windows]] arrives at your house, installed, with no bill. You know who sent it: {builder}, whose permit you signed last month. Your house has never been so warm.",
    left: {
      label: "Enjoy the warm house.",
      meters: { chest: "+s", scandal: "+s" },
      result: "It is a very good winter. Somewhere, a man who installs furnaces remembers your address."
    },
    right: {
      label: "Send him a check for it.",
      meters: { chest: "-m", scandal: "-s", party: "-s" },
      result: "You send {builder.first} a check for the full price. He never cashes it. You keep the stub in a safe place."
    }
  },
  {
    id: "mid_the_reporter",
    title: "Friday",
    tags: ["press"],
    when: { rank: { min: "alderman", max: "council_president" } },
    speaker: "delia",
    background: "bg.newsroom",
    text: "{delia} is filing on Friday about [[the towing contracts|overtime at the water department|who sits on the zoning board]]. She has your name in the third paragraph and would like a quote, or a reason to move you to the seventh.",
    left: {
      label: "Give her something bigger.",
      meters: { scandal: "-m", party: "-m" },
      cast: { delia: { bond: 1 } },
      result: "You give her an alderman from across the river. The story runs with his name in the headline and yours nowhere."
    },
    right: {
      label: "Say no comment.",
      meters: { scandal: "+m", party: "+s" },
      result: "“Declined to comment,” the third paragraph says. Everyone who reads the third paragraph knows what that means."
    }
  }
]);
