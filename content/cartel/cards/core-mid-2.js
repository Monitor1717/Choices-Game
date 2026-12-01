// More core cards for the middle ranks (Lieutenant and Plaza Boss).
// Restraint on the left where there is a restrained choice.
Game.pack("cartel").cards([

  {
    id: "mid_the_customs_man",
    title: "Paperwork",
    tags: ["loads", "law"],
    when: { rank: { min: "lieutenant", max: "plaza_boss" } },
    speaker: "agent",
    slots: { agent: { person: "townie" }, cover: { pool: "cover" } },
    background: "bg.docks",
    text: "{agent}, the new customs inspector at the free port, has [[held|opened|flagged]] a container of {cover} for [[six days|a week|nine days]]. {agent.he|cap} has a [[clipboard|stamp|checklist]] and no price. Everybody has a price, {tavo} says. {agent.first} hasn't found {agent.his} yet.",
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
    text: "{a} and {b} both say the [[money from the dance hall|money from the car wash|cut from the last boat]] is theirs. They have each brought [[four|five|six]] men to the cantina to say it. The cantina owner has [[taken down the mirror|hidden the good bottles|sent his daughter home]].",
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
    text: "{teacher}, the only teacher in {village}, has [[forty|thirty-eight|fifty]] children in one room with a roof that leaks. {teacher.he|cap} has come to ask you for a new school, [[in person|on the bus|with a list]], because the government said no [[twice|three times|in writing]].",
    left: {
      label: "Build it without a plaque.",
      meters: { product: "-m", fear: "-s" },
      add: { style_generous: 1 },
      result: "The school opens in [[the spring|four months|time for the new year]]. {teacher.first} doesn't thank you. {teacher.he|cap} sends you the children's drawings of it."
    },
    right: {
      label: "Build it with your name on it.",
      meters: { product: "-m", fear: "+m" },
      result: "The children learn to read under your name, [[painted in blue|carved over the door|on a brass plaque]]. A reporter from the capital photographs it."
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
    text: "A body washed up on the beach at {village} [[this morning|at dawn|with the tide]], with the Tailor's [[mark|calling card|kind of knot]] on it. The man was yours. The whole village is standing on the sand, [[waiting for the police|watching the water|not touching anything]].",
    left: {
      label: "Bury him. Say nothing.",
      meters: { fear: "-m", heat: "-m" },
      result: "You pay for the funeral and send no message to anyone. The Tailor takes your silence for exactly what it is, and [[waits|sends a second one|moves a truck onto your road]]."
    },
    right: {
      label: "Kill one of the Tailor's men.",
      meters: { fear: "+m", heat: "+m", loyalty: "-s" },
      add: { style_violent: 1 },
      result: "One of the Tailor's men washes up on his own beach [[two days later|by the weekend|on Sunday]]. {rosa} reads both names on Friday, one after the other."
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
    text: "{farmer} has a [[sorghum field|cattle pasture|melon farm]] long enough and flat enough for a small plane. The Company wants it for [[one night a month|two nights a month|a season]]. {farmer.first} says the cows won't like it. {farmer.first} means {farmer.he} won't.",
    left: {
      label: "Rent the field fairly.",
      meters: { product: "-s", loyalty: "+s", heat: "-m" },
      result: "{farmer.first} takes the money, buys [[a new tractor|six heifers|a pickup]], and plants a row of trees down one side so the road can't see the lights."
    },
    right: {
      label: "Force him to sell.",
      meters: { product: "+m", fear: "+s", heat: "+m" },
      add: { style_violent: 1 },
      result: "{farmer.first} signs, [[with a shaking hand|without reading it|in front of his sons]], and moves his family to his brother's house in town."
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
    text: "One of your men has a bullet in [[his thigh|his shoulder|his side]] and can't go to a hospital. {doctor}, from the clinic, will come [[if you send a car|after dark|if nobody watches]], but {doctor.he} wants something in return: [[an ambulance|a generator|a second nurse]] for the clinic.",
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
    text: "[[No rain|Not a drop of rain]] [[since April|for five months|all season]]. The [[melon farms|bean fields|cattle ranches]] up the coast road are dying, and the men who worked them are [[standing at the bus station|asking your runners for work|selling their trucks]]. [[Every one of them knows how to drive.|They can all drive.|All of them can drive a truck.]]",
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
    text: "Your sister's husband [[drinks|gambles|hits her]], and [[everyone in the family knows it|the whole street knows it|everyone at church knows it]], and nobody does anything. Your sister hasn't asked you for [[anything|help|a thing]]. [[Your mother has.|Your mother has, though.|Your mother has asked.]] [[Twice.|At Sunday lunch.|In the church, in front of the saint.]]",
    left: {
      label: "Pay him to leave town.",
      meters: { product: "-m", loyalty: "-s", heat: "-s" },
      result: "He takes the money and a bus ticket north, and sends a postcard [[from the border|once|at Christmas]]. Your sister cries for a week, and then she stops."
    },
    right: {
      label: "Have your men rough him up.",
      meters: { fear: "+s", heat: "+s", product: "+m" },
      add: { style_violent: 1 },
      result: "Your men have the word with him behind the [[pool hall|bus station|church]]. He's very careful with your sister after that. He's very careful with everything."
    }
  },
  {
    id: "mid_the_journalist_question",
    title: "A Question",
    tags: ["law", "town"],
    when: { rank: { min: "lieutenant", max: "plaza_boss" } },
    speaker: "rosa",
    background: "bg.radio",
    text: "{rosa} sends you [[a question|one question|a single question]], [[through your mother's priest|written on a napkin|through a cousin of a cousin]]: where were your men on the night [[the bus station café burned|a boy disappeared in La Salina|a nurse was shot on the coast road]]? [[She says|She promises|She writes that]] she'll read your answer on the air, [[whatever it is|word for word|on Friday]].",
    left: {
      label: "Answer her truthfully.",
      meters: { fear: "-m", heat: "+s" },
      result: "Your men weren't there. She reads that on the air, then names the company whose men were. The Tailor doesn't send her a thank-you."
    },
    right: {
      label: "Ignore the question.",
      meters: { fear: "+s", loyalty: "+s", heat: "+s" },
      result: "She reads the question on the air anyway, and then [[thirty seconds of silence|the sound of the clock|nothing, for a long time]] where your answer would have gone."
    }
  },
  {
    id: "mid_the_bus_station",
    title: "Arrivals",
    tags: ["watch", "rivals"],
    when: { rank: { min: "lieutenant", max: "plaza_boss" } },
    speaker: "narrator",
    background: "bg.street",
    text: "Your [[lookouts|kids|boys]] at the bus station have counted [[nine|eleven|twelve]] young men getting off the night bus from the south [[this week|in five days|since Sunday]], [[all with new boots|none with luggage|all with the same haircut]]. They're staying at [[the hotel by the free port|a boarding house near the market|a ranch nobody owns]].",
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
    text: "{ruelas} [[invites you|sends you an invitation|asks you]] to the base's [[anniversary ball|Navy Day dinner|change of command]], as a [[local businessman|benefactor of the officers' club|friend of the navy]]. There will be an admiral, [[a band|a priest|a photographer]], and [[a seating chart|place cards|assigned seats]].",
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
    text: "Your [[first|newest|youngest]] grandchild is being [[baptized|christened]], and {anselmo} will [[do it|pour the water|say the words]]. He asks you, [[at the font|in the sacristy|in a whisper]], to leave your men outside the church [[this once|for an hour|for the child]].",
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
