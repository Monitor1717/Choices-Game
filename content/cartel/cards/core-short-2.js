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
    text: "{driver} found a shortcut through [[the hills|the old mine road|a dead ranch]] that saves [[a day|six hours|a checkpoint]]. Untested. The old road costs time. The new one draws heat.",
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
    text: "Two lieutenants want the same [[truck|warehouse|boat]] on the same [[night|weekend|tide]]. Splitting it costs product. Picking one costs the other's loyalty.",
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
    text: "{man} is marrying [[in May|at the cathedral|on a beach]] and wants you as best man. Every photo draws heat. A gift instead costs some loyalty.",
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
    text: "{kid} has watched a roof [[a year|two years|a while]] and wants to run. {kid.he|cap} is [[fifteen|sixteen|small]]. No costs loyalty. Yes draws heat.",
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
    text: "{village} asks you to pay for the saint's [[fireworks|band|bull]]. The Tailor paid last year. Quietly costs product. Loudly draws heat.",
    left: {
      label: "Pay, but keep your name off it.",
      meters: { product: "-s", loyalty: "+s" },
      result: "You pay without a name. It's a very good saint's day. Everyone in {village} knows exactly who didn't sign the check."
    },
    right: {
      label: "Pay, and let everyone know.",
      meters: { fear: "+m", heat: "+s" },
      result: "The whole town drinks to you three times. The Tailor's men leave early, which is the point. So does the mayor, which isn't."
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
    text: "[[Twenty|Thirty|Eighteen]] children make first communion Sunday, half with no white clothes. Outfits cost product. Doing nothing costs loyalty.",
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
    text: "Someone lights a candle [[every morning|on Fridays|at dawn]] by a card with your name. Finding who draws heat. Ignoring it costs fear.",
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
    text: "{peralta} wants a handshake photo at [[the new market|the baseball final|the fish festival]]. The front page draws heat. Ducking it costs fear.",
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
    text: "[[Half of Puerto Garza|The whole barrio|The hospital]] has had no power [[three days|a week|since the storm]]. Generators cost product. Waiting costs loyalty.",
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
    text: "{teacher}'s [[fourth|sixth|second]] graders all want to be you. Talking to them costs fear. A donation costs product and draws heat.",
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
    text: "The boat is late, the tide going out, and bales must come [[across the mud|by hand|through the mangroves]]. Lights move above. Now draws heat. Waiting costs product.",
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
    text: "The load goes north under {cover}, and the [[ice is melting|smell is too strong|cover is too thin]]. Driving now draws heat. A day's wait costs product.",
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
    text: "The buyer's scale reads [[two|three|four]] percent under yours. His scale costs product. Yours or no deal costs loyalty.",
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
    text: "Your cousin is home from the [[army|navy|state police]], in uniform, at lunch. A job offer draws heat. Small talk [[looks soft|looks weak|reads as soft]].",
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
    text: "{man} has been inside [[a year|eight months|three years]] for a load that was yours, and wants to see you. Going draws heat. Money costs product.",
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
    text: "{dealer} has a [[red|black|silver]] one you like, cash price very good. {dealer.he|cap} says it twice. Cash draws heat. Older costs fear.",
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
    text: "Your [[cousin|nephew|brother-in-law]], fresh accountant, wants your books. He's [[honest|very honest]]. Books draw heat. A bank job costs product.",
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
    text: "{tailor} sends you [[a suit|a case of brandy|a saddle]], no note. A gift back costs fear. Returning it unopened draws heat.",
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
    text: "A border crew sells out the back of a new [[bar|car wash|nightclub]] in town. A cut costs fear. Burning it draws heat.",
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
    text: "The Tailor offered {man} [[double|half again|twice and a truck]]. Matching costs product. Refusing costs loyalty.",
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
    text: "Your birthday: the men planned [[a party|a mariachi band|a roast pig]], your mother a quiet dinner. The party draws heat. Mother costs loyalty.",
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
    text: "Your [[sister|brother|cousin]] can't afford a ring. The window ring costs product and draws heat. A family ring [[looks cheap|looks stingy|reads as cheap]].",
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
    text: "{man} broke a leg [[unloading a boat|falling off a roof|in a rollover]], out [[three months|all season]]. Paying costs product. Replacing costs loyalty.",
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
    text: "{man} drinks [[every night|since Tuesday|at the wrong bar]] and talks. A warning draws heat. Off the loads costs loyalty.",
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
    text: "A tourist with [[a camera|binoculars|a notebook]] walks the same three streets. Reporting draws heat. Just watching costs loyalty.",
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
    text: "A light moves at sea where no boat should be, load due in [[an hour|twenty minutes|two hours]]. Signaling off costs product. Waiting costs loyalty.",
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
