// More short cards that allow twists (DESIGN.md 20.3), weighted toward the upper
// ranks. Own text 160 characters at most; restrained choice left, forceful right.
Game.pack("cartel").cards([

  // ---- orders ----
  {
    id: "short_the_new_route",
    title: "A Shortcut",
    tags: ["orders", "loads"],
    twists: true,
    when: { rank: { min: "lieutenant" } },
    weight: 8,
    speaker: "driver",
    slots: { driver: { person: "gunman" } },
    background: "bg.road",
    text: "{driver} has found a shortcut through [[the hills|the old mine road|a ranch nobody uses]] that saves [[a day|six hours|a checkpoint]]. Nobody has driven it with a load.",
    left: {
      label: "Keep the old road.",
      meters: { product: "-s", loyalty: "+s" },
      result: "The old road is slow and safe. {driver.first} drives it, sulking, and tells everyone about the shortcut."
    },
    right: {
      label: "Send a load that way.",
      meters: { product: "+m", heat: "+s" },
      result: "The load gets through early. The road is yours now, until somebody else finds it, which takes about a month."
    }
  },
  {
    id: "short_the_two_bosses",
    title: "Two Calls",
    tags: ["orders", "crew"],
    twists: true,
    when: { rank: { min: "plaza_boss" } },
    weight: 8,
    speaker: "narrator",
    background: "bg.office",
    text: "Two of your lieutenants want the same [[truck|warehouse|boat]] on the same [[night|weekend|tide]]. Each has called you twice. Each says the other one is lying.",
    left: {
      label: "Split it down the middle.",
      meters: { product: "-s", loyalty: "+m" },
      result: "Both take half and both complain. That's how you know it was fair. Neither of them ever thanks you."
    },
    right: {
      label: "Give it to one of them.",
      meters: { fear: "+s", loyalty: "-m", product: "+s" },
      result: "The one who gets it works twice as hard. The one who doesn't starts having lunch with people you don't know."
    }
  },
  {
    id: "short_the_lieutenant_wedding",
    title: "The Best Man",
    tags: ["orders", "rituals"],
    twists: true,
    when: { rank: { min: "plaza_boss" } },
    weight: 8,
    speaker: "man",
    slots: { man: { person: "gunman" } },
    background: "bg.church",
    text: "{man}, one of your best, is getting married [[in May|at the cathedral|on a beach]] and wants you to be his best man. His bride's family [[runs a pharmacy|are teachers|are very religious]].",
    left: {
      label: "Send a gift instead.",
      meters: { loyalty: "-s", heat: "-m" },
      result: "You send a refrigerator. The bride's family is thrilled with the refrigerator. {man.first} isn't thrilled with anything."
    },
    right: {
      label: "Stand up for him.",
      meters: { loyalty: "+m", heat: "+m" },
      result: "You stand beside him at the altar. The bride's father shakes your hand very firmly, and doesn't let go for a long time."
    }
  },
  {
    id: "short_the_promotion_ask",
    title: "Ready",
    tags: ["orders", "crew"],
    twists: true,
    when: { rank: { min: "lieutenant" } },
    weight: 8,
    speaker: "kid",
    slots: { kid: { person: "kid" } },
    background: "bg.street",
    text: "{kid}, who has watched a roof for you for [[a year|two years|a while]], says {kid.he} is ready to run. {kid.he|cap} isn't ready. {kid.he|cap} is [[fifteen|sixteen|small]].",
    left: {
      label: "Keep {kid.him} on the roof.",
      meters: { loyalty: "-m", fear: "-s" },
      result: "{kid.first} sulks on the roof for a month. Then {kid.he} sees a runner arrested, and stops sulking."
    },
    right: {
      label: "Let {kid.him} run.",
      meters: { loyalty: "+m", heat: "+s" },
      result: "{kid.first} runs like {kid.he} was born to. {kid.his|cap} mother comes to see you, and doesn't sit down."
    }
  },

  // ---- rituals ----
  {
    id: "short_the_saints_day",
    title: "The Saint's Day",
    tags: ["rituals", "town"],
    twists: true,
    weight: 8,
    speaker: "narrator",
    slots: { village: { pool: "village" } },
    background: "bg.church",
    text: "It's the saint's day in {village}, and the town has asked you to pay for [[the fireworks|the band|the bull]]. Last year the Tailor paid. Everyone remembers.",
    left: {
      label: "Pay, but keep your name off it.",
      meters: { product: "-s", loyalty: "+s" },
      result: "You pay without a name. It's a very good saint's day. Everyone in {village} knows exactly who didn't sign the check."
    },
    right: {
      label: "Pay, and let everyone know.",
      meters: { fear: "+m", heat: "+s" },
      result: "The band plays your song three times. The Tailor's men leave early, which is the point. So does the mayor, which isn't."
    }
  },
  {
    id: "short_the_first_communion",
    title: "White Dresses",
    tags: ["rituals", "home"],
    twists: true,
    weight: 8,
    speaker: "narrator",
    background: "bg.church",
    text: "[[Twenty|Thirty|Eighteen]] children are making their first communion on Sunday. Half of them have no white clothes. {anselmo} mentions it [[at Mass|to your mother|in passing]].",
    left: {
      label: "Let the town sort it out.",
      meters: { loyalty: "-s", heat: "-s" },
      result: "The town sorts it out with borrowed dresses and bleached shirts. It's a lovely Mass. Nobody mentions you at all."
    },
    right: {
      label: "Buy every child an outfit.",
      meters: { product: "-s", fear: "+s" },
      result: "On Sunday, every child is in white. Their parents look at you in the back row. Some of them look at the floor."
    }
  },
  {
    id: "short_the_candle",
    title: "A Candle",
    tags: ["rituals"],
    twists: true,
    weight: 8,
    speaker: "narrator",
    background: "bg.church",
    text: "Someone has been lighting a candle in the church [[every morning|on Fridays|at dawn]] with your name on a card beside it. [[You don't know who.|Nobody saw who.|It isn't your mother.]]",
    left: {
      label: "Leave it alone.",
      meters: { fear: "-m", loyalty: "+s" },
      result: "The candle keeps burning. You start lighting one beside it, for whoever it is. It feels better than you expected."
    },
    right: {
      label: "Find out who.",
      meters: { fear: "+m", heat: "+s" },
      result: "It's the widow of a man who worked for you. She's praying for you, she says. She doesn't say for what."
    }
  },

  // ---- town ----
  {
    id: "short_the_mayor_photo",
    title: "Smile",
    tags: ["town", "law"],
    twists: true,
    when: { rank: { min: "plaza_boss" } },
    weight: 8,
    speaker: "peralta",
    background: "bg.street",
    text: "{peralta} wants a photo with you at [[the new market|the baseball final|the fish festival]]. Just a handshake. The newspaper photographer is [[his nephew|very discreet|already here]].",
    left: {
      label: "Stand out of frame.",
      meters: { fear: "-m", loyalty: "-s" },
      result: "You stand just out of the picture. In the newspaper you're a shoulder. Everyone in Puerto Garza recognizes the shoulder."
    },
    right: {
      label: "Shake his hand.",
      meters: { fear: "+m", heat: "+m" },
      result: "The photo is on the front page. {peralta} has it framed. So does a man in an office up north, for a different wall."
    }
  },
  {
    id: "short_the_power_cut",
    title: "Lights Out",
    tags: ["town", "money"],
    twists: true,
    when: { rank: { min: "lieutenant" } },
    weight: 8,
    speaker: "narrator",
    background: "bg.night",
    text: "The power has been out in [[half of Puerto Garza|the whole barrio|the hospital]] for [[three days|a week|since the storm]]. The electric company says [[next month|soon|nothing]].",
    left: {
      label: "Wait with everyone.",
      meters: { loyalty: "-s", fear: "-s" },
      result: "You sit in the dark like everyone else. People notice. Some of them like you better for it, and some of them less."
    },
    right: {
      label: "Buy the town generators.",
      meters: { product: "-s", fear: "+m" },
      result: "Generators arrive on your trucks that afternoon. The lights come on in the barrio first. The electric company sends a nervous letter."
    }
  },
  {
    id: "short_the_teacher",
    title: "The Teacher",
    tags: ["town", "home"],
    twists: true,
    weight: 8,
    speaker: "teacher",
    slots: { teacher: { person: "townie" } },
    background: "bg.street",
    text: "{teacher}, who teaches the [[fourth|sixth|second]] grade, says {teacher.his} students all want to be you when they grow up. {teacher.he|cap} asks you to come and tell them not to.",
    left: {
      label: "Go and talk to them.",
      meters: { fear: "-m", loyalty: "+s" },
      result: "You tell them to study. They ask about your watch. One boy asks how many men you have killed. {teacher.first} ends the visit early."
    },
    right: {
      label: "Send a donation instead.",
      meters: { product: "-s", heat: "+s" },
      result: "The school gets new desks. Somebody carves your nickname into one of them, very neatly, in the first week."
    }
  },

  // ---- loads ----
  {
    id: "short_the_beach_landing",
    title: "Low Tide",
    tags: ["loads", "watch"],
    twists: true,
    when: { rank: { max: "lieutenant" } },
    weight: 8,
    speaker: "narrator",
    background: "bg.beach",
    text: "The boat is an hour late and the tide is going out. The bales will have to come [[across the mud|by hand|through the mangroves]]. Lights are moving on the road above.",
    left: {
      label: "Wait for the next tide.",
      meters: { product: "-m", heat: "-s" },
      result: "You wait twelve hours in the mangroves with the mosquitoes. The boat comes back. The lights were a man looking for his cow."
    },
    right: {
      label: "Carry it now.",
      meters: { product: "+m", heat: "+s" },
      result: "You carry bales through knee-deep mud for three hours. The lights stop on the road above, for a long time, then move on."
    }
  },
  {
    id: "short_the_fish_truck",
    title: "Smells Like Fish",
    tags: ["loads"],
    twists: true,
    weight: 8,
    speaker: "narrator",
    slots: { cover: { pool: "cover" } },
    background: "bg.road",
    text: "The load is going north under {cover}. The driver says the [[ice is melting|smell is too strong|cover is too thin]]. The checkpoint is at [[ten|noon|dusk]].",
    left: {
      label: "Wait a day.",
      meters: { product: "-m", loyalty: "-s" },
      result: "You wait a day and buy fresh cover. The buyer up north waits too, and charges you for his patience."
    },
    right: {
      label: "Drive it now.",
      meters: { product: "+m", heat: "+s" },
      result: "The soldier at the checkpoint opens the back, gags, and waves you through. You give him a fish, which he doesn't want."
    }
  },
  {
    id: "short_the_scale",
    title: "The Scale",
    tags: ["loads", "money"],
    twists: true,
    when: { rank: { min: "lieutenant" } },
    weight: 8,
    speaker: "narrator",
    background: "bg.office",
    text: "The buyer's scale says [[two|three|four]] percent less than yours. He says his scale is new. Yours is new too. Both of you are [[smiling|sweating|very calm]].",
    left: {
      label: "Use his scale.",
      meters: { product: "-m", fear: "-s" },
      result: "You take his number. He shakes your hand warmly. Next time he brings the same scale, and the number is a little worse."
    },
    right: {
      label: "Use yours, or no deal.",
      meters: { fear: "+s", product: "+m", loyalty: "-s" },
      result: "He looks at your scale, then at your men. Then he decides your scale is more accurate. He says so twice."
    }
  },

  // ---- law ----
  {
    id: "short_the_soldier_cousin",
    title: "In Uniform",
    tags: ["law", "home"],
    twists: true,
    weight: 8,
    speaker: "narrator",
    background: "bg.home",
    text: "Your cousin has joined the [[army|navy|state police]]. He's home on leave, in uniform, at Sunday lunch. He keeps [[not looking at you|asking about your work|passing you the salt]].",
    left: {
      label: "Talk about soccer.",
      meters: { fear: "-s", loyalty: "+s" },
      result: "You talk about soccer all afternoon. He supports the wrong team. When he leaves, he hugs you, carefully, like a man checking for a gun."
    },
    right: {
      label: "Offer him a job.",
      meters: { heat: "+m", loyalty: "+s" },
      result: "He says no at the table. On Monday he calls and asks how much. You tell him. He says no again, more slowly."
    }
  },
  {
    id: "short_the_prison_visit",
    title: "Visiting Day",
    tags: ["law", "crew"],
    twists: true,
    when: { rank: { min: "runner" } },
    weight: 8,
    speaker: "man",
    slots: { man: { person: "gunman" } },
    background: "bg.office",
    text: "{man} has been inside for [[a year|eight months|three years]] for a load that was yours. {man.his|cap} wife says {man.he} would like to see your face.",
    left: {
      label: "Send money instead.",
      meters: { product: "-s", loyalty: "-s" },
      result: "The money arrives every month. {man.first} sends it back once, with a note that says only “Thank you.”"
    },
    right: {
      label: "Go and see {man.him}.",
      meters: { loyalty: "+m", heat: "+s" },
      result: "You sit across the table from {man.first} for an hour. The guards write down your name. {man.he|cap} doesn't say much, but {man.he} smiles."
    }
  },

  // ---- money ----
  {
    id: "short_the_car_dealer",
    title: "Cash Price",
    tags: ["money", "town"],
    twists: true,
    weight: 8,
    speaker: "dealer",
    slots: { dealer: { person: "townie" } },
    background: "bg.street",
    text: "{dealer} at the [[car lot|truck dealer|motorcycle shop]] has a [[red|black|silver]] one you like. {dealer.he|cap} says the cash price is very good. {dealer.he|cap} says it twice.",
    left: {
      label: "Buy something older.",
      meters: { fear: "-s", heat: "-m" },
      result: "You buy a used one with a dent. Nobody notices it, which is the point. {dealer.first} sells that one to the Tailor."
    },
    right: {
      label: "Pay cash for it.",
      meters: { fear: "+s", heat: "+m" },
      result: "You drive it home. By dinner the whole town knows the color. By Monday, so does a man who keeps a list of colors."
    }
  },
  {
    id: "short_the_accountant_cousin",
    title: "A Cousin Who Counts",
    tags: ["money", "crew"],
    twists: true,
    when: { rank: { min: "lieutenant" } },
    weight: 8,
    speaker: "narrator",
    background: "bg.office",
    text: "Your [[cousin|nephew|brother-in-law]] has just finished an accounting degree in the capital and wants to do your books. He's [[honest|very honest|extremely honest]].",
    left: {
      label: "Find him a bank job.",
      meters: { loyalty: "-s", product: "-m" },
      result: "He gets a job at a bank in the capital. He calls you every Christmas to ask if you're sure. You're sure."
    },
    right: {
      label: "Let him do the books.",
      meters: { product: "+m", heat: "+s" },
      result: "He finds three thousand dollars nobody knew about, and asks a lot of questions about a lot of others. {ines} likes him."
    }
  },

  // ---- rivals ----
  {
    id: "short_the_peace_offering",
    title: "A Gift",
    tags: ["rivals"],
    twists: true,
    when: { rank: { min: "lieutenant" }, cast: { tailor: { status: "active" } } },
    weight: 8,
    speaker: "tailor",
    background: "bg.street",
    text: "{tailor} sends you a gift: [[a suit, in your size|a case of brandy|a saddle]]. No note. He has never sent you anything before.",
    left: {
      label: "Send a gift in return.",
      meters: { product: "-s", fear: "-m" },
      result: "You send him a box of cigars. He sends you a thank-you card. Neither of you trusts the other one an inch more."
    },
    right: {
      label: "Return the gift unopened.",
      meters: { fear: "+m", heat: "+s" },
      result: "He receives it, unopened, in front of his men. He laughs, which is worse than if he had been angry."
    }
  },
  {
    id: "short_the_border_crew",
    title: "From the Border",
    tags: ["rivals", "loads"],
    twists: true,
    when: { rank: { min: "plaza_boss" } },
    weight: 8,
    speaker: "narrator",
    background: "bg.cantina",
    text: "A crew from the border has opened [[a bar|a car wash|a nightclub]] in Puerto Garza, and they're selling out the back. Their boss sends word that it's only for tourists.",
    left: {
      label: "Ask for a cut.",
      meters: { product: "+s", fear: "-m" },
      result: "They pay a cut every month, on time. The town notices that strangers are paying you, which is a kind of fear and a kind of weakness."
    },
    right: {
      label: "Burn the place down.",
      meters: { fear: "+m", heat: "+m" },
      result: "The place burns down on a Tuesday. Nobody is hurt. The crew goes back to the border, and the tourists go with them."
    }
  },
  {
    id: "short_the_poached_man",
    title: "Better Pay",
    tags: ["rivals", "crew"],
    twists: true,
    when: { rank: { min: "lieutenant" } },
    weight: 8,
    speaker: "man",
    slots: { man: { person: "gunman" } },
    background: "bg.cantina",
    text: "The Tailor's people have offered {man} [[double|half again|twice and a truck]]. {man.he|cap} has told you about it, which is either loyalty or a negotiation.",
    left: {
      label: "Match the offer.",
      meters: { product: "-m", loyalty: "+m" },
      result: "{man.first} stays, richer. Within a month, three more of your men have received offers from the Tailor. They tell you about them."
    },
    right: {
      label: "Refuse to match it.",
      meters: { loyalty: "-s", fear: "+s" },
      result: "{man.first} stays, at the same pay, and never mentions the Tailor again. You never find out whether there was an offer."
    }
  },

  // ---- home ----
  {
    id: "short_the_birthday",
    title: "Your Birthday",
    tags: ["home", "crew"],
    twists: true,
    weight: 8,
    speaker: "narrator",
    background: "bg.home",
    text: "It's your birthday. Your men have planned [[a party|a mariachi band|a whole roast pig]] at the [[cantina|beach|ranch]]. Your mother has planned a quiet dinner at home.",
    left: {
      label: "Eat with your mother.",
      meters: { loyalty: "-s", fear: "-s" },
      result: "You eat with your mother. She makes the dish she made when you were six. The men eat the pig without you and talk about it."
    },
    right: {
      label: "Go to the party.",
      meters: { loyalty: "+m", heat: "+s" },
      result: "The party goes until dawn. Somebody fires a gun at the sky. Your mother leaves the dinner on the table, covered, for a week."
    }
  },
  {
    id: "short_the_wedding_ring",
    title: "The Ring",
    tags: ["home", "money"],
    twists: true,
    when: { rank: { min: "runner" } },
    weight: 8,
    speaker: "narrator",
    background: "bg.street",
    text: "Your [[sister|brother|cousin]] is getting engaged and can't afford a ring. The jeweler in Puerto Garza has a [[good one|very good one|gaudy one]] in the window.",
    left: {
      label: "Lend a family ring.",
      meters: { product: "-s", fear: "-s" },
      result: "You give them your grandmother's ring. It's small and thin and perfect. Your mother cries, and your aunt claims it was hers."
    },
    right: {
      label: "Buy the ring in the window.",
      meters: { product: "-s", heat: "+s", loyalty: "+s" },
      result: "The ring is the biggest thing at the engagement party. Everyone looks at it, then at you. Your aunt asks if it's real."
    }
  },

  // ---- crew ----
  {
    id: "short_the_injured_man",
    title: "A Broken Leg",
    tags: ["crew", "home"],
    twists: true,
    weight: 8,
    speaker: "man",
    slots: { man: { person: "gunman" } },
    background: "bg.clinic",
    text: "{man} broke a leg [[unloading a boat|falling off a roof|in a truck that rolled]]. {man.he|cap} will be out [[three months|all season|until spring]]. {man.his|cap} family has nothing else.",
    left: {
      label: "Keep paying {man.him}.",
      meters: { product: "-m", loyalty: "+m" },
      result: "{man.first} gets {man.his} envelope every week from {man.his} bed. Your other men hear about it, and start lifting more carefully."
    },
    right: {
      label: "Hire someone new.",
      meters: { loyalty: "-m", product: "+m" },
      result: "The new man is younger and faster. {man.first} comes back on crutches to look at him, and goes home again."
    }
  },
  {
    id: "short_the_gossip",
    title: "Talk",
    tags: ["crew", "watch"],
    twists: true,
    weight: 8,
    speaker: "narrator",
    slots: { man: { person: "gunman" } },
    background: "bg.cantina",
    text: "{man} talks too much when {man.he} drinks, and {man.he} has been drinking [[every night|since Tuesday|at the wrong bar]]. Nothing important, yet. [[Names.|Places.|Times.]]",
    left: {
      label: "Warn {man.him} quietly.",
      meters: { loyalty: "+s", heat: "+s" },
      result: "{man.first} swears it won't happen again. It happens again in a month, but with less detail."
    },
    right: {
      label: "Take {man.him} off the loads.",
      meters: { fear: "+s", loyalty: "-m" },
      result: "{man.first} sits at home and drinks there now. {man.he|cap} talks to the television, which can't repeat anything."
    }
  },

  // ---- watch ----
  {
    id: "short_the_tourist",
    title: "A Tourist",
    tags: ["watch", "town"],
    twists: true,
    when: { rank: { max: "runner" } },
    weight: 8,
    speaker: "narrator",
    background: "bg.street",
    text: "A tourist with [[a camera|binoculars|a notebook]] has been walking the same three streets [[all morning|since dawn|twice]]. Pressed shorts, new shoes, a very good haircut.",
    left: {
      label: "Keep an eye on him.",
      meters: { loyalty: "-m", heat: "-s" },
      result: "He takes pictures of a church and leaves. Whatever he was looking for, he didn't find it on your streets."
    },
    right: {
      label: "Report him to Tavo.",
      meters: { loyalty: "+m", heat: "+s" },
      result: "{tavo} sends two men to ask him for directions. He gives them excellent directions, in perfect Spanish, and leaves that night."
    }
  },
  {
    id: "short_the_boat_light",
    title: "A Light at Sea",
    tags: ["watch", "loads"],
    twists: true,
    when: { rank: { max: "runner" } },
    weight: 8,
    speaker: "narrator",
    background: "bg.beach",
    text: "A light is moving out at sea where no boat should be, [[blinking|steady|going on and off]]. The beach is quiet. The load is due in [[an hour|twenty minutes|two hours]].",
    left: {
      label: "Wait and watch.",
      meters: { loyalty: "-m", product: "-s" },
      result: "The light turns out to be a shrimp boat, lost. Your load comes in late, after the shrimp boat finds its way home."
    },
    right: {
      label: "Signal the boat off.",
      meters: { loyalty: "+m", product: "-m" },
      result: "The load turns back. In the morning you learn the light was the navy, waiting. {tavo} buys you a beer, which he never does."
    }
  }
]);
