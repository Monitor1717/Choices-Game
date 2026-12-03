// More core cards for the middle ranks (Lieutenant and Plaza Boss).
// Sides are mixed: either side may be the careful one.
Game.pack("cartel").cards([

  {
    id: "mid_the_customs_man",
    title: "Paperwork",
    tags: ["loads", "law"],
    when: { rank: { min: "lieutenant", max: "plaza_boss" } },
    speaker: "agent",
    slots: { agent: { person: "townie" }, cover: { pool: "cover" } },
    background: "bg.docks",
    text: "{agent}, new at customs, has [[held|opened|flagged]] a container of {cover} [[six days|a week|nine days]], with a [[clipboard|stamp]] and no price. Writing it off [[costs product|costs you product|costs some product]]. Finding {agent.his} price [[draws heat|brings heat|draws attention]].",
    left: {
      label: "Let the container go.",
      meters: { product: "-m", heat: "-s" },
      result: "You write off the container. {agent.first} finds what's under the {cover} and gets {agent.his} photo in the [[paper|national paper|capital's paper]]. You get a quiet month."
    },
    right: {
      label: "Find a way to buy {agent.him}.",
      meters: { fear: "+s", heat: "+s", product: "+m" },
      add: { style_quiet: 1 },
      result: "{agent.his|cap} price turns out to be [[a sister's visa|a son's hospital bill|a transfer home to the capital]]. The container leaves that night. {agent.first} never looks at you again."
    }
  },
  {
    id: "mid_the_two_crews",
    title: "Two Crews",
    tags: ["crew", "orders"],
    when: { rank: { min: "lieutenant", max: "plaza_boss" } },
    speaker: "narrator",
    slots: { a: { person: "gunman" }, b: { person: "gunman" } },
    background: "bg.cantina",
    text: "{a} and {b} each claim the [[dance hall money|car wash money|cut from the last boat]], with [[four|five|six]] men each in the cantina. Splitting it [[costs fear|costs you fear|costs some fear]]. Picking one [[costs loyalty|costs you loyalty|costs some loyalty]].",
    left: {
      label: "Split it down the middle.",
      meters: { fear: "-m", loyalty: "+s", heat: "-s" },
      result: "Neither of them is happy, which means you did it right. {a.first} leaves first. {b.first} [[pays the tab|breaks a chair on the way out|takes the last bottle]]."
    },
    right: {
      label: "Give it all to {a.first}.",
      meters: { fear: "+m", loyalty: "-m" },
      result: "{a.first} buys a round for the whole cantina. {b.first} drinks his, slowly, [[watching you over the glass|without saying a word|smiling at nobody]]."
    }
  },
  {
    id: "mid_the_school",
    title: "A New School",
    tags: ["town", "favors"],
    when: { rank: { min: "lieutenant", max: "plaza_boss" } },
    speaker: "teacher",
    slots: { teacher: { person: "townie" }, village: { pool: "village" } },
    background: "bg.street",
    text: "{teacher} has [[forty|fifty]] children under a leaking roof and asks you for a school, [[in person|with a list]]. Either way [[costs product|costs you product|costs some product]]. Your name on it buys fear. No plaque costs some.",
    left: {
      label: "Build it with your name on it.",
      meters: { product: "-m", fear: "+m" },
      result: "The children learn to read under your name, [[painted in blue|carved over the door|on a brass plaque]]. A reporter from the capital photographs it."
    },
    right: {
      label: "Build it without a plaque.",
      meters: { product: "-m", fear: "-s" },
      add: { style_generous: 1 },
      result: "The school opens in [[the spring|four months|time for the new year]]. {teacher.first} doesn't thank you. {teacher.he|cap} sends you the children's drawings of it."
    }
  },
  {
    id: "mid_the_body_on_the_beach",
    title: "The Beach",
    tags: ["law", "rivals"],
    when: { rank: { min: "lieutenant", max: "plaza_boss" } },
    speaker: "narrator",
    slots: { village: { pool: "village" } },
    background: "bg.beach",
    text: "Your man washed up at {village} [[this morning|with the tide]] with the Tailor's [[mark|calling card|kind of knot]]. The village watches. Revenge [[draws heat|brings heat|draws attention]]. Silence [[costs fear|costs you fear|costs some fear]].",
    left: {
      label: "Kill one of the Tailor's men.",
      meters: { fear: "+m", heat: "+m", loyalty: "-s" },
      add: { style_violent: 1 },
      result: "One of the Tailor's men washes up on his own beach [[two days later|by the weekend|on Sunday]]. {rosa} reads both names on Friday, one after the other."
    },
    right: {
      label: "Bury him. Say nothing.",
      meters: { fear: "-m", heat: "-m" },
      result: "You pay for the funeral and send no message to anyone. The Tailor takes your silence for exactly what it is, and [[waits|sends a second one|moves a truck onto your road]]."
    }
  },
  {
    id: "mid_the_landing_strip",
    title: "The Strip",
    tags: ["loads", "town"],
    when: { rank: { min: "lieutenant", max: "plaza_boss" } },
    speaker: "farmer",
    slots: { farmer: { person: "fisher" } },
    background: "bg.ranch",
    text: "{farmer} has a [[sorghum field|cattle pasture|melon farm]] long enough for a small plane, and the Company wants it for [[one night a month|two nights a month|a season]]. {farmer.first} doesn't want to sell. Forcing {farmer.him} [[draws heat|brings heat|draws the heat]]. Renting [[costs product|costs you product|costs some product]].",
    left: {
      label: "Force him to sell.",
      meters: { product: "+m", fear: "+s", heat: "+m" },
      add: { style_violent: 1 },
      result: "{farmer.first} signs, [[with a shaking hand|without reading it|in front of his sons]], and moves his family to his brother's house in town."
    },
    right: {
      label: "Rent the field fairly.",
      meters: { product: "-s", loyalty: "+s", heat: "-m" },
      result: "{farmer.first} takes the money, buys [[a new tractor|six heifers|a pickup]], and plants a row of trees down one side so the road can't see the lights."
    }
  },
  {
    id: "mid_the_doctor",
    title: "House Call",
    tags: ["crew", "favors"],
    when: { rank: { min: "lieutenant" } },
    speaker: "doctor",
    slots: { doctor: { person: "townie" } },
    background: "bg.clinic",
    text: "Your man has a bullet in [[his thigh|his shoulder|his side]]. {doctor} will come [[after dark|if nobody watches]] for [[an ambulance|a generator|a second nurse]]. Paying [[costs product|costs you product|costs some product]]. Refusing [[costs loyalty|costs you loyalty|costs some loyalty]].",
    left: {
      label: "Pay the doctor's price.",
      meters: { product: "-s", loyalty: "+m" },
      result: "{doctor.first} digs the bullet out on your kitchen table with a flashlight in [[{doctor.his} teeth|your hand|the cook's hand]]. The clinic gets its wish in a month."
    },
    right: {
      label: "Refuse. Cite {doctor.his} oath.",
      meters: { fear: "+s", loyalty: "-m", product: "+s" },
      result: "{doctor.first} comes, works, and leaves without a word. The clinic stops answering when your men call, [[politely|every time|for a year]]."
    }
  },
  {
    id: "mid_the_drought",
    title: "No Rain",
    tags: ["town", "money"],
    when: { rank: { min: "lieutenant", max: "plaza_boss" } },
    speaker: "narrator",
    background: "bg.road",
    text: "No rain [[since April|for five months|all season]]. The [[melon farms|bean fields|cattle ranches]] are dying, and every idle farmhand can drive. Water trucks cost product. Hiring them all [[draws heat|brings heat|draws attention]].",
    left: {
      label: "Send water trucks.",
      meters: { product: "-m", fear: "-s", heat: "-m" },
      add: { style_generous: 1 },
      result: "Water trucks come up the coast road every week, [[unpainted|with no names on them|before dawn]]. The farmers know whose. The cattle drink."
    },
    right: {
      label: "Hire every driver.",
      meters: { product: "+m", heat: "+m", loyalty: "-s" },
      result: "You hire [[forty|fifty|thirty]] new drivers in a month. Half of them are very good. One of them is working for the federal police."
    }
  },
  {
    id: "mid_the_sister",
    title: "The Sister",
    tags: ["home", "orders"],
    when: { rank: { min: "lieutenant" } },
    speaker: "narrator",
    background: "bg.home",
    text: "Your sister's husband [[drinks|gambles|hits her]], and [[the family|the street|the church]] knows. Your mother asked, [[twice|at Sunday lunch]]. Roughing him up [[draws heat|brings heat|draws attention]]. Paying him off [[costs product|costs you product|costs some product]].",
    left: {
      label: "Have your men rough him up.",
      meters: { fear: "+s", heat: "+s", product: "+m" },
      add: { style_violent: 1 },
      result: "Your men have the word with him behind the [[pool hall|bus station|church]]. He's very careful with your sister after that. He's very careful with everything."
    },
    right: {
      label: "Pay him to leave town.",
      meters: { product: "-m", loyalty: "-s", heat: "-s" },
      result: "He takes the money and a bus ticket north, and sends a postcard [[from the border|once|at Christmas]]. Your sister cries for a week, and then she stops."
    }
  },
  {
    id: "mid_the_journalist_question",
    title: "A Question",
    tags: ["law", "town"],
    when: { rank: { min: "lieutenant", max: "plaza_boss" } },
    speaker: "rosa",
    background: "bg.radio",
    text: "{rosa} asks [[through a priest|on a napkin|through a cousin]] where your men were when [[a café burned|a boy disappeared|a nurse was shot]], and will read your answer on air. Silence [[draws heat|brings heat|draws attention]]. The truth [[costs fear|costs you fear|costs some fear]].",
    left: {
      label: "Ignore the question.",
      meters: { fear: "+s", loyalty: "+s", heat: "+s" },
      result: "She reads the question on the air anyway, and then [[thirty seconds of silence|the sound of the clock|nothing, for a long time]] where your answer would have gone."
    },
    right: {
      label: "Answer her truthfully.",
      meters: { fear: "-m", heat: "+s" },
      result: "Your men weren't there. She reads that on the air, then names the company whose men were. The Tailor doesn't send her a thank-you."
    }
  },
  {
    id: "mid_the_bus_station",
    title: "Arrivals",
    tags: ["watch", "rivals"],
    when: { rank: { min: "lieutenant", max: "plaza_boss" } },
    speaker: "narrator",
    background: "bg.street",
    text: "[[Nine|Eleven|Twelve]] young men got off the night bus [[this week|since Sunday]], [[all with new boots|none with luggage|same haircut]]. Watching [[costs product|costs you product|costs some product]]. Meeting the next bus [[draws heat|brings heat|draws attention]].",
    left: {
      label: "Watch them. Wait.",
      meters: { fear: "-s", heat: "-s", product: "-m" },
      add: { style_quiet: 1 },
      result: "You watch them for two weeks. They're the Tailor's. They're also [[bored|homesick|very young]], and four of them take the bus back south."
    },
    right: {
      label: "Send men to meet the next bus.",
      meters: { fear: "+m", heat: "+s", product: "+m" },
      add: { style_violent: 1 },
      result: "The next bus is met by your men. Nobody gets off. The driver turns around [[in the station|at the edge of town|without stopping]] and drives back south."
    }
  },
  {
    id: "mid_the_navy_dinner",
    title: "Officers' Ball",
    tags: ["law", "rituals"],
    when: { rank: { min: "lieutenant" } },
    speaker: "ruelas",
    background: "bg.base",
    text: "{ruelas} invites you to the base's [[anniversary ball|Navy Day dinner|change of command]] as a [[local businessman|friend of the navy]]. There'll be [[a photographer|a seating chart]]. Going [[draws heat|brings heat|draws attention]]. A gift [[costs fear|costs you fear|costs some fear]].",
    left: {
      label: "Send a gift instead.",
      meters: { product: "-s", heat: "-m", fear: "-s" },
      result: "You send [[a case of good whiskey|a new flag|a marimba band]]. {ruelas} raises a glass to an absent friend. Only two people at the table know who he means."
    },
    right: {
      label: "Go to the ball.",
      meters: { fear: "+m", heat: "+m", loyalty: "+s" },
      result: "You dance with the admiral's wife. She's very good. The admiral watches the whole time, and the next morning asks {ruelas} who you are."
    }
  },
  {
    id: "mid_the_first_grandchild",
    title: "A Baptism",
    tags: ["home", "rituals"],
    when: { rank: { min: "lieutenant" }, age: { min: 40 } },
    speaker: "anselmo",
    background: "bg.church",
    text: "Your [[first|newest|youngest]] grandchild is being baptized, and {anselmo} asks [[at the font|in a whisper]] that your men wait outside [[this once|for the child]]. Bringing them [[draws heat|brings heat|draws attention]]. Leaving them [[costs fear|costs you fear|costs some fear]].",
    left: {
      label: "Leave your men outside.",
      meters: { fear: "-m", heat: "-m" },
      result: "Your men wait in the trucks. The church is full of people you haven't seen in years, who came because the men were outside."
    },
    right: {
      label: "Bring your men in.",
      meters: { fear: "+m", loyalty: "+s", heat: "+m" },
      result: "Your men stand along the back wall, [[sweating in their jackets|with their hands folded|very still]]. The baby cries the whole time. So does your daughter."
    }
  }
]);
