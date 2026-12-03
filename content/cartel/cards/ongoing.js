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
    text: "A load went missing [[on your watch|while you slept|on the way north]], owed back by [[Friday|the first|Sunday]]. {lender} behind the market can lend it tonight. A loan [[costs loyalty|costs you loyalty|costs some loyalty]] and interest. Selling your truck [[costs fear|costs you fear|costs some fear]].",
    left: {
      label: "Borrow from {lender.first}.",
      meters: { product: "+l", loyalty: "-s" },
      ongoing: { id: "market_loan", label: "The market loan", per: { product: -1 }, seasons: 10 },
      result: "{lender.first} hands it over in a bread bag and writes your name in pencil, which can be erased, {lender.he} says, once you've paid."
    },
    right: {
      label: "Sell your truck.",
      meters: { product: "+m", fear: "-s" },
      result: "A man from El Ancla gives you a third of what the truck is worth and a ride home in it. The other runners watch you walk to work."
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
    text: "A [[bad month on the road|slow month at the port|month of storms]], and payroll is {sum} short. A free port banker will cover it at [[four|five|six]] percent a week. Borrowing [[costs product|costs you product|costs some product]] every week. Shorting the men [[costs loyalty|costs you loyalty|costs some loyalty]].",
    left: {
      label: "Borrow to make payroll.",
      meters: { product: "+l", loyalty: "+s" },
      ongoing: { id: "market_loan", label: "The free port loan", per: { product: -1 }, seasons: 10 },
      result: "The envelopes go out full. The banker's man comes by every Monday after that, polite as a priest, for two years."
    },
    right: {
      label: "Short the men.",
      meters: { loyalty: "-m", product: "+m" },
      result: "The envelopes go out thin. Nobody complains to your face. Two drivers start taking calls from La Salina."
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
    text: "The lender [[has|suddenly has|now has]] a [[daughter getting married|new boat to pay for|sudden need]], and would take it as [[a kindness|a favor|a courtesy]] if you paid the rest now, [[in cash|by Sunday|before the wedding]]. Paying [[costs product|costs you product|costs some product]]. Weekly [[costs fear|costs you fear|costs some fear]].",
    left: {
      label: "Keep paying weekly.",
      meters: { fear: "-m", loyalty: "-s" },
      result: "You pay the week. By Sunday the whole market knows what you owe, to the peso, from the lender's wife."
    },
    right: {
      label: "Pay it all off.",
      meters: { product: "-m", fear: "+s" },
      stop: ["market_loan"],
      result: "You pay it all in cash, in front of the market. The lender shakes your hand for longer than you'd like."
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
    text: "{ruelas} is [[tired of dinners|bored of lobster|getting fat on dinners]] and wants [[a monthly envelope|a salary|a pension, as he puts it]] to keep the patrol boats [[somewhere else|in for repairs|across the bay]]. Dinners [[draw heat|bring heat|draw attention]]. A salary [[costs product|costs you product|costs some product]] monthly.",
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
    text: "{ruelas} [[says he|tells you he|lets you know he]] has [[a new boat to look after|a new admiral to worry about|three children in private school]], and would like [[a raise|a little more|a raise, a small one]]. Cutting him off [[draws heat|brings heat|draws the heat]]. Paying [[costs product|costs you product|costs some product]].",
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
    text: "A gray car has sat across from your house [[for a week|since Tuesday|every night]], [[two men|two men in suits|two men in short sleeves]] inside, [[eating sandwiches|reading the paper|not eating]]. Not local. Moving house [[costs product|costs you product|costs some product]]. Waving [[costs nothing, until it does|is free, for now|costs nothing yet]].",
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
    text: "{tavo} has found [[a man|a man from the capital|an electrician]] who can sweep a house for [[microphones|wires|anything that listens]] and lose the gray car, for [[a surgeon's fee|a lawyer's fee|a fortune]]. The sweep [[costs product|costs you product|costs some product]]. Living with the tail [[draws heat|brings heat|draws the heat]].",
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
    text: "{ines} has found an ice house [[on the docks|by the fish market|at the end of the pier]] that's [[for sale|going under|losing money honestly]]. Your money could go in with the fish and come out [[clean|cold and clean|washed]]. Buying [[costs product|costs you product|costs some product]]. Passing [[draws heat|brings heat|draws the heat]].",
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
    text: "{inspector} from the tax office wants to know how a small ice house moves [[so much ice|so much money|ice in the dry season]], with a calculator and [[a lunch|a thermos|an assistant]]. Selling [[costs product|costs you product|costs some product]]. The books draw heat.",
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
    text: "[[Seven|Nine|Eleven]] widows of your men sit together [[at Mass|on Sundays|at the noon Mass]] in the third row, and {anselmo} has [[mentioned it|noticed it aloud]] [[twice|in a homily]]. Flowers [[cost loyalty|cost you loyalty|cost some loyalty]]. A monthly envelope [[costs product|costs you product|costs some product]].",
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
    text: "{ines} shows you the widows' [[line|page|column]]: it has [[grown|doubled]], [[four new names this year|a girlfriend nobody knew about]]. [[The Partners ask|Two Partners ask]] if this is [[a business or a parish|a charity]]. Paying yourself [[costs product|costs you product|costs some product]]. Stopping [[costs loyalty|costs you loyalty|costs some loyalty]].",
    left: {
      label: "Pay them yourself.",
      meters: { product: "-m", loyalty: "+s" },
      result: "You move the envelopes to your own account. {ines} writes it down as a personal expense, which is a phrase she uses about three things."
    },
    right: {
      label: "Stop the envelopes.",
      meters: { loyalty: "-m", product: "+s" },
      stop: ["widows_envelopes"],
      result: "The envelopes stop on the first. The women still sit together in the third row. Now they look at you."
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
    text: "{tailor} has [[a checkpoint|a roadblock]] at the bend past [[La Salina|Tres Palmas|the old mill]], and offers a toll: [[a few kilos a truck|one truck in twenty]]. He calls it [[a courtesy|good manners]]. Going around [[costs product|costs you product|costs some product]]. Paying [[costs fear|costs you fear|costs some fear]].",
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
    text: "{tavo} has counted what the toll has [[cost so far|cost you|eaten]]. [[The checkpoint at the bend|The thing at the bend|The Tailor's checkpoint]] is [[four boys and a shed|six men and a radio|a shack and a dog]], and could be [[gone by morning|gone by Sunday|a bad memory]]. Wiping it out [[draws heat|brings heat|draws the heat]]. Paying [[costs fear|costs you fear|costs some fear]].",
    left: {
      label: "Wipe out the checkpoint.",
      meters: { heat: "+m", fear: "+m" },
      stop: ["tailor_toll"],
      result: "In the morning the shed is gone and the road is clear. The Tailor sends no word at all, which is worse."
    },
    right: {
      label: "Keep paying.",
      meters: { fear: "-s", loyalty: "-s" },
      result: "You keep paying. {tavo} folds the napkin and puts it in his shirt pocket, where it stays all year."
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
    text: "A band from [[the hills|El Ancla|the capital]] wrote a song with your [[nickname|name|initials]] in the chorus, and wants money to [[press the record|go on the radio|make the tape]]. Paying [[draws attention|brings attention|draws eyes]] up north. Asking them to drop it [[costs fear|costs you fear|costs some fear]].",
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
    text: "Your song is [[number one|still playing|on every hour]]. A man from [[the state government|the governor's office|the capital]] wants it off the air, and the stations [[asked you|sent someone to ask]]. Letting it play [[draws heat|brings heat|draws attention]]. Stopping it [[costs fear|costs you fear|costs some fear]].",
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
    text: "Your [[mother's|father's|aunt's]] kidneys are [[failing|giving out]]. The clinic in [[Puerto Garza|town]] can do [[nothing|a little]]. A specialist in the capital costs dollars every two weeks. The Company's help [[costs loyalty|costs you loyalty|costs some loyalty]]. Paying yourself [[costs product|costs you product|costs some product]].",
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
      label: "Buy the clinic a machine.",
      meters: { product: "-m", loyalty: "+m" },
      stop: ["specialist"],
      result: "The machine arrives in a truck with a bow on it. Eleven people in Puerto Garza use it the first month. One of them is a cop."
    },
    right: {
      label: "Keep going to the capital.",
      meters: { loyalty: "-s", fear: "-s" },
      result: "You keep riding the bus every two weeks. {anselmo} keeps the brochure on his desk, in case you change your mind."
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
    text: "The buyers [[up north|in Port Calder|across the border]] complain about the batches. You've tested them on yourself [[twice now|three times now]]. [[You didn't hate it.|It wasn't bad.]] Testing on [[costs loyalty|costs you loyalty|costs some loyalty]], and you. A tester [[costs product|costs you product|costs some product]].",
    left: {
      label: "Keep testing it yourself.",
      meters: { product: "+m", loyalty: "-s" },
      ongoing: { id: "the_habit", label: "The habit", per: { fear: -1 }, seasons: 10 },
      result: "The batches are perfect. You're up at four every morning now, cleaning things that are already clean."
    },
    right: {
      label: "Hire a tester.",
      meters: { product: "-s", fear: "-s" },
      result: "You hire a boy from the market to do it. He's very enthusiastic. You stop having him do it after a month, for his own sake."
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
    text: "You haven't slept a full night in [[a month|six weeks|a long time]], and your men [[finish your sentences|speak slowly|repeat things]] for you. Nuns in the hills [[ask nothing|have heard everything]]. Pushing through [[draws heat|brings heat|draws attention]]. The nuns [[cost product|cost you product|cost some product]].",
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
