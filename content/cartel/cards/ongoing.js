// Ongoing effects (DESIGN.md 14.16): choices that start something that runs every
// season, and the later cards that stop them. Each effect is named on its result
// line, ticks beside its meters, and sits in the Ledger's Running list.
// Starters come once a life. A stop card comes only while its effect runs.
Game.pack("cartel").cards([

  // ---- The market loan: product now, product every season after ----
  {
    id: "ong_the_short_season",
    title: "A Short Season",
    tags: ["money", "town"],
    when: { rank: { max: "runner" } },
    weight: 12, cooldown: 200,
    speaker: "lender",
    slots: { lender: { person: "townie" } },
    background: "bg.street",
    text: "A load you were holding went missing [[on your watch|while you slept|on the way north]], and the Company wants it paid back by [[Friday|the first|Sunday]]. {lender}, who lends money behind the market, says {lender.he} can have it for you tonight.",
    left: {
      label: "Sell your truck.",
      meters: { product: "+m", fear: "-s" },
      result: "You sell the truck to a man from El Ancla for half what it's worth. You take the bus to work now. The other runners notice."
    },
    right: {
      label: "Borrow from {lender.first}.",
      meters: { product: "+l", loyalty: "-s" },
      ongoing: { id: "market_loan", label: "The market loan", per: { product: -1 }, seasons: 10 },
      result: "{lender.first} counts it out twice and writes your name in a school notebook. The interest comes due every week, rain or not."
    }
  },
  {
    id: "ong_the_payroll",
    title: "Payroll",
    tags: ["money", "crew"],
    when: { rank: { min: "lieutenant" } },
    weight: 12, cooldown: 200,
    speaker: "narrator",
    slots: { sum: { pool: "sum", tags: ["mid"] } },
    background: "bg.office",
    text: "A [[bad month on the road|slow month at the port|month of storms]], and Friday's envelopes for your men come up {sum} short. A banker in the free port sends word that he'd be [[honored|delighted|glad]] to help. The honor has [[terms|an interest rate|a schedule]].",
    left: {
      label: "Borrow to make payroll.",
      meters: { product: "+l", loyalty: "+s" },
      ongoing: { id: "market_loan", label: "The free port loan", per: { product: -1 }, seasons: 10 },
      result: "Every man gets his envelope on Friday. The banker gets his on Monday, every Monday, for two years."
    },
    right: {
      label: "Short the men.",
      meters: { loyalty: "-m", product: "+m" },
      result: "The envelopes are thin and the men say nothing, which is worse than complaining. Two of them start drinking at another cantina."
    }
  },
  {
    id: "ong_stop_the_loan",
    title: "Paid Early",
    tags: ["money"],
    when: { running: ["market_loan"] },
    weight: 30, cooldown: 8,
    speaker: "narrator",
    background: "bg.street",
    text: "The lender [[has|suddenly has|now has]] a [[daughter getting married|new boat to pay for|sudden need]], [[it seems|you hear|so you're told]], and would take it as [[a kindness|a favor|a courtesy]] if you paid the rest now, all of it, [[in cash|by Sunday|before the wedding]].",
    left: {
      label: "Keep paying weekly.",
      meters: { fear: "-m", loyalty: "-s" },
      result: "You pay the week. The lender says it understands, in the voice people use when they're going to tell everyone at the wedding."
    },
    right: {
      label: "Pay it all off.",
      meters: { product: "-m", fear: "+s" },
      stop: ["market_loan"],
      result: "You pay it all at once, in front of the market. Your page is torn out of the notebook and handed to you. You keep it."
    }
  },

  // ---- Ruelas on the payroll: heat falls, every season ----
  {
    id: "ong_the_radar_retainer",
    title: "The Retainer",
    tags: ["law", "money"],
    when: { rank: { min: "runner" }, cast: { ruelas: { status: "active" } } },
    weight: 12, cooldown: 200,
    speaker: "ruelas",
    background: "bg.base",
    text: "{ruelas} is [[tired of dinners|getting fat on dinners|bored of lobster]]. He'd like something regular: [[a monthly envelope|a salary|a pension, as he puts it]], and in return [[the patrol boats|the navy's boats|his boats]] will be [[somewhere else|on the other side of the bay|in for repairs]] whenever you [[need the water|call|have a boat out]].",
    left: {
      label: "Keep paying for dinners.",
      meters: { heat: "+s", product: "-s" },
      result: "{ruelas} keeps eating. The dinners get longer. The radar gets switched off for less time each Tuesday."
    },
    right: {
      label: "Put him on salary.",
      meters: { product: "-m", loyalty: "+s" },
      ongoing: { id: "ruelas_salary", label: "Ruelas's salary", per: { heat: -1 }, seasons: 12 },
      result: "{ruelas} takes the first envelope without counting it. That week, the patrol boats find nothing anywhere. It's restful."
    }
  },
  {
    id: "ong_stop_ruelas",
    title: "A Raise",
    tags: ["law", "money"],
    when: { running: ["ruelas_salary"], cast: { ruelas: { status: "active" } } },
    weight: 30, cooldown: 8,
    speaker: "ruelas",
    background: "bg.base",
    text: "{ruelas} [[says he|tells you he|lets you know he]] has [[a new boat to look after|a new admiral to worry about|three children in private school]], and would like [[a raise|a little more|a raise, a small one]]. He mentions it the way [[a man|a doctor|a priest]] mentions [[the weather|the rain|a storm]] to someone with a leaky roof.",
    left: {
      label: "Cut him off.",
      meters: { heat: "+m", fear: "+s" },
      stop: ["ruelas_salary"],
      result: "You stop the envelopes. {ruelas} sends a polite note. The next week, the patrol boats are everywhere you are."
    },
    right: {
      label: "Give him the raise.",
      meters: { product: "-m", fear: "-s" },
      result: "{ruelas} thanks you. He says the raise is for his children. He sends you a photo of them, in their new uniforms."
    }
  },

  // ---- The federal tail: heat rises, every season ----
  {
    id: "ong_the_new_car",
    title: "The Gray Car",
    tags: ["law", "watch"],
    when: { rank: { min: "lieutenant" } },
    weight: 12, cooldown: 200,
    speaker: "narrator",
    background: "bg.street",
    text: "A gray car has been parked across from your house [[for a week|since Tuesday|every night this month]]. [[Two men|Two men in suits|Two men in short sleeves]] in it, [[eating sandwiches|reading the paper|not eating anything]]. They don't look like [[Ruelas's people|anybody local|the state police]]. They look like they [[came on a plane|flew in|came a long way]].",
    left: {
      label: "Move house for a while.",
      meters: { product: "-m", fear: "-s" },
      result: "You move into a cousin's back room. The gray car parks outside the empty house for a month, then gives up."
    },
    right: {
      label: "Stay put. Wave to them.",
      meters: { fear: "+m", loyalty: "+s" },
      ongoing: { id: "federal_tail", label: "The gray car", per: { heat: 1 }, seasons: 8 },
      result: "You wave every morning. They never wave back. Your men think it's very funny. The men in the car write down who laughs."
    }
  },
  {
    id: "ong_stop_the_tail",
    title: "The Sweep",
    tags: ["law", "watch"],
    when: { running: ["federal_tail"] },
    weight: 30, cooldown: 8,
    speaker: "tavo",
    background: "bg.home",
    text: "{tavo} has found [[a man|a man from the capital|an electrician]] who can sweep a house for [[microphones|wires|anything that listens]]. He charges like [[a surgeon|a lawyer|a dentist from the capital]]. He also says the gray car can be [[moved along|made to lose interest|given something better to watch]], for [[a little more|a little extra|the same again]].",
    left: {
      label: "Live with the tail.",
      meters: { loyalty: "-s", heat: "+s" },
      result: "You leave the car where it is. You start talking about the weather in your own kitchen, and your wife starts talking about it too."
    },
    right: {
      label: "Pay for the sweep.",
      meters: { product: "-m", fear: "+s" },
      stop: ["federal_tail"],
      result: "The man finds two microphones, one in the lamp and one in the saint. The gray car is gone the next week."
    }
  },

  // ---- The ice house: a clean business, heat falls ----
  {
    id: "ong_the_ice_house",
    title: "The Ice House",
    tags: ["money", "town"],
    when: { rank: { min: "runner" } },
    weight: 12, cooldown: 200,
    speaker: "ines",
    background: "bg.docks",
    text: "{ines} has found an ice house [[on the docks|by the fish market|at the end of the pier]] that's [[for sale|going under|losing money honestly]]. [[Every boat on the coast|Every fisherman on the coast|Every boat that comes in]] needs ice. Every peso of yours could [[freeze in it|go in with the fish|sit in it a while]], she says, and come out [[clean|cold and clean|washed]].",
    left: {
      label: "Pass on the ice house.",
      meters: { heat: "+s", loyalty: "-s" },
      result: "{ines} files the ice house under “later.” Somebody else buys it. They make a lot of ice."
    },
    right: {
      label: "Buy the ice house.",
      meters: { product: "-m", loyalty: "+s" },
      ongoing: { id: "ice_house", label: "The ice house", per: { heat: -1 }, seasons: 12 },
      result: "You own an ice house. It loses money every month on paper, which is exactly the right amount. The fishermen like the new prices."
    }
  },
  {
    id: "ong_stop_ice_house",
    title: "The Inspector",
    tags: ["money", "law"],
    when: { running: ["ice_house"] },
    weight: 30, cooldown: 8,
    speaker: "inspector",
    slots: { inspector: { person: "cop" } },
    background: "bg.docks",
    text: "{inspector}, from the tax office in the capital, has come to see how an ice house on a small dock moves [[so much ice|so much money|ice in the dry season]]. {inspector.he|cap} has brought a calculator and [[a lunch|a thermos|an assistant]].",
    left: {
      label: "Sell it quietly.",
      meters: { product: "-s", fear: "-s" },
      stop: ["ice_house"],
      result: "You sell the ice house to a cousin of a cousin at a loss. {inspector.first} goes back to the capital with nothing but a sunburn."
    },
    right: {
      label: "Show {inspector.him} the books.",
      meters: { heat: "+m", fear: "+s" },
      result: "{inspector.first} reads the books for a week and finds them perfect. {inspector.he|cap} says that's what worries {inspector.him}."
    }
  },

  // ---- The widows' envelopes: loyalty rises, every season ----
  {
    id: "ong_the_widows",
    title: "The Widows",
    tags: ["crew", "home"],
    when: { rank: { min: "lieutenant" } },
    weight: 12, cooldown: 200,
    speaker: "narrator",
    background: "bg.church",
    text: "There are [[seven|nine|eleven]] women in Puerto Garza whose husbands [[died working for you|died on your trucks|didn't come home from your work]]. They sit together [[at Mass|at the noon Mass|on Sundays]], in the third row. {anselmo} has [[mentioned it|brought it up|noticed it aloud]], [[twice|once, loudly|in a homily]].",
    left: {
      label: "Send flowers to each.",
      meters: { loyalty: "-s", fear: "+s" },
      result: "The flowers arrive. The women put them on the graves, all together, in a row you can see from the road."
    },
    right: {
      label: "Send an envelope a month.",
      meters: { product: "-m", fear: "-s" },
      ongoing: { id: "widows_envelopes", label: "The widows' envelopes", per: { loyalty: 1 }, seasons: 12 },
      result: "An envelope goes to each of them on the first. Your men hear about it. They start driving a little more carefully, and a little harder."
    }
  },
  {
    id: "ong_stop_widows",
    title: "Too Many Envelopes",
    tags: ["crew", "money"],
    when: { running: ["widows_envelopes"] },
    weight: 30, cooldown: 8,
    speaker: "ines",
    background: "bg.office",
    text: "{ines} shows you the [[line|page|column]] for the widows. It has [[grown|gotten longer|doubled]]: [[four new names this year|a mother as well as a wife|a girlfriend nobody knew about]]. She says [[the Partners have asked|the Partners want to know|two of the Partners have asked]] whether the Company is [[a business or a parish|a company or a church|in the charity business]].",
    left: {
      label: "Stop the envelopes.",
      meters: { loyalty: "-m", product: "+s" },
      stop: ["widows_envelopes"],
      result: "The envelopes stop on the first. The women still sit together in the third row. Now they look at you."
    },
    right: {
      label: "Pay them yourself.",
      meters: { product: "-m", loyalty: "+s" },
      result: "You move the envelopes to your own account. {ines} writes it down as a personal expense, which is a phrase she uses about three things."
    }
  },

  // ---- The Tailor's toll on the coast road ----
  {
    id: "ong_the_toll",
    title: "The Toll",
    tags: ["rivals", "loads"],
    when: { rank: { min: "runner" }, cast: { tailor: { status: "active" } } },
    weight: 12, cooldown: 200,
    speaker: "tailor",
    background: "bg.road",
    text: "{tailor} has [[a checkpoint|men with a rope|a roadblock]] now at the bend past [[La Salina|Tres Palmas|the old mill]]. He offers your trucks a toll: [[a few kilos a truck|a small envelope a month|one truck in twenty]], and nobody [[gets hurt|has to get hurt|gets a flat tire]]. He calls it [[a courtesy|a kindness|good manners]].",
    left: {
      label: "Go around by the hills.",
      meters: { product: "-m", heat: "+s" },
      result: "The hill road adds a day and a broken axle a month. The Tailor sends word that his checkpoint misses you."
    },
    right: {
      label: "Pay the toll.",
      meters: { fear: "-m", loyalty: "+s" },
      ongoing: { id: "tailor_toll", label: "The Tailor's toll", per: { product: -1 }, seasons: 10 },
      result: "Your trucks pass the bend every week, slowing down to hand something out the window. The Tailor's boys wave."
    }
  },
  {
    id: "ong_stop_toll",
    title: "The Bend in the Road",
    tags: ["rivals", "loads"],
    when: { running: ["tailor_toll"] },
    weight: 30, cooldown: 8,
    speaker: "tavo",
    background: "bg.road",
    text: "{tavo} has counted what the toll has [[cost so far|cost you|eaten]], [[on a napkin|in his head|twice]]. He says [[the checkpoint at the bend|the thing at the bend|the Tailor's checkpoint]] is [[four boys and a shed|six men and a radio|a shack and a dog]]. He says it could be [[gone by morning|gone by Sunday|a bad memory]].",
    left: {
      label: "Keep paying.",
      meters: { fear: "-s", loyalty: "-s" },
      result: "You keep paying. {tavo} folds the napkin and puts it in his shirt pocket, where it stays all year."
    },
    right: {
      label: "Wipe out the checkpoint.",
      meters: { heat: "+m", fear: "+m" },
      stop: ["tailor_toll"],
      result: "In the morning the shed is gone and the road is clear. The Tailor sends no word at all, which is worse."
    }
  },

  // ---- The song: heat rises, fear too ----
  {
    id: "ong_the_song",
    title: "The Song",
    tags: ["town", "rituals"],
    when: { rank: { min: "lieutenant" } },
    weight: 12, cooldown: 200,
    speaker: "narrator",
    background: "bg.cantina",
    text: "A band from [[the hills|El Ancla|the capital]] has written a song about you. It has [[an accordion|a tuba|very good trumpets]] and your [[nickname|name|initials]] in the chorus. The [[bandleader|singer|accordion player]] wants your blessing, and a little money to [[press the record|make the tape|go on the radio]].",
    left: {
      label: "Ask the band to drop it.",
      meters: { fear: "-m", loyalty: "+s" },
      result: "The band records a song about someone else. It's a hit. You hear it in every taxi for a year."
    },
    right: {
      label: "Pay for the record.",
      meters: { fear: "+m", product: "-s" },
      ongoing: { id: "the_song", label: "The song about you", per: { heat: 1 }, seasons: 8 },
      result: "The song plays in every cantina on the coast. Everyone knows the chorus. Somewhere up north, a man with a translator listens to it twice."
    }
  },
  {
    id: "ong_stop_song",
    title: "Off the Air",
    tags: ["town", "rituals"],
    when: { running: ["the_song"] },
    weight: 30, cooldown: 8,
    speaker: "narrator",
    background: "bg.radio",
    text: "The song [[about you|with your name|they wrote about you]] is [[number one|still playing|on the radio every hour]]. A man from [[the state government|the governor's office|the capital]] has asked the stations to [[stop playing it|take it off the air|stop]]. The stations have [[asked you|quietly asked you|sent someone to ask]] what you'd like them to do.",
    left: {
      label: "Let it play.",
      meters: { heat: "+s", fear: "+s" },
      result: "It keeps playing. A boy at the market sings it to you, not knowing who you are. He gets the words right."
    },
    right: {
      label: "Ask the stations to stop.",
      meters: { fear: "-m", loyalty: "+s" },
      stop: ["the_song"],
      result: "The stations stop. The cantinas keep playing it from the jukebox, but quieter, and only after midnight."
    }
  },

  // ---- The doctor in the capital ----
  {
    id: "ong_the_specialist",
    title: "The Specialist",
    tags: ["home", "money"],
    when: { rank: { min: "runner" } },
    weight: 12, cooldown: 200,
    speaker: "narrator",
    background: "bg.clinic",
    text: "Your [[mother's|father's|aunt's]] [[kidneys are failing|kidneys are giving out|kidneys are tired]]. The clinic [[in Puerto Garza|in town|down the road]] can do [[nothing|a little|what it can]]. A specialist in the capital can do more, every two weeks, for a price [[that's in dollars|in dollars|nobody says out loud]].",
    left: {
      label: "Ask the Company for help.",
      meters: { loyalty: "-m", fear: "-s" },
      result: "{ines} arranges it in an afternoon. The Company pays, and the Company writes it down, in the column where favors go."
    },
    right: {
      label: "Pay for it yourself.",
      meters: { loyalty: "+s", fear: "+s" },
      ongoing: { id: "specialist", label: "The specialist's bills", per: { product: -1 }, seasons: 12 },
      result: "You pay for the bus, the specialist, and the hotel. Your family stops asking where the money comes from. They know where it goes."
    }
  },
  {
    id: "ong_stop_specialist",
    title: "A Clinic of Your Own",
    tags: ["home", "town"],
    when: { running: ["specialist"] },
    weight: 30, cooldown: 8,
    speaker: "anselmo",
    background: "bg.clinic",
    text: "{anselmo} [[says|thinks|has worked out that]] the clinic could buy [[its own machine|a dialysis machine|the machine from the capital]] and do it here, for [[everyone in Puerto Garza|everyone on the coast|anyone]] who needs it. He knows [[exactly what it costs|the price to the peso|what it costs]]. He has [[the brochure|the brochure with him|a brochure, folded]].",
    left: {
      label: "Keep going to the capital.",
      meters: { loyalty: "-s", fear: "-s" },
      result: "You keep riding the bus every two weeks. {anselmo} keeps the brochure on his desk, in case you change your mind."
    },
    right: {
      label: "Buy the clinic a machine.",
      meters: { product: "-m", loyalty: "+m" },
      stop: ["specialist"],
      result: "The machine arrives in a truck with a bow on it. Eleven people in Puerto Garza use it the first month. One of them is a cop."
    }
  },

  // ---- The cook's habit ----
  {
    id: "ong_the_testing",
    title: "Quality Control",
    tags: ["loads", "home"],
    when: { origin: "chemist" },
    weight: 12, cooldown: 200,
    speaker: "narrator",
    background: "bg.night",
    text: "The buyers [[up north|in Port Calder|across the border]] have started complaining about [[the batches|the last batch|the purity]]. The only way to know for sure is to [[taste it|test it on yourself|try a little]]. You've done it [[twice now|three times now|twice this month]]. [[You didn't hate it.|It wasn't bad.|You liked it, a little.]]",
    left: {
      label: "Hire a tester.",
      meters: { product: "-s", fear: "-s" },
      result: "You hire a boy from the market to do it. He's very enthusiastic. You stop having him do it after a month, for his own sake."
    },
    right: {
      label: "Keep testing it yourself.",
      meters: { product: "+m", loyalty: "-s" },
      ongoing: { id: "the_habit", label: "The habit", per: { fear: -1 }, seasons: 10 },
      result: "The batches are perfect. You're up at four every morning now, cleaning things that are already clean."
    }
  },
  {
    id: "ong_stop_habit",
    title: "Sleep",
    tags: ["home"],
    when: { running: ["the_habit"] },
    weight: 30, cooldown: 8,
    speaker: "narrator",
    background: "bg.home",
    text: "You haven't slept a full night in [[a month|six weeks|a long time]]. Your men have started [[finishing your sentences|repeating things|speaking slowly]] for you, kindly. There's a [[clinic|convent|house]] in the hills run by nuns who [[don't ask what you do|ask nothing|have heard everything]].",
    left: {
      label: "Push through.",
      meters: { fear: "-s", heat: "+s" },
      result: "You push through. One night you count the same bag three times and get three different answers. Nobody mentions it."
    },
    right: {
      label: "Go to the nuns.",
      meters: { product: "-m", loyalty: "-s" },
      stop: ["the_habit"],
      result: "Three weeks with the nuns. They feed you soup and make you weed the garden. You come back slower and sleep like a stone."
    }
  }
]);
