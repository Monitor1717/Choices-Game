// Demotion (DESIGN.md 14.16 and 23.3). Here it is losing the seat or the Club's
// backing. One called-in card per rank above Volunteer, named by that rank's `demote`
// rule in pack.js: step down, or refuse and pay in the meters that are already low.
// Then two cards that demote directly, and cards for a career climbing back.
Game.pack("cityhall").cards([

  // ---- Called in: one per rank ----
  {
    id: "demote_captain",
    kind: "demotion",
    title: "The Clipboard",
    tags: ["precinct", "club"],
    speaker: "teddy",
    background: "bg.club",
    text: "{teddy} says your precinct came in light twice. A [[nephew|godson|son-in-law]] of somebody's wants your book. Handing it back costs your rank. Keeping it [[costs votes|costs you votes|costs some votes]] and Club favor.",
    left: {
      label: "Hand back the book.",
      rank: "down",
      meters: { party: "+s" },
      result: "You give him the book with every name in it and every note in the margins. The new captain calls you twice the first week, for directions."
    },
    right: {
      label: "Keep the book.",
      meters: { party: "-m", approval: "-m" },
      result: "You keep the book. {teddy} sends the new captain door to door anyway, with a list he made from memory. The voters get two visits and like neither."
    }
  },
  {
    id: "demote_alderman",
    kind: "demotion",
    title: "Off the Ward Slate",
    tags: ["club", "orders"],
    speaker: "kubiak",
    background: "bg.club",
    text: "{kubiak|cap} says the Club is slating someone else for your ward this time: [[younger, quieter, better liked|a dentist with a nice smile|a war hero with no opinions]]. He would be glad to have you back as a precinct captain. Running without the slate costs money and Club favor.",
    left: {
      label: "Take the precinct.",
      rank: "down",
      meters: { party: "+s" },
      result: "You clean out your council office in a single box. The new alderman keeps your chair, and asks your advice twice, in public, to be seen asking."
    },
    right: {
      label: "Run without the slate.",
      meters: { party: "-m", chest: "-m" },
      result: "You keep the seat by four hundred votes, with no money and no Club. {kubiak|cap} sends congratulations. He does not send anything else, ever."
    }
  },
  {
    id: "demote_council_president",
    kind: "demotion",
    title: "The Gavel",
    tags: ["club", "rivals"],
    speaker: "kubiak",
    background: "bg.chamber",
    text: "The council won [[three|four|two]] votes without you. {kubiak|cap} wants the gavel for someone it follows. Giving it up costs your rank. Fighting [[costs votes|costs you votes|costs some votes]] and [[risks scandal|invites scandal|risks a scandal]].",
    left: {
      label: "Give up the gavel.",
      rank: "down",
      meters: { party: "+s" },
      result: "You hand the gavel to your successor at the start of the next meeting. The council applauds, a little longer than you would like."
    },
    right: {
      label: "Count the votes yourself.",
      meters: { party: "-m", approval: "-m", scandal: "+s" },
      result: "You keep the gavel by one vote, a vote you pay for with a firehouse nobody needs. {delia} finds the firehouse by Friday."
    }
  },
  {
    id: "demote_mayor",
    kind: "demotion",
    title: "Someone Else in the Primary",
    tags: ["club", "rivals"],
    speaker: "kubiak",
    background: "bg.club",
    text: "{kubiak|cap} says the city has stopped liking you, and the Club has a candidate for the primary. Step aside and the council presidency is yours again, and the Club says you chose it. Running against its candidate costs money and Club favor.",
    left: {
      label: "Step aside.",
      rank: "down",
      meters: { party: "+s" },
      result: "You announce it on the City Hall steps: family, health, new challenges. The new Mayor gives you the best office on the council floor."
    },
    right: {
      label: "Run in the primary.",
      meters: { party: "-m", chest: "-m", approval: "+s" },
      result: "You run against the Club's own candidate. The Club spends what it has always spent on you, on him. You win the primary by a whisker."
    }
  },

  // ---- Direct demotions ----
  {
    id: "dem_the_recount",
    title: "The Recount",
    tags: ["precinct", "rivals"],
    when: { rank: { min: "alderman", max: "council_president" }, meters: { approval: { max: 30 } } },
    weight: 8,
    maxPerRun: 1,
    speaker: "narrator",
    slots: { street: { pool: "street" } },
    background: "bg.precinct",
    text: "You lose your ward by [[nine|seven|twelve]] votes, and the recount finds a box of ballots behind the [[boiler|water heater|furnace]] of a school on {street}. {teddy} says the box is whatever the Club says it is. Counting it risks scandal. Conceding costs the ward.",
    left: {
      label: "Count the found box.",
      meters: { scandal: "+m", party: "+s" },
      result: "The box counts. You win by two. Your opponent keeps a photograph of the box on the wall, and brings it to every debate."
    },
    right: {
      label: "Concede the ward.",
      rank: "down",
      meters: { approval: "+m", scandal: "-s" },
      result: "You concede on the courthouse steps. People who never voted for you send letters about it. The Club finds you a precinct, as a courtesy."
    }
  },
  {
    id: "dem_the_sick_spouse",
    title: "Time at Home",
    tags: ["home"],
    when: { rank: { min: "council_president" }, cast: { june: { status: "active" } } },
    weight: 8,
    maxPerRun: 1,
    speaker: "june",
    background: "bg.home",
    text: "{june}'s specialist wants her [[twice a week|every Tuesday|three mornings a week]] for a year, two hours by bus. A staffer [[costs votes|costs you votes|costs some votes]]. Stepping down costs your rank and money.",
    left: {
      label: "Send a staffer with her.",
      meters: { party: "+s", approval: "-s", chest: "+m" },
      cast: { june: { bond: -1 } },
      result: "The staffer brings her magazines and remembers how she takes her coffee. {june} reports this at dinner every week, in detail."
    },
    right: {
      label: "Step down and go with her.",
      rank: "down",
      meters: { approval: "+m", chest: "-m" },
      cast: { june: { bond: 1 } },
      result: "You step down a rank and learn the hospital's parking garage by heart. She gets better, slowly. The ward sends a card signed by four hundred people."
    }
  },

  // ---- After a demotion ----
  {
    id: "dem_after_the_desk",
    title: "Your Old Desk",
    tags: ["precinct", "club"],
    when: { flags: { has: ["demoted"] } },
    maxPerRun: 1,
    speaker: "narrator",
    slots: { pol: { person: "pol" }, street: { pool: "street" } },
    background: "bg.hall",
    text: "{pol} has your old office and asks how you got {street}'s [[potholes|streetlights|garbage]] fixed, like asking an aunt for a recipe. Silence [[costs Club favor|costs you Club favor|costs Club goodwill]]. Teaching [[costs votes|costs you votes|costs some votes]].",
    left: {
      label: "Let {pol.him} figure it out.",
      meters: { approval: "+s", party: "-m" },
      result: "{pol.he|cap} figures it out in a month, the hard way. The voters on {street} remember who used to do it faster."
    },
    right: {
      label: "Tell {pol.him} how.",
      meters: { party: "+m", approval: "-s" },
      result: "You draw {pol.him} a map of who to call and what to promise. {pol.he|cap} takes notes. The work gets done. The credit goes to {pol.him}."
    }
  },
  {
    id: "dem_after_teddy",
    title: "No Hard Feelings",
    tags: ["club"],
    when: { flags: { has: ["demoted"] }, cast: { teddy: { status: "active" } } },
    maxPerRun: 1,
    speaker: "teddy",
    background: "bg.diner",
    text: "{teddy} buys you [[breakfast|lunch|a beer]]: nothing personal, the Club forgets. Are you still with it? Yes [[costs votes|costs you votes|costs some votes]]. Thinking it over [[costs Club favor|costs you Club favor|costs Club goodwill]].",
    left: {
      label: "Say you are still with them.",
      meters: { party: "+m", approval: "-s" },
      cast: { teddy: { bond: 1 } },
      result: "“Good,” he says, and pays. He tells three people at the Club that you took it like a professional. That is the highest thing he says about anyone."
    },
    right: {
      label: "Say you are thinking it over.",
      meters: { approval: "+s", party: "-m" },
      cast: { teddy: { bond: -1 } },
      result: "He nods, and lets you pay. He is still nodding when he leaves, like a man memorizing something."
    }
  },
  {
    id: "dem_after_the_diner",
    title: "Coffee with the Voters",
    tags: ["precinct", "home"],
    when: { flags: { has: ["demoted"] }, turn: { min: 6 } },
    maxPerRun: 1,
    speaker: "narrator",
    slots: { voter: { person: "voter" }, street: { pool: "street" } },
    background: "bg.diner",
    text: "No office now, so you breakfast at the {street} diner. {voter} sits down with a list you were once too busy for. Writing it down [[costs money|costs cash|costs you money]]. Just eating [[costs votes|costs you votes|costs some votes]].",
    left: {
      label: "Write every one down.",
      meters: { approval: "+m", chest: "-s" },
      result: "You fill a notebook. By spring half the diner brings you lists. The Club notices that half the diner is a lot of votes."
    },
    right: {
      label: "Say you are just eating.",
      meters: { chest: "+s", approval: "-m" },
      result: "{voter.he|cap} goes back to {voter.his} table. The diner gets a little quieter when you come in after that."
    }
  },
  {
    id: "dem_after_the_climb",
    title: "The Second Time Up",
    tags: ["club", "rivals"],
    when: { flags: { has: ["demoted"] }, turn: { min: 10 } },
    maxPerRun: 1,
    speaker: "club",
    background: "bg.club",
    text: "The Club is talking about you again, [[upstairs|at the spring dinner|over cards]]. You came back faster than anyone expected, and they would like to know whose votes you came back with. Thanking the voters costs Club favor. Thanking the Club costs votes.",
    left: {
      label: "Thank the voters.",
      meters: { approval: "+m", party: "-m" },
      result: "You thank the voters, by name, ward by ward. Upstairs above the bakery, somebody writes the names down."
    },
    right: {
      label: "Thank the Club.",
      meters: { party: "+m", approval: "-m" },
      result: "You thank the Club in a speech at the spring dinner. You mean about half of it. The half you mean gets the most applause."
    }
  }
]);
