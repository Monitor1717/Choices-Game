// Story endings that are not part of an arc file: the Partners' vote, and a trip north
// to Port Calder. Each needs a condition that has built up over a life.
Game.pack("cartel").cards([

  {
    id: "partners_the_vote",
    title: "Unanimous",
    tags: ["orders", "rivals"],
    when: { rank: "patron", cast: { partners: { bond: { max: -2 } } }, turn: { min: 12 } },
    weight: 50,
    maxPerRun: 1,
    speaker: "partners",
    background: "bg.ranch",
    text: "The Partners have stopped coming to dinner. [[Two|Three]] families send regrets on the same stationery, and {ines} hears there will be a vote about you. A route to each family costs a fortune in product. Waiting [[costs loyalty|costs you loyalty|costs some loyalty]].",
    left: {
      label: "Give each family a route.",
      meters: { product: "-xl", loyalty: "+l" },
      cast: { partners: { bond: 2 } },
      result: "You give away the best route on the coast to each of them, one by one, at five dinners. The vote is postponed, indefinitely. You eat a lot of dinners."
    },
    right: {
      label: "Wait for the vote.",
      meters: { fear: "+s", loyalty: "-m" },
      end: "the_partners_vote",
      result: "You wait at the ranch with the gates open, for a week."
    }
  },
  {
    id: "dunleavy_the_trip_north",
    title: "Face to Face",
    tags: ["money", "rivals"],
    when: { rank: { min: "plaza_boss" }, cast: { dunleavy: { status: "active", bond: { min: 0 } } } },
    weight: 60,
    maxPerRun: 1,
    speaker: "dunleavy",
    background: "bg.docks",
    text: "{dunleavy} wants to settle next year's price face to face in Port Calder, [[in a warehouse on the docks|over clam chowder|in her late husband's office]]. Sending your best man [[costs product|costs you product|costs some product]]. Going north yourself brings heat.",
    left: {
      label: "Send your best man.",
      meters: { product: "-m", fear: "-s", heat: "-s" },
      result: "Your man goes north and comes back with a price, a raincoat, and a cold. {dunleavy} sends word that next time she'd like the principal."
    },
    right: {
      label: "Go north yourself.",
      meters: { product: "+m", heat: "+l" },
      end: "north_by_freighter",
      result: "You go north on a freighter, in a cabin with no window."
    }
  }
]);
