// More core cards across the ladder: the second batch.
Game.pack("cityhall").cards([

  // ---- Volunteer and Precinct Captain ----
  {
    id: "street_the_moving_van",
    title: "New Neighbors",
    tags: ["precinct"],
    when: { rank: { max: "captain" } },
    speaker: "voter",
    slots: { voter: { person: "voter" }, street: { pool: "street" } },
    background: "bg.street",
    text: "A moving van on {street}: {voter} and [[three kids|a dog the size of a pony|a grandmother]] from across the river, where the other side runs things. They have never had a precinct captain knock. They are not sure they want one.",
    left: {
      label: "Bring a casserole.",
      meters: { approval: "+m", chest: "-s" },
      result: "{voter.first} eats the casserole and asks how the trash pickup works here. By November, {voter.he} is putting up your signs."
    },
    right: {
      label: "Register them first.",
      meters: { party: "+m", approval: "-m" },
      result: "You have the forms filled out before the van is empty. {voter.first} signs, a little surprised, and asks what party {voter.he} just joined."
    }
  },
  {
    id: "street_the_bar_owner",
    title: "License",
    tags: ["favors", "law"],
    when: { rank: { max: "captain" } },
    speaker: "voter",
    slots: { voter: { person: "voterman" } },
    background: "bg.club",
    text: "{voter} owns the bar on Brewer's Row and his liquor license is up [[next week|on Friday|at the end of the month]]. The neighbors have complained about [[the noise|the parking|the fights]]. He has hosted every Club fundraiser for nine years.",
    left: {
      label: "Make him answer the neighbors.",
      meters: { approval: "+m", party: "-s", chest: "-s" },
      result: "He puts in a door that closes and a bouncer who is polite. The neighbors are amazed. {voter.first} charges you for the next fundraiser."
    },
    right: {
      label: "Get the license renewed.",
      meters: { party: "+m", approval: "-m", chest: "+s" },
      result: "The license comes back in a day. {voter.first} hosts the next fundraiser for free. The neighbors hold a meeting at the church."
    }
  },
  {
    id: "street_the_raffle_tickets",
    title: "Tickets",
    tags: ["money", "club"],
    when: { rank: { max: "captain" } },
    speaker: "teddy",
    background: "bg.club",
    text: "{teddy} hands you [[two hundred|three hundred|a hundred and fifty]] tickets for the Club's spring dinner at fifty dollars each. Every captain sells their share. Captains who do not sell their share [[buy it|explain why|are remembered]].",
    left: {
      label: "Sell every ticket.",
      meters: { party: "+m", approval: "-s" },
      result: "You sell them to everyone you have ever helped. Some of them wonder, for the first time, if the help had a price."
    },
    right: {
      label: "Buy the rest yourself.",
      meters: { chest: "-m", party: "+s", scandal: "-s" },
      result: "You sell half and buy half. You sit at a table of empty chairs with your name on every card. {teddy} counts it as a full table."
    }
  },
  {
    id: "street_the_eviction",
    title: "Thirty Days",
    tags: ["favors", "precinct"],
    when: { rank: { max: "captain" } },
    speaker: "voter",
    slots: { voter: { person: "voter" } },
    background: "bg.home",
    text: "{voter} has an eviction notice from a landlord who [[gives to the Club|owns half the block|is a deacon at Saint Casimir's]]. {voter.he|cap} has lived in the apartment for [[nineteen|twenty-six|thirty-one]] years and does not know where else to go.",
    left: {
      label: "Find {voter.him} a new place.",
      meters: { chest: "-s", party: "+s" },
      result: "You find {voter.first} a place in senior housing across the ward. It is nicer. It is not home. {voter.he|cap} thanks you anyway."
    },
    right: {
      label: "Lean on the landlord.",
      meters: { approval: "+s", party: "-m", chest: "+s" },
      result: "The landlord finds a reason to wait. He also finds a reason to give to your opponent next time."
    }
  },

  // ---- Alderman and Council President ----
  {
    id: "mid_the_aldermanic_trip",
    title: "Fact Finding",
    tags: ["money", "press"],
    when: { rank: { min: "alderman", max: "council_president" } },
    speaker: "narrator",
    background: "bg.office",
    text: "The council's transportation committee is going to [[study light rail in Portugal|look at bridges in Italy|see a parking garage in Hawaii]] for nine days. The trip is paid for by companies that would like to build those things here. There is room for one more.",
    left: {
      label: "Stay home and say why.",
      meters: { approval: "+m", party: "-m", scandal: "-s" },
      result: "You tell {delia} you will study bridges here, by driving over them. It runs on page one. The committee sends you a postcard."
    },
    right: {
      label: "Go on the trip.",
      meters: { party: "+m", scandal: "+s", chest: "+s" },
      result: "It is a wonderful trip. The Ledger prints a photograph of the committee at the beach, holding a brochure about bridges."
    }
  },
  {
    id: "mid_the_council_fight",
    title: "Point of Order",
    tags: ["club", "rivals"],
    when: { rank: { min: "alderman", max: "council_president" } },
    speaker: "pol",
    slots: { pol: { person: "pol" }, ward: { pool: "ward" } },
    background: "bg.chamber",
    text: "{pol} from {ward} stands up during the Tuesday meeting and accuses you, by name, of [[stealing a parking lot|lying about a sewer|hiring a dead man]]. It is partly true. The gallery is full, and so is the press row.",
    left: {
      label: "Have the gavel shut it down.",
      meters: { party: "+m", approval: "-m", scandal: "-s" },
      add: { style_hardball: 1 },
      result: "The chair rules {pol.first} out of order. {pol.he|cap} keeps talking with the microphone off. The television cameras do not need microphones."
    },
    right: {
      label: "Answer the true part.",
      meters: { approval: "+m", scandal: "+s", party: "-s" },
      result: "You explain the true part so well that nobody listens to the rest. {pol.first} sits down looking like {pol.he} won anyway."
    }
  },
  {
    id: "mid_the_landmark",
    title: "Landmark",
    tags: ["money", "precinct"],
    when: { rank: { min: "alderman", max: "council_president" } },
    speaker: "builder",
    slots: { builder: { person: "builder" } },
    background: "bg.street",
    text: "{builder} wants to tear down the old [[movie palace|bank building|train station]] for a parking deck. The preservation society wants it landmarked. It has been empty for twelve years, and the pigeons have voted to keep it.",
    left: {
      label: "Landmark it.",
      meters: { approval: "+m", chest: "-s" },
      result: "The building stays, empty, beautiful, and falling down. The preservation society names you Friend of the Year."
    },
    right: {
      label: "Let it come down.",
      meters: { chest: "+m", approval: "-m" },
      result: "The wrecking ball takes three days. People come to watch, the way people come to a funeral. {builder.first}'s check is generous."
    }
  },
  {
    id: "mid_the_ward_map",
    title: "The Map",
    tags: ["club", "orders"],
    when: { rank: { min: "alderman", max: "council_president" } },
    speaker: "kubiak",
    slots: { ward: { pool: "ward" } },
    background: "bg.club",
    text: "The census is in and the ward lines have to be redrawn. {kubiak|cap} has a map with [[red pencil|blue pencil|very small pencil]] all over it. Your ward picks up [[three|four|two]] precincts that love you and loses two that do not. {ward} gets what you lost.",
    left: {
      label: "Take the new map.",
      meters: { party: "+m", scandal: "+s", approval: "-s" },
      result: "The map passes the council by a wide margin. The ward in {ward} is shaped like a sea horse now. Nobody can explain the sea horse."
    },
    right: {
      label: "Ask for a fair one.",
      meters: { approval: "+m", party: "-m", scandal: "-s" },
      result: "{kubiak|cap} laughs, and then sees you mean it. He gives you a fairer map and a colder handshake."
    }
  },
  {
    id: "mid_the_holiday_party",
    title: "The Party",
    tags: ["rituals", "money"],
    when: { rank: { min: "alderman", max: "council_president" } },
    speaker: "narrator",
    slots: { spot: { pool: "spot" } },
    background: "bg.club",
    text: "Your office holiday party is at {spot}, and [[four|six|eleven]] city contractors have asked to come. Each one has offered to [[pay for the bar|bring a ham|hire the band]]. The invitations are already printed.",
    left: {
      label: "Let them pay.",
      meters: { chest: "+m", scandal: "+s" },
      result: "It is the best party in the ward. The contractors give a toast, together. The toast is about the coming year's budget."
    },
    right: {
      label: "Pay for it yourself.",
      meters: { chest: "-s", approval: "+s", scandal: "-s" },
      result: "It is a smaller party, with a smaller band. Your staff has a very good time. Nobody gives a toast about the budget."
    }
  },

  // ---- The Mayor ----
  {
    id: "top_the_police_chief",
    title: "The Chief",
    tags: ["orders", "law"],
    when: { rank: "mayor" },
    speaker: "narrator",
    slots: { cop: { person: "cop" } },
    background: "bg.hall",
    text: "Your police chief, {cop}, has been in the job for [[eleven|nine|fourteen]] years and knows where everyone in the Club parks. The papers say {cop.he} has to go after [[a bad raid|a bad summer|a very bad press conference]].",
    left: {
      label: "Fire the chief.",
      meters: { approval: "+m", party: "-m", scandal: "+s" },
      result: "{cop.first} leaves quietly, with a pension and a filing cabinet. The cabinet goes to a storage unit across the river."
    },
    right: {
      label: "Stand by the chief.",
      meters: { party: "+m", approval: "-m", scandal: "-s" },
      result: "You stand next to {cop.first} at the podium. The next bad week, you are standing next to {cop.him} in the photograph."
    }
  },
  {
    id: "top_the_convention",
    title: "The Convention",
    tags: ["money", "rituals"],
    when: { rank: "mayor" },
    speaker: "narrator",
    slots: { street: { pool: "street" } },
    background: "bg.waterfront",
    text: "A national [[dentists'|insurance|veterinarians']] convention could come to Port Calder next summer, if the city builds the hotel on {street} it promised in [[1989|1991|1993]]. Twelve thousand visitors, each with an expense account and a weakness for steak.",
    left: {
      label: "Let the convention go.",
      meters: { chest: "+m", approval: "-m" },
      result: "The convention goes to a city with a hotel. The restaurant owners on Pell Street have a long memory and a long list."
    },
    right: {
      label: "Build the hotel.",
      meters: { chest: "-s", party: "+s" },
      result: "The hotel goes up on the waterfront in record time. The Club's contractors build it. The dentists love it."
    }
  },
  {
    id: "top_the_second_term",
    title: "Again",
    tags: ["club", "precinct"],
    when: { rank: "mayor" },
    speaker: "kubiak",
    background: "bg.club",
    text: "{kubiak} wants to know if you are running again. The Club needs to know by [[Easter|the first of the month|the spring dinner]], so the ward bosses can be told what they think. He asks it like a doctor asking where it hurts.",
    left: {
      label: "Make him wait.",
      meters: { party: "-m", scandal: "+s" },
      result: "You make him wait a month. The papers print rumors. {kubiak|cap} prints nothing, which is how you know he is angry."
    },
    right: {
      label: "Say yes, today.",
      meters: { party: "+m", chest: "-m", scandal: "-s" },
      result: "{kubiak|cap} writes it down. The ward bosses are told by dinner. The fundraising letter goes out the next morning, with your name already signed."
    }
  },
  {
    id: "top_the_budget_hole",
    title: "Red Ink",
    tags: ["money", "orders"],
    when: { rank: "mayor" },
    speaker: "ada",
    background: "bg.office",
    text: "{ada} says the city is [[forty|sixty|eighty]] million short, and the state will not help. She can raise property taxes, close firehouses, or stop paying the Club's patronage hires. She has a chart for each.",
    left: {
      label: "Raise property taxes.",
      meters: { chest: "+m", approval: "-l" },
      result: "The budget balances. The homeowners on every block in the city have your name on their lips, and not in a prayer."
    },
    right: {
      label: "Cut the patronage hires.",
      meters: { party: "-l", approval: "+m", chest: "+s" },
      cast: { ada: { bond: 1 } },
      result: "Six hundred jobs go. {ada} looks happy for the first time anyone can remember. Upstairs at the bakery, nobody is happy."
    }
  },
  {
    id: "top_the_rival",
    title: "The Primary",
    tags: ["rivals", "press"],
    when: { rank: "mayor" },
    speaker: "pol",
    slots: { pol: { person: "pol" } },
    background: "bg.street",
    text: "{pol}, an alderman you made, is telling the papers {pol.he} might run against you in the primary. {pol.he|cap} says it is [[about the schools|about the snow|about time]]. Everybody knows it is about the Club's slate.",
    left: {
      label: "Give {pol.him} a committee.",
      meters: { party: "+s", chest: "-m", scandal: "-s" },
      result: "{pol.first} gets the finance committee and stops talking to the papers. {pol.he|cap} starts talking to donors instead."
    },
    right: {
      label: "Dare {pol.him} to run.",
      meters: { approval: "+s", party: "-m", scandal: "+s" },
      add: { style_hardball: 1 },
      result: "You say it on the evening news. {pol.first} does not run. {pol.he|cap} does start keeping a notebook, like everyone else."
    }
  }
]);
