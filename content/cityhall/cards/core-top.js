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
    text: "Thirty inches, plows for [[half|a third|two thirds]] of the city. Club wards go first. {ward} voted against you and has [[a hospital|two schools|the bus garage]]. By need costs much Club favor. Club first costs many votes.",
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
    text: "The Governor's office will send the city [[forty|sixty|ninety]] million for schools if your aldermen vote for [[his road plan|a new prison downstate|his brother's racetrack]]. Delivering them costs Club favor. Saying no costs the schools that money.",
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
    text: "You lead the [[Saint Casimir's Day|Columbus Day|Labor Day]] parade. {pol}, who wants your job, has a bigger car right behind you. Moving {pol.him} back [[risks scandal|invites scandal|risks a scandal]]. Walking it all [[costs money|costs cash|costs you money]].",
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
    text: "{kubiak|cap} has [[forty|sixty|a hundred twelve]] names for city jobs, starting with {pol}'s son as {job}. He reminds you, warmly, who's who. Half [[costs Club favor|costs you Club favor|costs Club goodwill]]. All of it [[risks scandal|invites scandal|risks a scandal]].",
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
    text: "The city's [[baseball|football|hockey]] team will move to the suburbs unless Port Calder builds it a stadium, and the owner wants the city to pay. Paying costs a fortune. Refusing costs every fan's vote.",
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
    text: "{dorrance} critiques your city [[at funerals|in the Ledger|at the Club lunch]]: “Now, when I was Mayor.” Half the council follows him. Asking advice [[costs votes|costs you votes|costs some votes]]. A bridge in his name [[costs money|costs cash|costs you money]].",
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
