// Milestone 5 shared core cards for the street ranks (Associate and Soldier): the
// crew, the neighborhood, and the life you say you have. Restraint on the left,
// force on the right, as in core-street.js.
Game.pack("mafia").cards([

  {
    id: "street_the_new_kid",
    title: "The New Kid",
    tags: ["crew", "orders"],
    when: { rank: { max: "soldier" } },
    speaker: "kid",
    slots: { kid: { person: "kid" } },
    background: "bg.bar",
    text: "{kid}, new to the crew, does everything you tell him and three things you didn't. Yesterday he slapped a shop owner for being slow, on your behalf. The owner was a friend of your mother.",
    left: {
      label: "Make him apologize.",
      meters: { respect: "-s", loyalty: "+s" },
      result: "You walk {kid.first} to the shop and stand there while he apologizes. Your mother's friend accepts. The kid is humiliated, and learns."
    },
    right: {
      label: "Back the kid up.",
      meters: { respect: "+s", loyalty: "-s" },
      result: "You let it stand. The shop pays on time now. Your mother hears about it at church, and calls you, and doesn't say hello."
    }
  },
  {
    id: "street_the_bakery_line",
    title: "The Line at the Bakery",
    tags: ["home", "crew"],
    when: { rank: { max: "soldier" } },
    speaker: "narrator",
    background: "bg.bakery",
    slots: { day: { pool: "day" } },
    text: "{day} morning, a long line at the bakery. The man behind the counter waves you to the front, [[as he does for the crew|like always|as he does for all of you]]. The grandmother you'd skip past has been waiting [[twenty minutes|half an hour|since it opened]] with [[a cane|a walker|her grandson]].",
    left: {
      label: "Wait your turn.",
      meters: { respect: "-s", heat: "-s" },
      result: "You wait your turn and help the grandmother with her box. The line stares at you. Somebody tells your capo you're getting soft."
    },
    right: {
      label: "Go to the front.",
      meters: { respect: "+s", loyalty: "-s" },
      result: "You go to the front. Nobody says anything. The grandmother says a prayer for you, out loud, and it isn't a nice one."
    }
  },
  {
    id: "street_the_softball_game",
    title: "Softball",
    tags: ["crew", "rivals"],
    when: { rank: { max: "soldier" }, season: "summer" },
    speaker: "narrator",
    slots: { rival: { pool: "rival.crew" } },
    background: "bg.street",
    text: "The crew's softball game against {rival} has been friendly for [[nine|ten|eleven|twelve]] years. Today the score is tied in the ninth, and their catcher just spiked your shortstop. Everyone is looking at the bench.",
    left: {
      label: "Clear the bench. Fight.",
      meters: { respect: "+m", heat: "+s" },
      result: "You clear the bench. Nobody wins. The game is canceled for the next three years, and becomes a legend every one of those years."
    },
    right: {
      label: "Keep playing. No fight.",
      meters: { respect: "-s", loyalty: "+s" },
      result: "You say play ball. You lose by a run. Everybody shakes hands and drinks beer, and the shortstop limps for a month."
    }
  },
  {
    id: "street_the_cousins_wedding",
    title: "Your Cousin's Wedding",
    tags: ["rituals", "home"],
    when: { rank: { max: "soldier" } },
    speaker: "narrator",
    background: "bg.church",
    text: "Your [[cousin|second cousin|youngest cousin]] is getting married to a policeman's daughter. You're invited. The policeman will be there, in his [[good suit|dress blues|good suit and medals]], and he knows exactly who you are. Your [[aunt|mother|cousin's mother]] has seated you [[next to him|across from him|at his table]].",
    left: {
      label: "Go and be charming.",
      meters: { heat: "-s", respect: "-s" },
      result: "You go and talk to him about baseball for three hours. He likes you, against his will. He asks after you at the precinct, kindly."
    },
    right: {
      label: "Send a big gift instead.",
      meters: { cash: "-m", loyalty: "+s" },
      result: "You send an enormous gift and stay home. The family is furious. The policeman writes a thank-you note that's very carefully worded."
    }
  },
  {
    id: "street_the_borrowed_money",
    title: "Lend Me Fifty",
    tags: ["crew", "money"],
    when: { rank: { max: "soldier" } },
    speaker: "friend",
    slots: { friend: { person: "wiseguy" } },
    background: "bg.bar",
    text: "{friend} needs to borrow money again, fifty this time, until Friday. He still owes you from the last Friday, and the Friday before that. He's a good earner, and a good friend, and a bad bet.",
    left: {
      label: "Lend it.",
      meters: { cash: "-s", loyalty: "+s" },
      result: "You lend it. He pays back the first fifty on Friday and borrows a hundred on Saturday. It's a kind of friendship."
    },
    right: {
      label: "Collect the old debt.",
      meters: { cash: "+s", loyalty: "-s" },
      result: "You tell him to pay what he owes first. He does, angrily, from his shoe. He borrows from someone else after that, and complains about you."
    }
  },
  {
    id: "street_the_sick_mother",
    title: "Your Mother's Heart",
    tags: ["home", "orders"],
    when: { rank: { max: "soldier" } },
    speaker: "narrator",
    background: "bg.home",
    text: "Your mother is in [[the hospital|Saint Brendan's|County General]] for her [[heart|heart again|heart, finally]], and the [[doctors|nurses|doctors]] want family there tonight. Tonight is also [[a job|a truck|a collection]], and your capo has made it [[clear|clear|very clear]] that tonight isn't a night for family.",
    left: {
      label: "Do the job.",
      meters: { loyalty: "+m", respect: "-s" },
      result: "You do the job and get to the hospital at dawn. She's asleep. She never mentions where you were. Your aunt mentions it for years."
    },
    right: {
      label: "Go to the hospital.",
      meters: { loyalty: "-m", heat: "-s" },
      result: "You sit with her all night. She's fine by morning. The job goes badly without you, and your capo makes sure you know it."
    }
  },
  {
    id: "street_the_parking_garage",
    title: "The Attendant",
    tags: ["money", "crew"],
    when: { rank: { max: "soldier" } },
    speaker: "attendant",
    slots: { attendant: { person: "townsman" } },
    background: "bg.street",
    text: "{attendant} runs the night shift at a parking garage downtown, where rich people leave expensive cars for hours. He has the keys to all of them. He'd like a partner.",
    left: {
      label: "Turn him down.",
      meters: { cash: "-s", respect: "-s" },
      result: "You pass. {attendant.first} finds another partner, who takes a whole car. They're both arrested by Thursday, and you're glad."
    },
    right: {
      label: "Steal just the radios.",
      meters: { cash: "+s", heat: "+s" },
      result: "You take the radios from cars whose owners will blame the street. It pays. {attendant.first} wants more, and you know it."
    }
  },
  {
    id: "street_the_funeral_wreath",
    title: "The Wreath",
    tags: ["rituals", "crew"],
    when: { rank: { max: "soldier" } },
    speaker: "narrator",
    slots: { dead: { person: "wiseguy" } },
    background: "bg.church",
    text: "{dead} died, and everybody on the crew is sending a wreath. Your capo is sending a wreath the size of a car. Yours will stand next to it. Wreaths, in this life, are read like letters.",
    left: {
      label: "A modest wreath.",
      meters: { cash: "-s", respect: "-s" },
      result: "You send a modest wreath with a modest card. Nobody notices it, which was the idea. The widow notices, and thanks you."
    },
    right: {
      label: "Almost as big as his.",
      meters: { cash: "-m", respect: "+s" },
      result: "You send one almost as big as your capo's. Everybody notices. Your capo notices most, and says it was very generous of you."
    }
  },
  {
    id: "street_the_alibi_friend",
    title: "Where Were You",
    tags: ["law", "crew"],
    when: { rank: { max: "soldier" } },
    speaker: "friend",
    slots: { friend: { person: "wiseguy" } },
    background: "bg.precinct",
    text: "Detectives want to know where {friend} was on Tuesday night. He was with you, playing cards, he says. He wasn't with you. He has asked you to remember it his way.",
    left: {
      label: "Remember it his way.",
      meters: { loyalty: "+m", heat: "+m" },
      result: "You tell them you played cards with him all night. They write it down. Now you're part of whatever happened on Tuesday."
    },
    right: {
      label: "Remember nothing.",
      meters: { loyalty: "-s", heat: "-s" },
      result: "You tell the detectives you can't remember Tuesday. They don't believe you. {friend.first} doesn't believe you either."
    }
  },
  {
    id: "street_the_raise",
    title: "A Bigger Cut",
    tags: ["crew", "money"],
    when: { rank: { max: "soldier" }, turn: { min: 8 } },
    speaker: "narrator",
    background: "bg.booth",
    text: "You earn more for your capo than [[any two men|any three men|anybody else]] on the crew, and you get the same cut as [[everyone|everyone|the rest]]. You could ask for [[more|more|a bigger cut]]. Men have asked for more before. [[Some|A few|One or two]] of them still work here.",
    left: {
      label: "Ask for more.",
      meters: { cash: "+m", loyalty: "-m" },
      result: "You ask. He gives it to you, and looks at you differently. You're an earner now. Earners get watched."
    },
    right: {
      label: "Keep quiet.",
      meters: { cash: "-s", loyalty: "+s" },
      result: "You keep quiet and keep earning. Your capo notices, in his way, and gives you a better [[route|corner|stop]]. It isn't more money. It's close."
    }
  },
  {
    id: "street_the_dentist",
    title: "The Dentist",
    tags: ["home", "favors"],
    when: { rank: { max: "soldier" } },
    speaker: "dentist",
    slots: { dentist: { person: "civilian" } },
    background: "bg.office",
    text: "{dentist}, the dentist on Mercer Street, won't take your money for your crown. {dentist.he|cap} says it's an honor. {dentist.he|cap} also mentions that {dentist.his} son has been having trouble with some boys from across the bridge.",
    left: {
      label: "Pay the bill.",
      meters: { cash: "-m", respect: "+s" },
      result: "You insist on paying, in full, in cash. {dentist.first} is confused, and then relieved, and then sends you a bill for the cleaning."
    },
    right: {
      label: "Scare off the boys.",
      meters: { respect: "+s", heat: "+s" },
      result: "You talk to the boys from across the bridge. The son has no more trouble. Your teeth are perfect for the rest of your life."
    }
  },
  {
    id: "street_the_snow",
    title: "Snowed In",
    tags: ["crew", "collections"],
    when: { rank: { max: "soldier" }, season: "winter" },
    speaker: "narrator",
    background: "bg.street",
    text: "[[Two feet|Thirty inches|Twenty inches]] of snow. The whole city is shut, and the envelopes are due today anyway. Your capo calls[[ at seven| at dawn|]] to say that the snow isn't an excuse, which nobody had suggested until he said it.",
    left: {
      label: "Walk the route.",
      meters: { loyalty: "+m", cash: "-s" },
      result: "You walk the whole route in snow up to your knees. Every shop is closed except one. You pay the rest yourself, and get a cold."
    },
    right: {
      label: "Wait for the plows.",
      meters: { loyalty: "-m", heat: "-s" },
      result: "You wait for the plows. The route is collected two days late. Your capo says nothing, which is worse than anything he could say."
    }
  },
  {
    id: "street_the_first_gun",
    title: "Something for Your Pocket",
    tags: ["crew", "law"],
    when: { rank: "associate", turn: { min: 5 } },
    speaker: "soldier",
    slots: { soldier: { person: "wiseguy" } },
    background: "bg.bar",
    text: "{soldier} offers you a gun, small and clean, wrapped in a handkerchief. Every man on the crew carries one, he says. Every man on the crew has also done time for carrying one.",
    left: {
      label: "Refuse the gun.",
      meters: { respect: "-s", heat: "-s" },
      result: "You say no thanks. He shrugs and puts it back in his pocket. A few soldiers decide you aren't serious. A few decide you're smart."
    },
    right: {
      label: "Take the gun.",
      meters: { respect: "+s", heat: "+m" },
      result: "You take it. It sits in your pocket like a stone. The first time a patrolman looks at you, you feel it, and he can tell."
    }
  },
  {
    id: "street_the_old_neighborhood",
    title: "The Block Party",
    tags: ["home", "rituals"],
    when: { rank: { max: "soldier" }, season: "summer" },
    speaker: "narrator",
    background: "bg.street",
    text: "Your old block is having a [[party|block party|feast day]], and the organizers want the crew to keep it safe and pay for the [[fireworks|fireworks|fireworks and the band]]. The block expects it. Everyone on it knows exactly what you do for a living.",
    left: {
      label: "Run a game at the party.",
      meters: { cash: "+s", respect: "-s" },
      result: "You run a dice game in an alley off the party. It earns well. The block notices you didn't come to the party, but to the alley."
    },
    right: {
      label: "Pay for the fireworks.",
      meters: { cash: "-m", respect: "+s" },
      add: { style_generous: 1 },
      result: "You pay for the fireworks and stand at the corner all night. Children follow you around. Their parents keep an eye on them while they do."
    }
  }
]);
