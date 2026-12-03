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
    text: "{kid}, new to the crew, slapped a slow shop owner yesterday, on your behalf. The owner is a friend of your mother. Making him apologize costs him face, and you some. Backing him costs your mother's friend.",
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
    text: "{day} morning, a long line at the bakery, and the counterman waves you to the front, past a grandmother who has waited [[twenty minutes|half an hour]]. Cutting costs you [[the street|the block|the neighborhood]]. Waiting costs [[the crew's|your crew's|the men's]] pride.",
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
    text: "The softball game against {rival} has been friendly for years. Today it's tied in the ninth, and their catcher just spiked your shortstop. Clearing the bench [[brings heat|draws heat|brings the police]]. Playing on [[costs face|costs you face|costs some face]].",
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
    text: "Your cousin is marrying a policeman's daughter, and your [[aunt|mother]] has seated you next to the policeman, who knows exactly who you are. Being charming costs your pride. A big gift instead [[costs money|costs cash|costs you money]].",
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
    text: "{friend} wants fifty more until Friday. He still owes you from the last two Fridays. Lending it again is money you may not see. Collecting first makes a good friend a sore one.",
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
    text: "Your mother is in [[the hospital|Saint Brendan's|County General]] for her [[heart|heart again|heart, finally]], and the [[doctors|nurses|doctors]] want family there tonight. Tonight is also [[a job|a truck|a collection]]. The job [[costs face|costs you face|costs some face]] at home. The hospital [[costs loyalty|costs you loyalty|costs some loyalty]].",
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
    text: "{attendant} works nights at a downtown garage and has the keys to every rich man's car. He'd like a partner. Stealing just the radios is small money and some heat. Passing [[costs the money|costs the cash|loses the money]].",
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
    text: "{dead} died, and your capo is sending a wreath the size of a car. Yours will stand beside it, read like a letter. A modest one reads as small. A big one costs a week's money, and reads as a challenge.",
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
    text: "Detectives want to know where {friend} was on Tuesday night. He says he was playing cards with you. He wasn't. Lying for him ties you to whatever happened. Forgetting Tuesday costs you a friend.",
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
    text: "You earn more for your capo than [[any two men|any three men|anybody else]] on the crew, for the same cut. Men have asked for more before, and [[some|a few|one or two]] still work here. Asking [[costs loyalty|costs you loyalty|costs some loyalty]]. Keeping quiet [[costs money|costs you money|costs cash]].",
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
    text: "{dentist}, the dentist on Mercer Street, won't take your money for your crown, and mentions {dentist.his} son's trouble with some boys from across the bridge. Paying insults {dentist.him}. Helping means heat.",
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
    text: "Two feet of snow, the city shut, and the envelopes due anyway. Your capo calls to say the snow isn't an excuse. Walking the route costs a frozen day. Waiting for the plows [[costs his trust|loses his trust|costs you his trust]].",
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
    text: "{soldier} offers you a gun, small and clean, in a handkerchief. Every man on the crew carries one, and has done time for it. Carrying it is a felony in your pocket. Refusing looks like you aren't serious.",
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
    text: "Your old block is having a [[party|block party|feast day]] and wants the crew to keep it safe and pay for the fireworks. Running a game there costs the block's respect. Paying [[costs money|costs cash|costs you money]].",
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
