// Core cards for the middle ranks (Lieutenant and Plaza Boss): a crew, a route, a town.
// The first tag is the card's family. Sides are mixed: either side may be the careful one.
Game.pack("cartel").cards([

  {
    id: "mid_the_police_chief",
    title: "A Raise",
    tags: ["law", "money"],
    when: { rank: { min: "lieutenant", max: "plaza_boss" } },
    speaker: "chief",
    slots: { chief: { person: "cop" } },
    background: "bg.office",
    text: "{chief}, the police chief, wants a raise for [[a daughter's wedding|a new grandchild|a mother in the hospital]]. {chief.he|cap} hasn't arrested anyone important in [[four|three|five]] years. A raise [[costs product|costs you product|costs some product]]. Refusing [[costs loyalty|costs you loyalty|costs some loyalty]].",
    left: {
      label: "Refuse the raise.",
      meters: { fear: "+s", loyalty: "-s", product: "+m" },
      result: "{chief.first} says {chief.he} understands. {chief.he|cap} starts eating lunch with the federal police on Thursdays."
    },
    right: {
      label: "Give {chief.him} the raise.",
      meters: { product: "-m", heat: "-m" },
      result: "{chief.first} thanks you and arrests a pickpocket that afternoon, for the newspaper, so that everyone can see the police are working."
    }
  },
  {
    id: "mid_the_bridge",
    title: "The Bridge",
    tags: ["loads", "town"],
    when: { rank: { min: "lieutenant", max: "plaza_boss" } },
    speaker: "peralta",
    background: "bg.road",
    text: "[[The rains|A hurricane|The river]] took out the bridge on the [[road north|coast road|highway north]], and your trucks are stuck. {peralta} says the state will fix it in [[eight months|a year|two rainy seasons]]. Boats [[cost product|cost you product|cost some product]] and [[draw heat|bring heat|draw the heat]]. Paying for the bridge [[costs product|costs you product|costs some product]].",
    left: {
      label: "Use the fishing boats.",
      meters: { product: "-s", heat: "+s" },
      result: "Everything goes north in small boats, a little at a time. It costs three times as much. The fishermen have their best year in a decade."
    },
    right: {
      label: "Pay to fix the bridge.",
      meters: { product: "-s", fear: "+s", loyalty: "+s" },
      result: "The bridge reopens in five weeks, with a plaque that thanks the generous people of Puerto Garza. Everyone knows which people."
    }
  },
  {
    id: "mid_the_informant",
    title: "Who Is Talking",
    tags: ["crew", "law"],
    when: { rank: { min: "lieutenant", max: "plaza_boss" } },
    speaker: "runner",
    slots: { runner: { person: "gunman" } },
    background: "bg.night",
    text: "The federal police knew your last two loads early. You suspect {runner}, with a new truck and [[a girlfriend in the capital|English lessons|a brother out early]]. Killing him [[draws heat|brings heat|draws attention]]. A false load [[costs product|costs you product|costs some product]].",
    left: {
      label: "Have him killed.",
      meters: { fear: "+l", heat: "+m", product: "+m" },
      add: { style_violent: 1 },
      result: "{runner.first} goes for a drive to the salt flats and doesn't come back. His new truck sits outside his mother's house for a year."
    },
    right: {
      label: "Feed him a false load.",
      meters: { heat: "-m", product: "-m" },
      add: { style_quiet: 1 },
      result: "You tell {runner.first} about a load that doesn't exist. The federal police stop an empty truck. After that you just tell him less."
    }
  },
  {
    id: "mid_the_tuesday_price",
    title: "Tuesdays",
    tags: ["law", "money"],
    when: { rank: { min: "lieutenant" } },
    speaker: "ruelas",
    background: "bg.base",
    text: "{ruelas}'s Tuesday price went up [[again|by half|a little]]: the navy has [[a new admiral|new radar|a new boat]], and nerves are [[expensive|not cheap]]. He offers [[coffee|a cigar|a cold beer]]. Paying [[costs product|costs you product|costs some product]]. Threats draw heat.",
    left: {
      label: "Pay the new price.",
      meters: { product: "-m", heat: "-m" },
      result: "{ruelas} thanks you, and the navy spends every Tuesday on the other side of the bay, looking at rocks."
    },
    right: {
      label: "Threaten to expose him.",
      meters: { fear: "+s", heat: "+m", product: "+m" },
      result: "You remind him of every Tuesday for the last six years. He goes pale and keeps the old price. The next seizure is one of yours."
    }
  },
  {
    id: "mid_the_books",
    title: "The Hole",
    tags: ["money", "orders"],
    when: { rank: { min: "lieutenant", max: "plaza_boss" } },
    speaker: "ines",
    slots: { sum: { pool: "sum", tags: ["mid"] } },
    background: "bg.office",
    text: "{ines} found a hole in the books: {sum}, gone [[over six months|a little at a time|in round numbers]]. She's written a name, [[face down|under her coffee cup|under her hand]]. Reading it [[costs loyalty|costs you loyalty|costs some loyalty]]. Covering it [[costs product|costs you product|costs some product]].",
    left: {
      label: "Read the name.",
      meters: { fear: "+s", loyalty: "-s", product: "+m" },
      add: { style_violent: 1 },
      result: "It's a name you trusted. You deal with it the way the Company deals with these things, and {ines} closes the hole in her book."
    },
    right: {
      label: "Cover the loss yourself.",
      meters: { product: "-m", loyalty: "+m", heat: "-s" },
      cast: { ines: { bond: 1 } },
      result: "You pay it out of your own pocket. {ines} tears the paper in half without turning it over. You never find out whose name it was."
    }
  },
  {
    id: "mid_the_radio_names",
    title: "Friday",
    tags: ["town", "law"],
    when: { rank: { min: "lieutenant", max: "plaza_boss" } },
    speaker: "rosa",
    background: "bg.radio",
    text: "[[Every Friday|Every Friday night|On Fridays]] {rosa} reads the names of the dead on the radio. This Friday [[two|three]] were your men, and she said [[who they worked for|who they drove for|who paid them]]. A man to watch her [[draws heat|brings heat|draws the heat]]. Flowers [[cost fear|cost you fear|cost some fear]].",
    left: {
      label: "Send a man to watch her.",
      meters: { fear: "+m", heat: "+s" },
      result: "Your man sits in the station lobby during the show, reading a newspaper upside down. {rosa} reads the names louder."
    },
    right: {
      label: "Send flowers to the families.",
      meters: { loyalty: "-s", fear: "-m", heat: "-s" },
      add: { style_generous: 1 },
      result: "The families take the flowers. {rosa} reads the names of the senders on the radio, too. Yours is one of them."
    }
  },
  {
    id: "mid_the_village_beach",
    title: "Not Our Beach",
    tags: ["loads", "town"],
    when: { rank: { min: "lieutenant", max: "plaza_boss" } },
    speaker: "elder",
    slots: { elder: { person: "fisher" }, village: { pool: "village" } },
    background: "bg.beach",
    text: "The fishermen of {village} have voted, [[in the church|on the beach|at the school]], that no more loads land on their beach. {elder}, seventy, came to tell you. Landing anyway [[draws heat|brings heat|draws the heat]]. Moving [[costs product|costs you product|costs some product]] and fear.",
    left: {
      label: "Land there anyway.",
      meters: { product: "+m", fear: "+m", heat: "+m" },
      add: { style_violent: 1 },
      result: "The boats keep landing. The fishermen of {village} keep their nets in, and keep their faces turned to the sea while you work."
    },
    right: {
      label: "Find another beach.",
      meters: { product: "-s", fear: "-m", heat: "-m" },
      result: "You move the landings ten kilometers south, to a worse beach with worse rocks. {elder.first} sends you a fish every Christmas."
    }
  },
  {
    id: "mid_the_funeral_bill",
    title: "The Bill",
    tags: ["crew", "rituals"],
    when: { rank: { min: "lieutenant", max: "plaza_boss" } },
    speaker: "widow",
    slots: { widow: { person: "townie" }, dead: { person: "gunman" } },
    background: "bg.church",
    text: "{dead}, one of your men, was shot at a checkpoint. {widow.first} brings the funeral bill [[folded in four|in a plastic sleeve|clipped to his photo]]. Both choices cost product. Only the bill [[costs loyalty|costs you loyalty|costs some loyalty]].",
    left: {
      label: "Pay it, and a pension.",
      meters: { product: "-s", loyalty: "+m" },
      add: { style_generous: 1 },
      result: "You pay the bill and send an envelope every month. Your men hear about it before the week is out. It's the best money you spend all year."
    },
    right: {
      label: "Pay the bill. Only the bill.",
      meters: { product: "-s", loyalty: "-m" },
      result: "{widow.first} thanks you, exactly, the way she'd thank a bank. Your men hear about that too."
    }
  },
  {
    id: "mid_the_tailors_offer",
    title: "A Split",
    tags: ["rivals", "orders"],
    when: { rank: { min: "lieutenant" } },
    speaker: "tailor",
    background: "bg.cantina",
    text: "{tailor} proposes, through a [[cousin|priest|dentist]] [[you both use|you share|both sides use]], a split: [[his trucks on odd days, yours on even|his by day, yours by night|his north of the river]]. He sends a very good bottle. Refusing [[costs product|costs you product|costs some product]]. Considering [[costs loyalty|costs you loyalty|costs some loyalty]].",
    left: {
      label: "Refuse the split.",
      meters: { loyalty: "+m", product: "-s", heat: "-s" },
      result: "You send it back unopened. The Tailor sends word that he understands, and his trucks keep driving on every day of the week."
    },
    right: {
      label: "Keep the bottle. Consider it.",
      meters: { product: "+l", loyalty: "-m" },
      result: "It's a very good bottle. By the time it's empty, somebody at the ranch has heard that you opened it."
    }
  },
  {
    id: "mid_the_mayors_photo",
    title: "Ribbon",
    tags: ["town", "favors"],
    when: { rank: "plaza_boss" },
    speaker: "peralta",
    background: "bg.street",
    text: "{peralta} is [[cutting the ribbon on|opening|blessing]] the [[school|clinic wing|basketball court]] you paid for, and wants you in the [[second|third]] row of the photo. The photo [[draws heat|brings heat|draws attention]]. Skipping [[costs fear|costs you fear|costs some fear]].",
    left: {
      label: "Stand in the photo.",
      meters: { fear: "+m", heat: "+m", product: "+s" },
      result: "You're in the photo, a little out of focus. An analyst up north circles your face in red and pins it to a wall."
    },
    right: {
      label: "Skip the ceremony.",
      meters: { fear: "-s", heat: "-m" },
      result: "The photo in the paper shows {peralta}, the ribbon, and a very large pair of scissors. Nobody in Puerto Garza needs a caption."
    }
  },
  {
    id: "mid_the_new_lieutenant",
    title: "Ambition",
    tags: ["crew", "rivals"],
    when: { rank: "plaza_boss" },
    speaker: "rival",
    slots: { rival: { person: "gunman" } },
    background: "bg.cantina",
    text: "{rival}, a lieutenant, buys rounds and [[holds court at your table|sits in your chair when you're late|calls the chief by his first name]], like a man waiting. Humiliating him [[costs loyalty|costs you loyalty|costs some loyalty]]. Bad routes cost more.",
    left: {
      label: "Humiliate him at the cantina.",
      meters: { fear: "+s", loyalty: "-s" },
      result: "You make him pay for every round, all night, and then make him drive you home. He smiles the whole time. He's very good at smiling."
    },
    right: {
      label: "Bury him in bad routes.",
      meters: { product: "+m", loyalty: "-m" },
      result: "You give him the worst route on the coast. He runs it well, which is worse."
    }
  }
]);
