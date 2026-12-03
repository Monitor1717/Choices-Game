// The Pastor's own cards. A parish that votes the way you pray, a roof fund the Club
// is generous to, and one sermon you could preach. Three of them form the arc that can
// end in The Sermon.
Game.pack("cityhall").cards([

  // ---- Arc: The Sermon ----
  {
    id: "pas_the_school",
    title: "The School",
    arc: "pas_sermon",
    tags: ["money", "club"],
    when: { origin: "pastor", turn: { min: 5 } },
    weight: 50,
    maxPerRun: 1,
    speaker: "teddy",
    background: "bg.church",
    text: "The parish school needs a new [[building|roof and boiler|gymnasium]] or closes in June. {teddy} can find the money in a city fund for community centers, if the school is one on paper. That risks scandal. Raising it from the parish costs money and years.",
    left: {
      label: "Raise it from the parish.",
      meters: { chest: "-s", approval: "+s", scandal: "-s" },
      result: "Bake sales, raffles, a car wash, a man who sells his boat. It takes two years. The building is smaller. Everybody owns a brick."
    },
    right: {
      label: "Take the Club's money.",
      meters: { chest: "+m", party: "+m", scandal: "+s" },
      set: ["pas_club_money"],
      result: "The building goes up by September. The sign out front says Community Center in small letters and St. Casimir's School in large ones."
    }
  },
  {
    id: "pas_the_books",
    title: "The Books",
    arc: "pas_sermon",
    tags: ["money", "home"],
    when: { origin: "pastor", flags: { has: ["pas_club_money"] }, since: { pas_club_money: { min: 3 } } },
    weight: 50,
    maxPerRun: 1,
    speaker: "june",
    background: "bg.home",
    text: "{june} brings home the parish books: the community fund pays [[six|seven|five]] school workers and four who work nowhere, one {teddy}'s brother. Closing them [[risks scandal|invites scandal|risks a scandal]]. Asking Teddy [[costs Club favor|costs you Club favor|costs Club goodwill]].",
    left: {
      label: "Close the books.",
      meters: { scandal: "+s", party: "+m" },
      cast: { june: { bond: -1 } },
      result: "You close the books and put them on the shelf. {june} takes them down again, the next night, and reads them by herself."
    },
    right: {
      label: "Ask {teddy} about it.",
      meters: { party: "-m", scandal: "-s" },
      set: ["pas_troubled"],
      result: "{teddy} says the brother does a great deal of work, very quietly. You ask what kind. He changes the subject to the weather, for ten minutes."
    }
  },
  {
    id: "pas_the_sermon",
    title: "The Sunday Before",
    arc: "pas_sermon",
    tags: ["rituals", "club"],
    when: { origin: "pastor", flags: { has: ["pas_troubled"] }, since: { pas_troubled: { min: 3 } } },
    weight: 60,
    maxPerRun: 1,
    speaker: "narrator",
    background: "bg.church",
    text: "The Sunday before the election, {teddy} in the third pew. Two sermons in your pocket: [[the Good Samaritan|the loaves and fishes|the prodigal son]], or the four payroll names. The names cost the Club. The parable [[costs votes|costs you votes|costs some votes]].",
    left: {
      label: "Preach the second one.",
      meters: { party: "-l", approval: "+m" },
      end: "the_sermon",
      result: "You read the four names from the pulpit. {teddy} stands up in the third pew, and then sits back down, because everyone is looking."
    },
    right: {
      label: "Preach the Samaritan.",
      meters: { party: "+m", approval: "-m" },
      result: "It is a fine sermon. {teddy} shakes your hand at the door and says so. The other sermon stays in your pocket until it falls apart."
    }
  },

  // ---- The Pastor's other cards ----
  {
    id: "pas_the_bingo",
    title: "Bingo Night",
    tags: ["rituals", "precinct"],
    when: { origin: "pastor" },
    weight: 25,
    maxPerRun: 1,
    speaker: "narrator",
    background: "bg.church",
    text: "Bingo on Thursday pays for the heat in winter. This year the city says the parish needs a gaming license, which costs [[four hundred|six hundred|a thousand]] dollars and takes a year. {teddy} says a license is a thing the Club can lose.",
    left: {
      label: "Let the Club lose it.",
      meters: { party: "+m", scandal: "+m" },
      result: "The license arrives in the mail with no fee and no year. Bingo goes on. Every caller in the hall knows whose card won that one."
    },
    right: {
      label: "Pay the fee and wait.",
      meters: { chest: "-m", approval: "+s", scandal: "-m" },
      result: "No bingo for a year. The parish wears coats to Mass in January. {kowal} says it is good for the soul, and brings her own blanket."
    }
  },
  {
    id: "pas_the_funeral",
    title: "A Funeral",
    tags: ["rituals", "club"],
    when: { origin: "pastor", turn: { min: 6 } },
    weight: 25,
    maxPerRun: 1,
    speaker: "narrator",
    slots: { pol: { person: "pol" } },
    background: "bg.church",
    text: "{pol}, [[forty|thirty-five|fifty]] years at the Club, has died, and the family wants you to call {pol.him} good from the pulpit. Saying good [[costs votes|costs you votes|costs some votes]]. Saying loved [[costs Club favor|costs you Club favor|costs Club goodwill]].",
    left: {
      label: "Say {pol.he} was a good man.",
      meters: { party: "+m", approval: "-s" },
      result: "You say it, and you find a few true things to say it with. {kubiak|cap} is in the front pew. He nods at the right moments."
    },
    right: {
      label: "Say {pol.he} was loved.",
      meters: { approval: "+s", party: "-s" },
      result: "You say {pol.he} was loved, which is true, and nothing about whether {pol.he} was good. Everyone in the pews notices which word you chose."
    }
  },
  {
    id: "pas_the_pantry",
    title: "The Pantry",
    tags: ["home", "favors"],
    when: { origin: "pastor", rank: { min: "alderman" } },
    weight: 25,
    maxPerRun: 1,
    speaker: "narrator",
    background: "bg.church",
    text: "The basement pantry feeds [[four hundred|three hundred|five hundred]] families. The Club wants a slate card in every bag, just in October. Clean bags cost Club favor. Cards risk scandal.",
    left: {
      label: "Keep the bags clean.",
      meters: { approval: "+m", party: "-m", scandal: "-s" },
      result: "The bags go out with bread and nothing else. The Club's precinct workers stand outside on the sidewalk instead, and hand the cards out there."
    },
    right: {
      label: "Put the cards in.",
      meters: { party: "+m", scandal: "+s", approval: "-s" },
      result: "Every bag gets a slate card. Your ward comes in by a margin even {kubiak} remarks on. The volunteers stop meeting your eye."
    }
  }
]);
