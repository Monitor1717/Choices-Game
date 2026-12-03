// Core cards for the chair: the Mayor's whole city, the Club itself, the state
// capital, and the people who want the office.
Game.pack("cityhall").cards([

  {
    id: "top_the_snowstorm",
    title: "The Blizzard",
    tags: ["orders", "precinct"],
    when: { rank: "mayor" },
    speaker: "narrator",
    slots: { ward: { pool: "ward" } },
    background: "bg.night",
    text: "Thirty inches overnight, and the city has plows enough for [[half|a third of|two thirds of]] it. The Club's wards always go first. {ward} voted against you, and it has [[a hospital|two schools|the bus garage]].",
    left: {
      label: "Plow by need, not by vote.",
      meters: { approval: "+m", party: "-l" },
      result: "The hospital's street is clear by dawn. Three ward bosses are not. They come to see you, together, in boots."
    },
    right: {
      label: "Plow the Club's wards first.",
      meters: { party: "+m", approval: "-l" },
      add: { style_hardball: 1 },
      result: "An ambulance gets stuck on a side street in {ward}. The patient is fine. The photograph of the ambulance is not."
    }
  },
  {
    id: "top_the_governor",
    title: "The Capital",
    tags: ["money", "club"],
    when: { rank: "mayor" },
    speaker: "narrator",
    background: "bg.office",
    text: "The Governor's office will send the city [[forty|sixty|ninety]] million for schools if your aldermen vote for [[his road plan|a new prison downstate|his brother's racetrack]]. The Club's aldermen would rather not.",
    left: {
      label: "Deliver the votes.",
      meters: { chest: "+m", party: "-m" },
      result: "The money arrives for the schools. So does a list from the Club of what the aldermen would like in return."
    },
    right: {
      label: "Let the Club say no.",
      meters: { party: "+m", chest: "-s", approval: "-s" },
      result: "The Governor's office says it understands, and sends the money to a city two hundred miles away that also has schools."
    }
  },
  {
    id: "top_the_parade",
    title: "The Parade",
    tags: ["rituals", "precinct"],
    when: { rank: "mayor" },
    speaker: "narrator",
    slots: { pol: { person: "pol" } },
    background: "bg.street",
    text: "Every year the Mayor marches at the front of the [[Saint Casimir's Day|Columbus Day|Labor Day]] parade. This year {pol}, an alderman who wants your job, has bought a bigger car and plans to drive it right behind you.",
    left: {
      label: "Move {pol.him} to the back.",
      meters: { party: "+m", scandal: "+s", approval: "-m" },
      add: { style_hardball: 1 },
      result: "{pol.first} ends up behind the sanitation trucks. {pol.he|cap} smiles the whole way, which is how you know it worked."
    },
    right: {
      label: "Walk the whole route.",
      meters: { approval: "+m", chest: "-s", scandal: "-s" },
      result: "You walk four miles and shake every hand you can reach. {pol.first} waves from the car. The crowd notices who walked."
    }
  },
  {
    id: "top_the_chairman",
    title: "Upstairs",
    tags: ["club", "orders"],
    when: { rank: "mayor" },
    speaker: "kubiak",
    slots: { pol: { person: "pol" }, job: { pool: "job" } },
    background: "bg.club",
    text: "{kubiak} has a list of [[forty|sixty|a hundred and twelve]] names for city jobs, starting with {pol}'s son as {job}. You are the Mayor. He is the Chairman. He reminds you of the difference, warmly.",
    left: {
      label: "Hire half the list.",
      meters: { party: "-m", scandal: "-s" },
      cast: { kubiak: { bond: -1 } },
      result: "{kubiak} accepts the half without a word. Then he sends you the other half again, with the names in a different order."
    },
    right: {
      label: "Hire the whole list.",
      meters: { party: "+m", scandal: "+m" },
      result: "Every name starts on Monday. {ada} finds out by Tuesday. She does not say anything yet."
    }
  },
  {
    id: "top_the_stadium",
    title: "The Stadium",
    tags: ["money", "press"],
    when: { rank: "mayor" },
    speaker: "narrator",
    background: "bg.waterfront",
    text: "The city's [[baseball|football|hockey]] team says it will move to the suburbs unless Port Calder builds it a new stadium. The owner would like the city to pay. He has said so on every channel, and the fans are listening.",
    left: {
      label: "Let them move.",
      meters: { chest: "+m", approval: "-l" },
      result: "The team moves eleven miles. You are booed at every game you attend, which is none."
    },
    right: {
      label: "Build the stadium.",
      meters: { approval: "+m", chest: "-l" },
      result: "The team stays. The stadium is beautiful and costs twice the estimate. The owner names a luxury box after you."
    }
  },
  {
    id: "top_the_ghost_of_dorrance",
    title: "Twenty Years",
    tags: ["club", "rituals"],
    when: { rank: "mayor", cast: { dorrance: { status: "active" } } },
    speaker: "dorrance",
    background: "bg.home",
    text: "{dorrance} has opinions about how you are running his city. He shares them [[at funerals|with the Ledger|at the Club's Tuesday lunch]], always starting with “Now, when I was Mayor.” Half the council still takes his calls, and votes the way he talks.",
    left: {
      label: "Ask him for advice.",
      meters: { party: "+m", approval: "-s" },
      cast: { dorrance: { bond: 1 } },
      result: "He talks for three hours and is right about most of it. The papers say you are his puppet."
    },
    right: {
      label: "Name a bridge after him.",
      meters: { chest: "-s", approval: "+s" },
      result: "It is a lovely little bridge. He cuts the ribbon himself, and stops giving interviews, mostly."
    }
  }
]);
