// The Reformer's own cards. One ward won against the Club, a council that will not
// let you near the money, and the temptation to run a whole slate. Three of them form
// the arc that can end in The Reform Slate.
Game.pack("cityhall").cards([

  // ---- Arc: The Reform Slate ----
  {
    id: "ref_the_candidates",
    title: "Candidates",
    arc: "ref_slate",
    tags: ["rivals", "precinct"],
    when: { origin: "reformer", turn: { min: 5 } },
    weight: 50,
    maxPerRun: 1,
    speaker: "narrator",
    background: "bg.diner",
    text: "People keep finding you at the diner: a [[nurse|crossing guard|librarian]] from the Seventh, a shop teacher from the Twelfth, a retired fire captain from the [[Twentieth|Thirty-first|Forty-fourth]]. They all want to do what you did. They all want you to show them how.",
    left: {
      label: "Teach them how you won.",
      meters: { approval: "+m", party: "-m" },
      set: ["ref_recruited"],
      result: "You hold a class in the diner's back room on Tuesday nights. Fourteen people come. By the second week, so does one of {teddy}'s nephews."
    },
    right: {
      label: "Tell them to wait a term.",
      meters: { party: "+s", approval: "-m" },
      result: "They thank you and go home. The one from the Seventh runs anyway, alone, and loses by forty votes. Nobody from the Seventh comes to the diner after that."
    }
  },
  {
    id: "ref_the_club_answers",
    title: "Job Offers",
    arc: "ref_slate",
    tags: ["club", "favors"],
    when: { origin: "reformer", flags: { has: ["ref_recruited"] }, since: { ref_recruited: { min: 3 } } },
    weight: 50,
    maxPerRun: 1,
    speaker: "club",
    background: "bg.club",
    text: "The shop teacher calls first. The Club has offered him a job at the [[water department|sanitation board|park district]], at [[twice|three times|half again]] his salary, if he does not file. Then the fire captain calls. Then the nurse. They want to know what you think they should do.",
    left: {
      label: "Ask them to turn it down.",
      meters: { approval: "+m", party: "-m" },
      set: ["ref_fought"],
      result: "Nine of the fourteen turn the jobs down. The Club offers the jobs to their brothers-in-law instead, which works on three more."
    },
    right: {
      label: "Tell them to take the jobs.",
      meters: { party: "+m", approval: "-m" },
      result: "They take the jobs. The shop teacher sends you a thank-you card from his new office. It has the city seal on it."
    }
  },
  {
    id: "ref_election_night",
    title: "The Whole Slate",
    arc: "ref_slate",
    tags: ["club", "rivals"],
    when: { origin: "reformer", flags: { has: ["ref_fought"] }, since: { ref_fought: { min: 3 } } },
    weight: 60,
    maxPerRun: 1,
    speaker: "narrator",
    background: "bg.hall",
    text: "Filing closes Friday at noon. You have a reformer for every ward, petitions signed, money for [[one mailing|one mailing and a sign|a single postcard]] each. If you file them all, the Club will spend whatever it takes. If you file none, the Club will remember you could have.",
    left: {
      label: "File the whole slate.",
      meters: { party: "-l", approval: "+m" },
      end: "the_reform_slate",
      result: "You carry the petitions to the clerk yourself, in two grocery boxes. The clerk counts them very slowly, which is how you know the Club is listening."
    },
    right: {
      label: "File only the best three.",
      meters: { approval: "-m", party: "+m" },
      result: "Three file and two win. The Club calls it a rounding error. You call it a start. Everybody at the diner calls it something else."
    }
  },

  // ---- The Reformer's other cards ----
  {
    id: "ref_the_ethics_bill",
    title: "The Ethics Bill",
    tags: ["rivals", "law"],
    when: { origin: "reformer", flags: { has: ["reformer_allied"] }, turn: { min: 6 } },
    weight: 30,
    maxPerRun: 1,
    speaker: "gloria",
    background: "bg.chamber",
    text: "{gloria} has found three votes for the ethics bill, and needs one more. The fourth is {pol}, who will vote yes if you vote for {pol.his} parking garage. The garage is a terrible idea. The bill is a very good one.",
    slots: { pol: { person: "pol" } },
    left: {
      label: "Vote for the garage.",
      meters: { approval: "+m", scandal: "+m", party: "+m" },
      cast: { gloria: { bond: 1 } },
      result: "The bill passes. So does the garage. Both open the same spring. {gloria} parks in the garage once, out of principle, and gets a ticket."
    },
    right: {
      label: "Let the bill die clean.",
      meters: { approval: "-m", scandal: "-m" },
      cast: { gloria: { bond: -1 } },
      result: "The bill dies four votes to five. {gloria} says you have very clean hands. She does not say it like a compliment."
    }
  },
  {
    id: "ref_the_open_books",
    title: "Open Books",
    tags: ["money", "press"],
    when: { origin: "reformer", rank: { min: "alderman" } },
    weight: 25,
    maxPerRun: 1,
    speaker: "narrator",
    background: "bg.office",
    text: "You promised during the campaign to post your office's books on the door every month. It has been a year. The books show a [[catering bill|car service|florist]] that a supporter paid for and that you forgot about.",
    left: {
      label: "Post them next month.",
      meters: { scandal: "-s", approval: "-m" },
      result: "Next month becomes the month after. People who voted for you start asking about the door. The door stays empty."
    },
    right: {
      label: "Post them anyway.",
      meters: { approval: "+m", scandal: "+s", chest: "-s" },
      result: "{delia} writes it up in two paragraphs. It may be the first story about an alderman who handed over the evidence first. Your allies frame it."
    }
  },
  {
    id: "ref_the_courtesy",
    title: "Professional Courtesy",
    tags: ["club", "favors"],
    when: { origin: "reformer", turn: { min: 7 } },
    weight: 25,
    maxPerRun: 1,
    speaker: "teddy",
    background: "bg.street",
    text: "{teddy} stops you on the City Hall steps. His ward needs a [[stop sign|crosswalk|speed bump]], a small thing, and the traffic committee will not move without the Fourth Ward's vote. He says he would remember it. He says it like a man who does.",
    left: {
      label: "Give him the vote.",
      meters: { party: "+m", approval: "-s" },
      cast: { teddy: { bond: 1 } },
      result: "It goes in. {teddy} sends you a Christmas card that year, the first, with a turkey on it and no message."
    },
    right: {
      label: "Make him ask in public.",
      meters: { approval: "+s", party: "-m" },
      cast: { teddy: { bond: -1 } },
      result: "He asks in public, at the committee, in a voice you have never heard him use. It goes in anyway. He does not forget."
    }
  }
]);
