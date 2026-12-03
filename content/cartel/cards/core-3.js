// A third set of core cards across the ranks: street, middle, top, and any rank.
Game.pack("cartel").cards([

  // ---- The street: Lookout and Runner ----
  {
    id: "core_the_soccer_bet",
    title: "The Final",
    tags: ["town", "money"],
    when: { rank: { max: "runner" } },
    speaker: "narrator",
    background: "bg.cantina",
    text: "The whole cantina has money on [[Sunday's final|the derby|the state cup]]. {tavo} says the referee has been [[spoken to|paid|visited]], and you could [[double|triple|nearly double]] your month on the right side. Your friends are all betting on the other side.",
    left: {
      label: "Bet on the right side.",
      meters: { product: "+m", loyalty: "-s" },
      result: "You win. Your friends lose. When the referee's call comes, they all turn around and look at you, at the same time."
    },
    right: {
      label: "Bet with your friends.",
      meters: { product: "-m", loyalty: "+s" },
      result: "You lose with your friends, loudly, all together. It's a very good afternoon. It costs a month."
    }
  },
  {
    id: "core_the_girlfriends_brother",
    title: "Her Brother",
    tags: ["home", "law"],
    when: { rank: { max: "runner" } },
    speaker: "brother",
    slots: { brother: { person: "policeman" } },
    background: "bg.home",
    text: "Your girlfriend's brother is {brother}, a [[new|young|very serious]] officer in the state police. He has asked you to [[Sunday lunch|a ballgame|a beer]], just the two of you. Go, and a policeman studies your face. Refuse, and her family wants to know why.",
    left: {
      label: "Go to lunch. Say little.",
      meters: { heat: "+s", fear: "-s" },
      result: "He talks about his sister the whole time. At the end he says he hopes you'll be good to her, and also careful."
    },
    right: {
      label: "Make excuses. Don't go.",
      meters: { loyalty: "-s", heat: "-s" },
      result: "You have a flat tire, a sick aunt, and a work emergency, in that order. He stops asking. His sister doesn't."
    }
  },
  {
    id: "core_the_motorcycle",
    title: "The Motorcycle",
    tags: ["crew", "money"],
    when: { rank: { max: "runner" } },
    speaker: "tavo",
    background: "bg.street",
    text: "{tavo} offers you a motorcycle for runs, [[red|black|very loud]], almost new, from a [[runner who quit|man who left town|boy who no longer needs it]]. He doesn't say why it's free. He does say it's fast.",
    left: {
      label: "Take the motorcycle.",
      meters: { product: "+m", heat: "+s" },
      result: "It's fast. It's also known. Every cop in Puerto Garza can name the boy who rides it, and now it's you."
    },
    right: {
      label: "Keep the bicycle.",
      meters: { product: "-s", fear: "-s", heat: "-s" },
      result: "You keep pedaling. The motorcycle goes to another boy, who's very fast, for about a month."
    }
  },
  {
    id: "core_the_stash_neighbor",
    title: "Next Door to the Stash",
    tags: ["watch", "town"],
    when: { rank: { max: "runner" } },
    speaker: "neighbor",
    slots: { neighbor: { person: "townie" } },
    background: "bg.street",
    text: "{neighbor}, who lives next to the stash house, has started [[sweeping the porch at night|watering a dead plant|sitting outside with a radio]]. {neighbor.he|cap} watches every car. {neighbor.he|cap} says good evening to you [[every time|very politely|by name]].",
    left: {
      label: "Be friendly with the neighbor.",
      meters: { heat: "+s", loyalty: "+s" },
      result: "You say good evening every night. One night {neighbor.first} says the police were asking. You thank {neighbor.him} very much."
    },
    right: {
      label: "Report the neighbor to Tavo.",
      meters: { fear: "+s", loyalty: "-s", heat: "-s" },
      result: "{tavo} moves the stash. {neighbor.first} keeps sweeping the porch of a house where nothing happens anymore."
    }
  },
  {
    id: "core_the_school_scale",
    title: "Chemistry Class",
    tags: ["loads", "town"],
    when: { rank: { max: "runner" } },
    speaker: "narrator",
    background: "bg.office",
    text: "The Company's scale is broken, and the only good one in town is in the [[high school|secondary school|technical school]] chemistry lab. The teacher leaves the window [[unlocked|open|half open]] on [[Fridays|weekends|hot nights]].",
    left: {
      label: "Sneak in and borrow the scale.",
      meters: { product: "+s", heat: "+s" },
      result: "You borrow it Friday and return it Sunday. On Monday the chemistry class finds the scale very slightly dusty."
    },
    right: {
      label: "Wait for a new scale.",
      meters: { product: "-s", loyalty: "-s", heat: "-s" },
      result: "You wait a week. {tavo} weighs everything by hand, guessing, and is wrong in the Company's favor every time."
    }
  },
  {
    id: "core_the_shelter",
    title: "Hurricane Shelter",
    tags: ["town", "home"],
    when: { rank: { max: "runner" } },
    speaker: "narrator",
    background: "bg.church",
    text: "The hurricane is [[a day out|coming tonight|already at sea]], and the church is the shelter. You're on duty with the stash, [[two streets|four blocks|a short run]] from the church. Your mother is already inside.",
    left: {
      label: "Stay with the stash.",
      meters: { loyalty: "+m", heat: "+s" },
      result: "You spend the storm on top of the bales with a flashlight. The stash is dry in the morning. Your mother isn't speaking to you."
    },
    right: {
      label: "Go to the church.",
      meters: { loyalty: "-m", fear: "-s", heat: "-s" },
      result: "You sit out the storm with your mother and the whole barrio. The stash floods. {tavo} doesn't ask where you were."
    }
  },
  {
    id: "core_the_first_suit",
    title: "A Suit",
    tags: ["rituals", "money"],
    when: { rank: { max: "runner" } },
    speaker: "narrator",
    slots: { tailor_shop: { pool: "business" } },
    background: "bg.street",
    text: "You need a suit for [[a funeral|a christening|a wedding]], and you've never owned one. The man at {tailor_shop} has a [[gray one|blue one|black one]] in your size. {tavo} wears a white one, and everybody on the coast knows what a white suit means.",
    left: {
      label: "Buy the plain one.",
      meters: { product: "-s", fear: "-s", heat: "-s" },
      result: "You look like a schoolteacher. Nobody looks twice at you, which is the best thing a suit can do."
    },
    right: {
      label: "Buy a white suit like Tavo's.",
      meters: { product: "-s", fear: "+m", heat: "+s" },
      result: "You wear the white one. Everyone there looks twice. {tavo} looks three times, and not kindly."
    }
  },
  {
    id: "core_the_dog_at_the_ranch",
    title: "The Dog",
    tags: ["crew", "orders"],
    when: { rank: { max: "runner" } },
    speaker: "narrator",
    background: "bg.ranch",
    text: "{evaristo}'s [[old dog|favorite dog|guard dog]] has followed you home from the ranch, [[twice|three times|in the rain]]. Your men think it's a sign. {evaristo} has noticed it's missing.",
    left: {
      label: "Keep the dog for the night.",
      meters: { fear: "+s", loyalty: "-s", product: "+s" },
      result: "The dog sleeps at the foot of your bed. In the morning one of {evaristo}'s men comes for it, and looks around your room."
    },
    right: {
      label: "Walk it back yourself.",
      meters: { loyalty: "+s", product: "-s" },
      result: "You walk the dog back up the hill. {evaristo} is waiting at the gate. He says the dog has good taste, and goes inside."
    }
  },

  // ---- The middle: Lieutenant and Plaza Boss ----
  {
    id: "mid_the_mechanic_bill",
    title: "The Mechanic",
    tags: ["loads", "money"],
    when: { rank: { min: "lieutenant", max: "plaza_boss" } },
    speaker: "mechanic",
    slots: { mechanic: { person: "townie" } },
    background: "bg.road",
    text: "{mechanic} keeps your trucks running and has [[never sent a bill|sent a bill for a year|sent one bill, for everything]]. Now {mechanic.he} wants [[a share|a truck of {mechanic.his} own|{mechanic.his} son on the payroll]].",
    left: {
      label: "Agree to {mechanic.his} terms.",
      meters: { product: "-s", heat: "+s", loyalty: "+s" },
      result: "{mechanic.first} is in the Company now. The trucks have never run better. {mechanic.he|cap} has also never been more interesting to the police."
    },
    right: {
      label: "Pay {mechanic.him} in cash.",
      meters: { product: "-m", loyalty: "+s", heat: "-s" },
      result: "You pay every peso. {mechanic.first} says that wasn't what {mechanic.he} meant, and keeps the trucks running, a little slower."
    }
  },
  {
    id: "mid_the_ambulance",
    title: "Lights and Siren",
    tags: ["loads", "law"],
    when: { rank: { min: "lieutenant", max: "plaza_boss" } },
    speaker: "driver",
    slots: { driver: { person: "townie" } },
    background: "bg.road",
    text: "{driver} drives the [[clinic's|Red Cross|hospital's]] ambulance and has offered to carry a load north, lights on. Nobody stops an ambulance. {driver.he|cap} has [[four kids|a sick wife|a debt]].",
    left: {
      label: "Use the ambulance once.",
      meters: { product: "+m", heat: "+s" },
      result: "It goes through three checkpoints with the siren on. On the way back, a real emergency waits forty minutes for it."
    },
    right: {
      label: "Turn the ambulance down.",
      meters: { product: "-s", loyalty: "-s", heat: "-s" },
      result: "You say no. {driver.first} is disappointed. A month later the Tailor's people say yes, and the ambulance is stopped anyway."
    }
  },
  {
    id: "mid_the_ejido",
    title: "The Ejido",
    tags: ["money", "town"],
    when: { rank: { min: "lieutenant" } },
    speaker: "narrator",
    slots: { village: { pool: "village" } },
    background: "bg.ranch",
    text: "The farmers of the ejido at {village} own the land the Company needs for [[a strip|a warehouse|a road]]. They have voted [[not to sell|to think about it|to ask for more]]. Their president is [[an old man|a schoolteacher|a woman who doesn't scare]].",
    left: {
      label: "Pay what they ask.",
      meters: { product: "-m", loyalty: "+s", heat: "-s" },
      result: "You pay twice what the land is worth. The farmers buy a tractor and a new church bell. Everyone in {village} likes you, carefully."
    },
    right: {
      label: "Lean on their president.",
      meters: { fear: "+m", heat: "+s", product: "+s" },
      result: "The president changes the vote. The land is yours. The ejido never invites you to anything again."
    }
  },
  {
    id: "mid_the_nephew_job",
    title: "The Priest's Nephew",
    tags: ["crew", "rituals"],
    when: { rank: { min: "lieutenant", max: "plaza_boss" } },
    speaker: "anselmo",
    background: "bg.church",
    text: "{anselmo}'s nephew has [[dropped out|been expelled|graduated, barely]] and is hanging around with the wrong people. {anselmo} would rather he hung around with you. He hates himself for asking.",
    left: {
      label: "Find him honest work.",
      meters: { product: "-s", fear: "-s", heat: "-s" },
      cast: { anselmo: { bond: 1 } },
      result: "You find him work at the ice plant. He hates it. He keeps it. {anselmo} says a Mass for you, privately, which he has never done."
    },
    right: {
      label: "Take him on.",
      meters: { loyalty: "+m", heat: "+s", product: "+s" },
      cast: { anselmo: { bond: -1 } },
      result: "The nephew is very good at the work. {anselmo} sees him in your truck one morning and crosses the street."
    }
  },
  {
    id: "mid_the_soldiers_bar",
    title: "Soldiers",
    tags: ["law", "crew"],
    when: { rank: { min: "lieutenant", max: "plaza_boss" } },
    speaker: "narrator",
    background: "bg.cantina",
    text: "[[Six|Eight|A dozen]] soldiers on leave are drinking in your men's cantina, and one of them has [[taken a man's chair|insulted the singer|knocked over a table]]. Your men are looking at you. So are the soldiers.",
    left: {
      label: "Buy the soldiers a round.",
      meters: { product: "-s", fear: "-m", heat: "-s" },
      result: "The soldiers drink to your health and leave by midnight. Your men drink to nothing, and leave early."
    },
    right: {
      label: "Close the bar for the night.",
      meters: { fear: "+m", heat: "+s", product: "+s" },
      result: "The bartender turns off the lights. The soldiers leave, slowly, memorizing faces. One of them is a lieutenant's son."
    }
  },
  {
    id: "mid_the_hotel",
    title: "The Hotel",
    tags: ["money", "town"],
    when: { rank: { min: "lieutenant" } },
    speaker: "owner",
    slots: { owner: { person: "townie" } },
    background: "bg.street",
    text: "{owner} owns the [[old|only|pink]] hotel on the malecón, and it's [[empty|failing|for sale]]. {owner.he|cap} says the Company could own it, and fill it with guests who never check in.",
    left: {
      label: "Lend {owner.him} money instead.",
      meters: { product: "-s", heat: "-s" },
      result: "{owner.first} paints the hotel and fills it with tourists. {owner.he|cap} pays you back in a year, with a bottle of wine."
    },
    right: {
      label: "Buy the hotel.",
      meters: { product: "+s", heat: "+s" },
      result: "The hotel is full every night, with nobody. The tax office is very interested in how a hotel with no guests makes a profit."
    }
  },
  {
    id: "mid_the_airstrip",
    title: "A Long Field",
    tags: ["loads", "rivals"],
    when: { rank: { min: "lieutenant" } },
    speaker: "rancher",
    slots: { rancher: { person: "townie" } },
    background: "bg.ranch",
    text: "{rancher} has a [[long, flat|very long|perfectly flat]] field behind {rancher.his} cattle and would like to rent it to someone with a plane. The Tailor's people have [[asked already|made an offer|been to see it]].",
    left: {
      label: "Outbid the Tailor.",
      meters: { product: "+s", heat: "+s", fear: "+s" },
      result: "The field is yours. {rancher.first} buys more cows, which graze on the runway and have to be shooed off before every landing."
    },
    right: {
      label: "Let the Tailor have it.",
      meters: { fear: "-m", heat: "-s" },
      result: "The Tailor's planes land there every Thursday. You can hear them from the ranch. So can the navy."
    }
  },
  {
    id: "mid_the_dj",
    title: "A Request",
    tags: ["town", "rivals"],
    when: { rank: { min: "lieutenant" } },
    speaker: "narrator",
    background: "bg.radio",
    text: "The DJ on the [[afternoon|late night|Saturday]] show has started dedicating songs [[to the Tailor|to “the man from La Salina”|to the coast's new owners]]. The whole coast listens to that show.",
    left: {
      label: "Lean on the DJ.",
      meters: { fear: "+m", heat: "+s", product: "+s" },
      result: "On the next show, the DJ dedicates nothing to anyone. He plays polka for three hours and sounds very tired."
    },
    right: {
      label: "Call in a request of your own.",
      meters: { product: "-s", fear: "-s", heat: "-s" },
      result: "You request a love song, for your mother. The DJ plays it and says your mother's name on air. She's thrilled."
    }
  },
  {
    id: "mid_the_bus_crash",
    title: "The Bus",
    tags: ["town", "home"],
    when: { rank: { min: "lieutenant" } },
    speaker: "narrator",
    slots: { village: { pool: "village" } },
    background: "bg.road",
    text: "A bus went off the road outside {village} [[last night|in the rain|on the curve]]. [[Six|Nine|Four]] people dead, [[twenty|a dozen|thirty]] in the clinic. The clinic is out of blood, and out of beds.",
    left: {
      label: "Send your men to give blood.",
      meters: { loyalty: "+m", heat: "+s", product: "+s" },
      result: "Forty of your men line up at the clinic with their sleeves rolled up. The nurses are very professional. The newspaper takes a picture."
    },
    right: {
      label: "Send money to the clinic.",
      meters: { product: "-m", loyalty: "+s", heat: "-s" },
      result: "The money arrives in an hour. The clinic doesn't ask from where. Two of the people it saves are federal police, off duty."
    }
  },

  // ---- The top: Patrón ----
  {
    id: "top_the_senators_wedding",
    title: "The Senator's Daughter",
    tags: ["rituals", "law"],
    when: { rank: { min: "plaza_boss" } },
    speaker: "narrator",
    background: "bg.church",
    text: "A senator's daughter is marrying in the capital, and you've been invited, [[by the bride|by mistake|by the senator, privately]]. There will be [[four hundred guests|two bishops|a television crew]]. Go, and the capital sees whose friend you are. So do the cameras.",
    left: {
      label: "Send a gift and stay home.",
      meters: { product: "-s", fear: "-s", heat: "-s" },
      result: "You send a silver tea service. The senator writes a thank-you note in his own hand. It's the only thing he ever writes to you."
    },
    right: {
      label: "Go to the wedding.",
      meters: { fear: "+m", heat: "+s", product: "+s" },
      result: "You dance with the bride's aunt. You make three introductions that are worth a year of work. You're in the background of four photos."
    }
  },
  {
    id: "top_the_american_lawyer",
    title: "A Lawyer from Up North",
    tags: ["law", "money"],
    when: { rank: { min: "plaza_boss" } },
    speaker: "lawyer",
    slots: { lawyer: { person: "american" } },
    background: "bg.office",
    text: "{lawyer}, a lawyer from up north, flies down to offer [[advice|a retainer|a plan]] for the day you're extradited. {lawyer.he|cap} says “when,” not “if.” {lawyer.he|cap} charges by the hour, in [[dollars|cash|advance]].",
    left: {
      label: "Hire {lawyer.him}.",
      meters: { product: "-m", heat: "-s" },
      result: "{lawyer.first} sends you a thick binder about the American courts. You read it at night. Some of the pages are underlined in red."
    },
    right: {
      label: "Thank {lawyer.him} and decline.",
      meters: { heat: "+s", fear: "-s", product: "+s" },
      result: "{lawyer.first} leaves {lawyer.his} card. You keep it in a drawer. Every time you open the drawer, you see it."
    }
  },
  {
    id: "top_the_island_bank",
    title: "An Island Bank",
    tags: ["money"],
    when: { rank: { min: "plaza_boss" } },
    speaker: "ines",
    background: "bg.office",
    text: "{ines} has found a bank [[in the islands|on a very small island|in a country with a flag you've never seen]] that asks no questions. The banker wants to meet you [[in person|on his yacht|for lunch]], once.",
    left: {
      label: "Send Ines.",
      meters: { product: "+s", loyalty: "-s", heat: "-s" },
      result: "{ines} goes. She comes back tanned and annoyed. The account is open. The banker asks after you, by name, which she didn't give him."
    },
    right: {
      label: "Go yourself.",
      meters: { product: "+m", heat: "+s" },
      result: "You fly to the island on a small plane. The banker is charming. The money is safe. Your passport has a new stamp in it."
    }
  },
  {
    id: "top_the_cathedral",
    title: "The Cathedral Roof",
    tags: ["rituals", "town"],
    when: { rank: { min: "plaza_boss" } },
    speaker: "narrator",
    background: "bg.church",
    text: "The cathedral in the state capital needs a new roof, and the bishop is [[raising money|asking everyone|holding a dinner]]. The other donors are [[ranchers|bankers|a beer company]]. Your name would look strange on the plaque.",
    left: {
      label: "Give without your name.",
      meters: { product: "-s", loyalty: "+s", heat: "-s" },
      result: "The roof is fixed. The plaque says “a friend of the cathedral.” The bishop knows which friend. He prays for you, carefully."
    },
    right: {
      label: "Put your name on it.",
      meters: { fear: "+m", heat: "+s", product: "+s" },
      result: "Your name is on the plaque in brass. The newspaper writes about it. Three of the other donors withdraw. The bishop keeps your money."
    }
  },
  {
    id: "top_the_heir_apparent",
    title: "Next in Line",
    tags: ["orders", "crew"],
    when: { rank: "patron" },
    speaker: "man",
    slots: { man: { person: "gunman" } },
    background: "bg.ranch",
    text: "Everyone says {man} will sit in your chair one day. {man.he|cap} is [[young|good|careful]], and [[patient|loyal|popular]], and has started arriving at meetings [[a little early|before you|with {man.his} own men]].",
    left: {
      label: "Name {man.him} your heir.",
      meters: { loyalty: "+m", fear: "-m" },
      result: "{man.first} kisses your hand in front of the Partners. From then on, people bring {man.him} their problems first, and you second."
    },
    right: {
      label: "Send {man.him} to the border.",
      meters: { fear: "+m", loyalty: "-m" },
      result: "{man.first} goes north to run the crossing. {man.he|cap} is very good at it. {man.he|cap} sends you a postcard every month, unsigned."
    }
  },
  {
    id: "top_the_portrait",
    title: "The Portrait",
    tags: ["home", "rituals"],
    when: { rank: "patron" },
    speaker: "narrator",
    background: "bg.ranch",
    text: "A painter from [[the capital|Spain|the university]] would like to paint your portrait, for the ranch. [[In oils|Life size|On a horse]]. He has painted two presidents and a bishop. A portrait says you're here to stay, and it's a very good likeness for a wanted poster.",
    left: {
      label: "Sit for it.",
      meters: { fear: "+m", heat: "+s" },
      result: "You sit for six weeks. The portrait is enormous and looks almost like you. Visitors to the ranch stand in front of it and say nothing."
    },
    right: {
      label: "Ask him to paint your mother.",
      meters: { fear: "-m", loyalty: "+s", heat: "-s" },
      result: "He paints your mother in her garden. It's the best thing he has ever done. She hangs it in her kitchen, facing the stove."
    }
  },
  {
    id: "top_the_elders",
    title: "The Old Families",
    tags: ["rivals", "orders"],
    when: { rank: "patron", cast: { tailor: { status: "active" } } },
    speaker: "narrator",
    background: "bg.church",
    text: "The oldest families on the coast, the ones who were moving [[liquor|cattle|cigarettes]] before anyone moved product, want to host a peace between you and the Tailor [[at a christening|at a funeral|at a cockfight]].",
    left: {
      label: "Skip the peace talk.",
      meters: { fear: "+m", loyalty: "-s" },
      result: "The old families are offended. They say so in the way old families do, which is by inviting the Tailor to everything."
    },
    right: {
      label: "Go to the peace talk.",
      meters: { fear: "-m", product: "+m" },
      result: "You and the Tailor sit at the same table and don't look at each other. The old men talk. The roads are quiet for a season."
    }
  },

  // ---- Any rank ----
  {
    id: "all_the_lottery_vendor",
    title: "A Prayer Card",
    tags: ["home", "rituals"],
    speaker: "narrator",
    background: "bg.street",
    text: "An old woman at the market sells you a [[prayer card|saint's medal|lottery ticket]] and says she'll pray for you, [[every night|every Sunday|until you stop]]. She says it as if she has seen how it ends, loud enough for the whole market to hear.",
    left: {
      label: "Ask her what she saw.",
      meters: { fear: "-s", loyalty: "+s", heat: "-s" },
      result: "She says she saw nothing. She says she prays for everyone. She keeps the card in your hand a moment longer than she needs to."
    },
    right: {
      label: "Pay and walk on.",
      meters: { fear: "+s", heat: "+s" },
      result: "You walk on. You keep the card in your wallet anyway. Years later you still have it, worn soft, behind your license."
    }
  },
  {
    id: "all_the_old_classmate",
    title: "A Classmate",
    tags: ["town", "home"],
    speaker: "classmate",
    slots: { classmate: { person: "townie" } },
    background: "bg.street",
    text: "{classmate}, who sat next to you in [[the fourth grade|catechism|secondary school]], is a [[nurse|bus driver|schoolteacher]] now, with three kids. {classmate.he|cap} stops you in the street to say hello. Anyone you're friendly with becomes someone your enemies can reach.",
    left: {
      label: "Be polite and brief.",
      meters: { fear: "+s", loyalty: "-s" },
      result: "You say hello and goodbye. {classmate.first} nods, and goes, and doesn't stop you in the street again."
    },
    right: {
      label: "Talk like old times.",
      meters: { fear: "-s", loyalty: "+s" },
      result: "You talk for an hour about teachers you both hated. When you leave, {classmate.first} says to be careful. {classmate.he|cap} means it."
    }
  },
  {
    id: "all_the_insomnia",
    title: "Four in the Morning",
    tags: ["home"],
    speaker: "narrator",
    background: "bg.night",
    text: "You've been waking at [[four|three|four-fifteen]] every morning for [[a month|weeks|a season]], heart pounding, listening for [[trucks|boots|the dogs]]. The doctor offers pills. {marisol} offers to sleep with the light on.",
    when: { cast: { marisol: { status: "active" } } },
    left: {
      label: "Take the pills.",
      meters: { fear: "-s", heat: "-s" },
      result: "You sleep like the dead. Twice, you miss a call that matters. The third time, {tavo} comes to the house to wake you."
    },
    right: {
      label: "Get up and work.",
      meters: { product: "+s", fear: "+s", loyalty: "-s" },
      result: "You do the books before dawn by lamplight. {marisol} finds you asleep at the table at seven, pen in hand."
    }
  }
]);
