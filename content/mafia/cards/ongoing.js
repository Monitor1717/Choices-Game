// Ongoing effects (DESIGN.md 14.16): choices that start something that runs every
// season, and the later cards that stop them. Each effect is named on its result
// line, ticks beside its meters, and sits in the Ledger's Running list.
// Starters come once a career. A stop card comes only while its effect runs.
Game.pack("mafia").cards([

  // ---- Benny Carafa's loan: cash now, cash every season after ----
  {
    id: "ong_the_short_month",
    title: "The Short Month",
    tags: ["money", "vice"],
    when: { rank: { max: "soldier" } },
    weight: 12, cooldown: 200,
    speaker: "narrator",
    slots: { bar: { pool: "bar" }, day: { pool: "day" } },
    background: "bg.bar",
    text: "Rent is due {day} and you're short by [[a week|two weeks|a good week]] of work. Benny Carafa at {bar} can lend it tonight, at [[friendly|reasonable|famous]] rates. His loan drains you every week for months. Selling the car [[costs face|costs you face|costs some face]].",
    left: {
      label: "Sell the car.",
      meters: { cash: "+m", respect: "-s" },
      result: "You sell the car to a man from Ferry Street for half what it's worth. You take the bus to collections now. People notice."
    },
    right: {
      label: "Borrow from Carafa.",
      meters: { cash: "+l", respect: "-s" },
      ongoing: { id: "carafa_loan", label: "Benny Carafa's loan", per: { cash: -1 }, seasons: 10 },
      result: "Carafa counts it out twice and writes your name in a small green book. The vig comes due every week, rain or shine."
    }
  },
  {
    id: "ong_the_payroll_gap",
    title: "The Payroll Gap",
    tags: ["money", "crew"],
    when: { rank: { min: "capo" } },
    weight: 12, cooldown: 200,
    speaker: "narrator",
    slots: { sum: { pool: "sum", tags: ["mid"] } },
    background: "bg.office",
    text: "A [[bad month on the docks|slow month at the fish market|cold month on the piers]], and Friday's crew envelopes are {sum} short. Benny Carafa offers a loan that [[drains you|bleeds you|costs you]] every week for months. Shorting the crew [[costs their loyalty|loses their loyalty|costs you their loyalty]].",
    left: {
      label: "Borrow to make payroll.",
      meters: { cash: "+l", loyalty: "+s" },
      ongoing: { id: "carafa_loan", label: "Benny Carafa's loan", per: { cash: -1 }, seasons: 10 },
      result: "Every man gets his envelope on Friday. Carafa gets his on Monday, every Monday, for two years."
    },
    right: {
      label: "Short the crew.",
      meters: { loyalty: "-m", cash: "+m" },
      result: "The envelopes are thin and the crew says nothing, which is worse than complaining. Two of them start eating lunch somewhere else."
    }
  },
  {
    id: "ong_stop_carafa",
    title: "Carafa Comes Early",
    tags: ["money", "vice"],
    when: { running: ["carafa_loan"] },
    weight: 30, cooldown: 8,
    speaker: "narrator",
    slots: { bar: { pool: "bar" } },
    background: "bg.bar",
    text: "Benny Carafa sits down at {bar} uninvited. His [[daughter|niece|granddaughter]] is getting married, and he'd like the rest of the loan now. Paying it all costs a lump. Paying the week [[costs face|costs you face|costs some face]], at the wedding too.",
    left: {
      label: "Pay the week.",
      meters: { respect: "-m", loyalty: "-s" },
      result: "You pay the week. Carafa says he understands, the way a man says it when he's going to tell everyone at the wedding."
    },
    right: {
      label: "Pay it all off.",
      meters: { cash: "-m", respect: "+s" },
      stop: ["carafa_loan"],
      result: "You pay him at the bar, in front of everyone. He tears your page out of the green book and hands it to you. You keep it."
    }
  },

  // ---- Prokop's month: a cop on the payroll ----
  {
    id: "ong_prokop_offer",
    title: "A Quiet Month",
    tags: ["law", "money"],
    when: { rank: { min: "soldier" }, cast: { prokop: { status: "active" } } },
    weight: 12, cooldown: 200,
    speaker: "prokop",
    slots: { day: { pool: "day" } },
    background: "bg.precinct",
    text: "{prokop} says the plainclothes squad has your [[corner|block|card game]] on a list, and for an envelope every month it [[gets lost|goes missing]]. Paying cools heat and [[costs money|costs cash|costs you money]] for months. [[Refusing|Saying no|Turning it down]] brings the squad.",
    left: {
      label: "Put him on the month.",
      meters: { cash: "-s", heat: "-s" },
      ongoing: { id: "prokop_month", label: "Prokop's month", per: { heat: -1, cash: -1 }, seasons: 8 },
      result: "The first of every month, an envelope goes under the windshield wiper of a brown Plymouth. The list stays lost."
    },
    right: {
      label: "Refuse to pay Prokop.",
      meters: { heat: "+m", respect: "+s" },
      result: "{prokop} smiles and says it was only an offer. The plainclothes squad parks across the street for a week, eating sandwiches."
    }
  },
  {
    id: "ong_the_station_house",
    title: "The Desk Sergeant",
    tags: ["law", "crew"],
    when: { rank: { min: "capo" }, cast: { prokop: { status: "active" } } },
    weight: 12, cooldown: 200,
    speaker: "prokop",
    slots: { day: { pool: "day" } },
    background: "bg.precinct",
    text: "{prokop} says a crew your size needs [[more than one|a second]] friend in the station house, and the desk sergeant has [[a boat|a boat and a mortgage]]. Paying him [[costs money|costs cash|costs you money]] every month. Paying nobody [[brings arrests|brings the arrests|brings raids]].",
    left: {
      label: "Pay nobody.",
      meters: { heat: "+m", respect: "+m" },
      result: "You tell {prokop} the crew doesn't rent policemen. Word gets around the station house, and so do your crew's license plates."
    },
    right: {
      label: "Pay the desk too.",
      meters: { cash: "-s", respect: "+s" },
      ongoing: { id: "prokop_month", label: "Prokop's month", per: { heat: -1, cash: -1 }, seasons: 8 },
      result: "Your crew's names stop appearing on the overnight sheet. The sergeant names the boat after his mother, he says."
    }
  },
  {
    id: "ong_stop_prokop",
    title: "Prokop Wants More",
    tags: ["law", "money"],
    when: { running: ["prokop_month"] },
    weight: 30, cooldown: 8,
    speaker: "prokop",
    slots: { day: { pool: "day" } },
    background: "bg.street",
    text: "{prokop} says his lieutenant knows now, and has a wife who likes [[Florida|Miami|the Keys]]. The envelope gets thicker [[this month|on {day}]]. Paying the raise [[costs money|costs cash|costs you money]]. Cutting him loose brings the squad back.",
    left: {
      label: "Cut him loose.",
      meters: { heat: "+s", respect: "+s" },
      stop: ["prokop_month"],
      result: "You tell {prokop} the month is over. He nods and gets back in the Plymouth. The plainclothes squad finds your corner again by Tuesday."
    },
    right: {
      label: "Pay the raise.",
      meters: { cash: "-m", heat: "-m" },
      result: "The envelope gets thicker. {prokop} says the lieutenant sends his regards from Fort Lauderdale."
    }
  },

  // ---- A habit ----
  {
    id: "ong_just_to_sleep",
    title: "Just to Sleep",
    tags: ["vice", "home"],
    weight: 10, cooldown: 200,
    speaker: "narrator",
    slots: { day: { pool: "day" } },
    background: "bg.home",
    text: "You haven't slept a night in [[a month|six weeks|since the spring]]. A doctor on [[Cable Street|Halyard Street|Tannery Row]] sells pills for forty dollars, and they work. They cost money and goodwill every month. Lying awake makes you [[short with people|short-tempered|short with the crew]].",
    left: {
      label: "Take the pills.",
      meters: { respect: "+s", heat: "-s" },
      ongoing: { id: "the_habit", label: "the pills", per: { cash: -1, loyalty: -1 }, seasons: 12 },
      result: "You sleep like a child. In the morning you're sharp for an hour. Then you need the doctor again, and then again."
    },
    right: {
      label: "Lie awake.",
      meters: { respect: "-m", loyalty: "+s" },
      result: "You lie awake and count the ceiling. You're short with people at the club. But you're still yourself at three in the morning."
    }
  },
  {
    id: "ong_stop_habit",
    title: "Clean",
    tags: ["vice", "home"],
    when: { running: ["the_habit"] },
    weight: 30, cooldown: 8,
    speaker: "renzo",
    slots: { day: { pool: "day" } },
    background: "bg.home",
    text: "{renzo} finds the bottle in your [[coat|glove box|desk drawer]]. His cousin went to a farm upstate for a month and came back [[himself|a new man]], and he'll drive you. The farm costs a month away. [[Refusing|Saying no|Turning it down]] [[costs his trust|loses his trust|costs you his trust]].",
    left: {
      label: "Refuse the farm, keep the pills.",
      meters: { loyalty: "-m", respect: "-s" },
      result: "{renzo} puts the bottle back where you keep it. He says the offer stands. He says it like he has said it before."
    },
    right: {
      label: "Go to the farm.",
      meters: { cash: "-s", respect: "-s" },
      stop: ["the_habit"],
      result: "A month of milking cows and shaking. You come back thinner and you sleep badly, but you sleep. {renzo} never mentions it again."
    }
  },

  // ---- The Thursday game ----
  {
    id: "ong_thursday_game",
    title: "Thursday Nights",
    tags: ["vice", "crew"],
    weight: 10, cooldown: 200,
    speaker: "narrator",
    slots: { bar: { pool: "bar" } },
    background: "bg.bar",
    text: "There's a seat at the Thursday game upstairs at {bar}: real stakes, men who matter. Sitting in every week wins their respect and loses you a little money every week. Dealing yourself out costs the standing.",
    left: {
      label: "Deal yourself out.",
      meters: { respect: "-m", cash: "+s" },
      result: "You say Thursdays are bad for you. They fill the seat by eight o'clock with a man from the docks who loses more gracefully."
    },
    right: {
      label: "Sit in every Thursday.",
      meters: { respect: "+m", loyalty: "-s" },
      ongoing: { id: "thursday_game", label: "the Thursday game", per: { cash: -1 }, seasons: 10 },
      result: "Every Thursday you sit with men who matter, and every Thursday you lose a little to them. They like you very much."
    }
  },
  {
    id: "ong_stop_thursday",
    title: "The Marker",
    tags: ["vice", "money"],
    when: { running: ["thursday_game"] },
    weight: 30, cooldown: 8,
    speaker: "narrator",
    slots: { bar: { pool: "bar" } },
    background: "bg.bar",
    text: "Your marker at the Thursday game at {bar} is long enough that the house wants it settled. [[Everyone|The whole table]] is pretending not to listen. Doubling the stakes risks more. Settling and quitting [[costs face|costs you face|costs some face]].",
    left: {
      label: "Double the stakes.",
      meters: { cash: "-m", respect: "+m" },
      result: "You win a hand that people talk about for a month. You lose the rest of the night. The marker is longer than before."
    },
    right: {
      label: "Settle and quit.",
      meters: { cash: "-s", respect: "-s" },
      stop: ["thursday_game"],
      result: "You settle the marker and give up the seat. The game goes on without you. Somebody else's luck is the talk of the Lantern now."
    }
  },

  // ---- Legitimate business: the laundromat, the car wash, the bakery ----
  {
    id: "ong_pell_laundromat",
    title: "Wash and Fold",
    tags: ["money", "home"],
    when: { rank: { min: "soldier" } },
    weight: 12, cooldown: 200,
    speaker: "narrator",
    slots: { day: { pool: "day" } },
    background: "bg.street",
    text: "The laundromat on Pell Street is for sale, [[twelve|ten|fourteen]] machines and a cash drawer, and the owner wants an answer by {day}. It [[costs a lot|costs plenty|costs a great deal]] up front, then washes a little money every month. Passing keeps the cash.",
    left: {
      label: "Let it close.",
      meters: { cash: "+m", loyalty: "-s" },
      result: "Somebody turns it into a nail salon. The old ladies from the block do their wash in the next neighborhood now, and they mention it."
    },
    right: {
      label: "Buy the laundromat.",
      meters: { cash: "-l", heat: "-s" },
      ongoing: { id: "laundromat", label: "the laundromat", per: { cash: 1, heat: -1 }, seasons: 10 },
      result: "You own a row of machines and a change counter. The books say you earn a living washing shirts. Some of the money even comes from shirts."
    }
  },
  {
    id: "ong_stop_laundromat",
    title: "An Offer on Pell Street",
    tags: ["money", "law"],
    when: { running: ["laundromat"] },
    weight: 30, cooldown: 8,
    speaker: "narrator",
    slots: { day: { pool: "day" } },
    background: "bg.street",
    text: "A man in a [[camel|gray|long]] coat offers [[twice|three times]] what you paid for the laundromat, and the FBI has been asking the change counter questions. Selling [[costs face|costs you face|costs some face]]. Keeping it [[draws heat|brings heat|draws attention]].",
    left: {
      label: "Sell the laundromat.",
      meters: { cash: "+m", respect: "-s" },
      stop: ["laundromat"],
      result: "The man in the coat takes the keys. The machines go to a scrapyard in Newark. The questions stop."
    },
    right: {
      label: "Keep the laundromat.",
      meters: { heat: "+m", respect: "+s" },
      result: "You keep your twelve machines. The questions keep coming. The shirts are very clean."
    }
  },
  {
    id: "ong_the_car_wash",
    title: "The Car Wash",
    tags: ["money", "crew"],
    when: { rank: { min: "capo" } },
    weight: 12, cooldown: 200,
    speaker: "narrator",
    slots: { day: { pool: "day" } },
    background: "bg.street",
    text: "A car wash on [[Route 9|the turnpike|Route 17]] has a [[broken|dead|bad]] conveyor and an owner with a [[bad back|bad heart]]. Buying in [[costs money|costs cash|costs you money]] now and pays clean every month. Passing keeps the cash and [[costs face|costs you face|costs some face]].",
    left: {
      label: "Buy into the car wash.",
      meters: { cash: "-m", loyalty: "+s" },
      ongoing: { id: "car_wash", label: "the car wash", per: { cash: 1, heat: -1 }, seasons: 8 },
      result: "Two of the crew work the towels in matching shirts. The tax man sees a car wash. The car wash sees a lot of cash for a Tuesday."
    },
    right: {
      label: "Pass on it.",
      meters: { cash: "+m", respect: "-s" },
      result: "The car wash closes in the fall. You drive past the empty bays twice a week on the way to the docks."
    }
  },
  {
    id: "ong_stop_car_wash",
    title: "The Inspector",
    tags: ["money", "law"],
    when: { running: ["car_wash"] },
    weight: 30, cooldown: 8,
    speaker: "narrator",
    slots: { day: { pool: "day" } },
    background: "bg.street",
    text: "A county [[inspector|health inspector|water inspector]] says the car wash drains run into [[the creek|the river|the bay]]. It could be a misunderstanding: his [[son|nephew]] needs a car by {day}. A car [[costs money|costs you money|costs cash]] and [[draws heat|brings heat|draws the heat]]. Selling the wash cheap [[costs face|costs you face|costs some face]].",
    left: {
      label: "Find his son a car.",
      meters: { cash: "-m", heat: "+s" },
      result: "The inspector's son drives a red Pontiac with your plates on it. The drains still run into the water. So far, so good."
    },
    right: {
      label: "Sell it cheap.",
      meters: { cash: "+s", respect: "-s" },
      stop: ["car_wash"],
      result: "You sell the car wash to the owner's nephew for what the conveyor cost. The drains are his problem now. The towels go with it."
    }
  },
  {
    id: "ong_the_cousins_bakery",
    title: "Your Cousin's Bakery",
    tags: ["money", "home"],
    when: { rank: { max: "soldier" } },
    weight: 10, cooldown: 200,
    speaker: "narrator",
    slots: { day: { pool: "day" } },
    background: "bg.bakery",
    text: "Your cousin wants to open a bakery on [[Mott Avenue|Mercer Street|Cable Street]] and needs someone to [[cover|pay for]] the ovens, and says [[twice|three times|more than once]] the family need never know. Covering them [[costs money|costs you money|costs cash]]. Saying no [[costs loyalty|costs you loyalty|costs some loyalty]].",
    left: {
      label: "Lend nothing.",
      meters: { loyalty: "-m", cash: "+s" },
      result: "Your cousin opens a smaller bakery with a bank loan and doesn't invite you to the ribbon cutting. Your aunt calls about it."
    },
    right: {
      label: "Cover the ovens.",
      meters: { cash: "-m", loyalty: "+s" },
      ongoing: { id: "cousins_bakery", label: "your cousin's bakery", per: { cash: 1 }, seasons: 12 },
      result: "The bakery opens in March. Every week an envelope of clean money comes back with a loaf of bread. The bread is excellent."
    }
  },
  {
    id: "ong_stop_bakery",
    title: "The Ovens",
    tags: ["money", "home"],
    when: { running: ["cousins_bakery"] },
    weight: 30, cooldown: 8,
    speaker: "narrator",
    slots: { day: { pool: "day" } },
    background: "bg.bakery",
    text: "Your cousin says the bakery needs new ovens [[or it closes|by spring|by {day}]], and the bank will lend if your name comes off the paperwork. Buying the ovens [[costs money|costs cash|costs you money]]. Taking your name off [[ends your cut|costs your cut|ends the envelopes]].",
    left: {
      label: "Buy the ovens.",
      meters: { cash: "-m", loyalty: "+m" },
      result: "You buy the ovens. Your cousin cries a little. The envelopes keep coming, slightly thinner, with slightly better bread."
    },
    right: {
      label: "Take your name off.",
      meters: { cash: "+s", loyalty: "-s" },
      stop: ["cousins_bakery"],
      result: "Your name comes off the paperwork. The ovens are new and the envelopes stop. The bread is still excellent, and still free."
    }
  },

  // ---- A piece of the book ----
  {
    id: "ong_decimals_book",
    title: "A Piece of the Book",
    tags: ["vice", "money"],
    when: { rank: { min: "soldier" }, cast: { decimal: { status: "active" } } },
    weight: 12, cooldown: 200,
    speaker: "decimal",
    slots: { day: { pool: "day" } },
    background: "bg.booth",
    text: "{decimal} has more [[football|baseball|fight]] action than his phones can take, and offers you a piece of the book if you bring bettors from [[the docks|the fish market|the piers]]. It pays every month and [[draws heat|brings heat|draws attention]]. [[Refusing|Saying no|Turning it down]] [[costs his goodwill|loses his goodwill|sours him on you]].",
    left: {
      label: "Take a piece of the book.",
      meters: { loyalty: "+s", heat: "+s" },
      ongoing: { id: "decimal_book", label: "a piece of the book", per: { cash: 1, heat: 1 }, seasons: 12 },
      result: "Everyone down there bets on everything: horses, fights, the weather. {decimal} sends your share every Monday with the figures written in green."
    },
    right: {
      label: "Stay out of it.",
      meters: { loyalty: "-m", heat: "-s" },
      result: "{decimal} says the offer has a short life, like all good odds. He gives your piece to somebody else."
    }
  },
  {
    id: "ong_your_own_corner",
    title: "The Corner Slips",
    tags: ["vice", "collections"],
    when: { rank: { max: "soldier" }, cast: { decimal: { status: "active" } } },
    weight: 10, cooldown: 200,
    speaker: "decimal",
    slots: { day: { pool: "day" } },
    background: "bg.street",
    text: "{decimal} needs someone taking numbers slips on the corner by the [[subway stairs|newsstand|bus stop]], [[small money|nickels and dimes]] every day. It pays a little every month and [[draws heat|brings heat|draws attention]]. [[Refusing|Saying no|Turning it down]] [[costs face|costs you face|costs some face]].",
    left: {
      label: "Take the corner.",
      meters: { respect: "+s", heat: "+s" },
      ongoing: { id: "decimal_book", label: "a piece of the book", per: { cash: 1, heat: 1 }, seasons: 12 },
      result: "Every morning the same faces, the same numbers. You learn everybody's mother's birthday. {decimal} learns how much you can carry."
    },
    right: {
      label: "Not on the street.",
      meters: { respect: "-m", heat: "-s" },
      result: "{decimal} gives the corner to a kid with a better coat. The kid is arrested in November. You weren't."
    }
  },
  {
    id: "ong_stop_book",
    title: "The Numbers Squad",
    tags: ["vice", "law"],
    when: { running: ["decimal_book"] },
    weight: 30, cooldown: 8,
    speaker: "decimal",
    slots: { day: { pool: "day" } },
    background: "bg.booth",
    text: "{decimal} says the state police have [[a new squad|a whole new squad|a new unit]] for numbers, and they've found the phones in the back of the [[candy store|shoe repair|pharmacy]]. Closing [[costs the income|costs the money|loses the income]]. Moving costs more and [[draws heat|brings heat|draws attention]].",
    left: {
      label: "Close the book.",
      meters: { cash: "-s", heat: "-s" },
      stop: ["decimal_book"],
      result: "The phones come out of the back room in a laundry bag. The squad raids an empty room and leaves angry. Your Mondays get quieter."
    },
    right: {
      label: "Move the phones.",
      meters: { cash: "-m", heat: "+m" },
      result: "The phones go to a dentist's office on Kiln Street. The book keeps running. The squad keeps looking, harder now."
    }
  },

  // ---- The federal tail ----
  {
    id: "ong_the_kitchen_phone",
    title: "The Kitchen Phone",
    tags: ["law", "home"],
    weight: 10, cooldown: 200,
    speaker: "narrator",
    slots: { day: { pool: "day" } },
    background: "bg.home",
    text: "It's [[raining|snowing|after midnight]], and you need to tell {crumbs} about {day}. The pay phone is [[six|eight|five]] blocks away, and the kitchen phone is right there. The walk [[costs time and goodwill|costs time and patience|costs an hour and goodwill]]. The kitchen phone [[may be tapped|could be tapped|might be tapped]].",
    left: {
      label: "Walk to the pay phone.",
      meters: { loyalty: "-m", heat: "-s" },
      result: "You walk to a pay phone in the rain and make a forty-second call. You catch a cold. Nobody catches anything else."
    },
    right: {
      label: "Use the kitchen phone.",
      meters: { loyalty: "+s", cash: "+s" },
      ongoing: { id: "fed_tail", label: "the federal tail", per: { heat: 1 }, seasons: 6 },
      result: "You make the call in your slippers. A week later the same gray Ford is parked across the street every morning. It has two men in it."
    }
  },
  {
    id: "ong_the_wedding",
    title: "The Big Wedding",
    tags: ["rituals", "law"],
    when: { rank: { min: "capo" } },
    weight: 10, cooldown: 200,
    speaker: "narrator",
    slots: { day: { pool: "day" } },
    background: "bg.church",
    text: "The wedding of the year is at the Harbor View on {day}, every made man from [[three|four]] families, and a [[phone company van|van from the phone company|plain van]] across the street. Going [[wins the crew|pleases the crew|wins your crew]] and puts a federal tail on you. A gift instead [[costs goodwill|costs you goodwill|loses goodwill]].",
    left: {
      label: "Go to the wedding.",
      meters: { loyalty: "+m", respect: "+s" },
      ongoing: { id: "fed_tail", label: "the federal tail", per: { heat: 1 }, seasons: 6 },
      result: "You dance with the bride and shake forty hands. The photographer at the back, it turns out, wasn't hired by the bride."
    },
    right: {
      label: "Send a gift.",
      meters: { loyalty: "-m", cash: "-s" },
      result: "You send a silver tray and your regrets. The bride's father notices who came and who sent trays. So does the telephone company."
    }
  },
  {
    id: "ong_stop_tail",
    title: "The Gray Ford",
    tags: ["law", "money"],
    when: { running: ["fed_tail"], cast: { lindqvist: { status: "active" } } },
    weight: 30, cooldown: 8,
    speaker: "lindqvist",
    slots: { day: { pool: "day" } },
    background: "bg.office",
    text: "{lindqvist} says the gray Ford outside is a [[federal detail|surveillance team]], and he can make a judge ask why [[by {day}|this week]]. The motion costs [[his usual rate|his rate|his usual fee]]. Lying low costs [[a month of your life|a month|a month at home]] and some respect.",
    left: {
      label: "File the motion.",
      meters: { cash: "-m", respect: "+s" },
      stop: ["fed_tail"],
      result: "The judge asks why. The gray Ford is gone on Monday. {lindqvist}'s bill arrives on Tuesday and is longer than the motion."
    },
    right: {
      label: "Lay low instead.",
      meters: { respect: "-m", loyalty: "-s" },
      stop: ["fed_tail"],
      result: "You stay home for a month. You go to church and the barber and nowhere else. The gray Ford gets bored before you do. Barely."
    }
  },

  // ---- The crew's salary ----
  {
    id: "ong_weekly_envelopes",
    title: "Every Friday",
    tags: ["crew", "money"],
    when: { rank: { min: "capo" } },
    weight: 12, cooldown: 200,
    speaker: "narrator",
    slots: { day: { pool: "day" } },
    background: "bg.office",
    text: "Your crew is paid by the job, which means some weeks they eat and some weeks they [[find their own work|go hungry]]. A salary, every {day}, [[good week or bad|rain or shine|win or lose]], would make them yours. It would also [[cost you|cost you plenty|add up]].",
    left: {
      label: "Pay by the job.",
      meters: { loyalty: "-m", cash: "+s" },
      result: "Nothing changes, which the crew notices. Hungry men work hard. They also listen when other people make offers."
    },
    right: {
      label: "Pay the crew weekly.",
      meters: { cash: "-s", loyalty: "+s" },
      ongoing: { id: "crew_salary", label: "the crew's salary", per: { cash: -1, loyalty: 1 }, seasons: 10 },
      result: "Every Friday, an envelope for every man. They start showing up early. One of them names his son after you, almost."
    }
  },
  {
    id: "ong_stop_salary",
    title: "A Lean Season",
    tags: ["crew", "money"],
    when: { running: ["crew_salary"] },
    weight: 30, cooldown: 8,
    speaker: "narrator",
    slots: { day: { pool: "day" } },
    background: "bg.office",
    text: "The docks are [[slow|dead|quiet]], the book is [[slower|worse]], and the {day} envelopes come out of your own pocket now. The crew doesn't know. [[The crew would like to keep not knowing.|Nobody has asked.|They suspect.]]",
    left: {
      label: "Keep paying.",
      meters: { cash: "-m", loyalty: "+m" },
      result: "You pay out of your own pocket and say nothing. One of them figures it out. He tells the others. They work harder."
    },
    right: {
      label: "Cut the salaries.",
      meters: { loyalty: "-s", respect: "-s" },
      stop: ["crew_salary"],
      result: "You tell them on a Friday, with no envelopes in your hand. They take it like men, and then they go back to finding their own work."
    }
  },

  // ---- The church roof ----
  {
    id: "ong_the_roof",
    title: "The Roof Fund",
    tags: ["rituals", "home"],
    weight: 10, cooldown: 200,
    speaker: "narrator",
    slots: { day: { pool: "day" } },
    background: "bg.church",
    text: "Father Mulcahy reads the roof fund's [[pledges|donors]] from the pulpit every {day}, biggest first. A pledge comes out of your take every season until the roof is done. Skip it, and the parish hears your name is missing.",
    left: {
      label: "Pledge money every season.",
      meters: { cash: "-s", respect: "+s" },
      ongoing: { id: "church_roof", label: "the roof fund", per: { cash: -1, respect: 1 }, seasons: 8 },
      result: "Your name is read from the pulpit every {day}, near the top. Old women nod at you on the steps. The pews dry out."
    },
    right: {
      label: "Skip it. Light a candle.",
      meters: { respect: "-m", cash: "+s" },
      result: "You light a candle for the roof instead. On {day}, Father Mulcahy reads the list and pauses where your name would go. The whole parish hears the pause."
    }
  },
  {
    id: "ong_stop_roof",
    title: "The Steeple Too",
    tags: ["rituals", "money"],
    when: { running: ["church_roof"] },
    weight: 30, cooldown: 8,
    speaker: "narrator",
    slots: { day: { pool: "day" } },
    background: "bg.church",
    text: "The roof is nearly done, and Father Mulcahy says the steeple is next. He reads your name from the pulpit [[again|once more|on Sunday]] before you've [[said yes|said anything]]. Pledging [[costs more money|costs more|costs you more]]. Ending it [[costs face|costs you face|costs some face]] in the parish.",
    left: {
      label: "Pledge the steeple.",
      meters: { cash: "-m", respect: "+s" },
      result: "Your name goes on the steeple fund too, near the top. The bells will ring for you, Father Mulcahy says. Eventually."
    },
    right: {
      label: "End the pledge.",
      meters: { respect: "-s", cash: "+s" },
      stop: ["church_roof"],
      result: "You tell Father Mulcahy the roof was your gift and the steeple will be someone else's. He reads a different name on Sunday."
    }
  },

  // ---- The bridge toll ----
  {
    id: "ong_the_bridge_toll",
    title: "The Bridge Toll",
    tags: ["rivals", "money"],
    when: { rank: { min: "soldier" }, cast: { tramontana: { status: "active" } } },
    weight: 12, cooldown: 200,
    speaker: "tramontana",
    slots: { day: { pool: "day" } },
    background: "bg.docks",
    text: "{tramontana} says your trucks have crossed his bridge free long enough. From {day}, a [[small|modest|reasonable]] toll every month, which [[costs money and face|costs cash and face|costs money and pride]]. Taking the long way avoids it and [[draws heat|brings heat|draws attention]].",
    left: {
      label: "Take the long way.",
      meters: { heat: "+m", respect: "+s" },
      result: "Your trucks go around by the turnpike, forty minutes longer. Nobody on Ferry Street can say you pay anyone."
    },
    right: {
      label: "Pay the toll.",
      meters: { heat: "-s", loyalty: "+s" },
      ongoing: { id: "bridge_toll", label: "the bridge toll", per: { cash: -1, respect: -1 }, seasons: 8 },
      result: "An envelope crosses the bridge every month. Your trucks cross after it. On Ferry Street they say you pay {tramontana} now."
    }
  },
  {
    id: "ong_stop_toll",
    title: "The Toll Goes Up",
    tags: ["rivals", "money"],
    when: { running: ["bridge_toll"] },
    weight: 30, cooldown: 8,
    speaker: "tramontana",
    slots: { day: { pool: "day" } },
    background: "bg.docks",
    text: "{tramontana} says the bridge is [[more expensive to maintain|expensive to keep up]], and the toll doubles [[next month|on {day}|after Easter]]. Paying [[costs money and face|costs cash and face|costs money and pride]]. Stopping risks a truck in the river.",
    left: {
      label: "Stop paying.",
      meters: { heat: "+m", respect: "+s" },
      stop: ["bridge_toll"],
      result: "You send no envelope. A truck of yours goes into the river that week, empty. Your trucks take the turnpike now, and people respect it."
    },
    right: {
      label: "Pay the new rate.",
      meters: { cash: "-m", respect: "-s" },
      result: "You pay double. {tramontana} sends a fruit basket. Everybody on Ferry Street hears about the fruit basket."
    }
  },

  // ---- The talk ----
  {
    id: "ong_the_talk",
    title: "Talk at the Club",
    tags: ["disputes", "rivals"],
    slots: { talker: { person: "wiseguy" } },
    weight: 10, cooldown: 200,
    speaker: "narrator",
    background: "bg.bar",
    text: "{talker} has been telling the club a story about you, a funny one, mostly untrue. People laugh. If you answer it, the story becomes true. If you don't, it becomes a habit.",
    left: {
      label: "Let him talk.",
      meters: { heat: "-s", loyalty: "+s" },
      ongoing: { id: "the_talk", label: "the talk at the club", per: { respect: -1 }, seasons: 8 },
      result: "You let him talk. He tells it every Friday, a little better each time. People start telling it without him."
    },
    right: {
      label: "Confront him in the hallway.",
      meters: { heat: "+m", respect: "+m" },
      result: "You answer it, once, in the club's back hallway. He stops telling stories about anyone. The club gets quieter on Fridays."
    }
  },
  {
    id: "ong_stop_talk",
    title: "Still Talking",
    tags: ["disputes", "rivals"],
    when: { running: ["the_talk"] },
    weight: 30, cooldown: 8,
    speaker: "renzo",
    slots: { day: { pool: "day" } },
    background: "bg.bar",
    text: "{renzo} says the story about you has a new ending [[now|this week|since {day}]], [[worse|meaner|uglier]], from a guy who heard it from a guy. Telling it yourself [[costs face|costs you face|costs some face]]. Confronting the man [[draws heat|brings heat|draws the heat]].",
    left: {
      label: "Tell the story yourself.",
      meters: { respect: "-m", loyalty: "+s" },
      stop: ["the_talk"],
      result: "You tell the story yourself, at the bar, louder and funnier. It stops being his. It's still about you, but now you own it."
    },
    right: {
      label: "Confront the man telling it.",
      meters: { heat: "+s", respect: "+s" },
      stop: ["the_talk"],
      result: "You find the man who started it and buy him a drink, then explain things. The story has a different ending now. It's about him."
    }
  },

  // ---- Collecting for Carafa ----
  {
    id: "ong_the_vig_route",
    title: "The Vig Route",
    tags: ["collections", "money"],
    when: { rank: { min: "soldier", max: "capo" } },
    weight: 10, cooldown: 200,
    speaker: "narrator",
    slots: { day: { pool: "day" } },
    background: "bg.street",
    text: "Benny Carafa's collector broke his [[hip|leg|wrist]] on the ice, and Carafa needs someone to walk [[twenty|thirty]] doors every {day}. The route pays every month and [[draws heat|brings heat|draws attention]]. Turning it down [[costs the money|costs the cash|loses the money]].",
    left: {
      label: "Take the route.",
      meters: { heat: "+s", loyalty: "-s" },
      ongoing: { id: "vig_route", label: "Carafa's route", per: { cash: 1, respect: 1 }, seasons: 10 },
      result: "Every Monday, the same doors. Most open before you knock. You learn which ones have dogs and which ones have brothers."
    },
    right: {
      label: "Not my kind of work.",
      meters: { cash: "-m", loyalty: "+s" },
      result: "Carafa finds a younger man for the route. The younger man isn't as patient. You hear about the doors he knocks on."
    }
  },
  {
    id: "ong_stop_vig",
    title: "A Customer Dies Owing",
    tags: ["collections", "home"],
    when: { running: ["vig_route"] },
    weight: 30, cooldown: 8,
    speaker: "narrator",
    slots: { sum: { pool: "sum", tags: ["small"] } },
    background: "bg.street",
    text: "Door [[fourteen|nine|twenty]] on the route is a widow's now. Her husband owed Carafa {sum}, and Carafa says a debt doesn't [[die|die with the man]]. Collecting costs you with the block. Giving up the route [[costs the income|costs the money|loses the income]].",
    left: {
      label: "Collect from the widow.",
      meters: { cash: "+m", loyalty: "-m" },
      result: "You take the envelope from the widow and leave her the rest. The block hears about it by dinner. Doors open faster now, and colder."
    },
    right: {
      label: "Give up the route.",
      meters: { loyalty: "+s", cash: "-s" },
      stop: ["vig_route"],
      result: "You tell Carafa to find someone else for Mondays. You pay that door's debt yourself, and you don't tell her."
    }
  },

  // ---- Lindqvist on retainer ----
  {
    id: "ong_the_retainer",
    title: "On Retainer",
    tags: ["law", "money"],
    when: { rank: { min: "capo" }, cast: { lindqvist: { status: "active" } } },
    weight: 12, cooldown: 200,
    speaker: "lindqvist",
    slots: { day: { pool: "day" } },
    background: "bg.office",
    text: "{lindqvist} [[suggests|proposes|recommends]] a retainer, a check every month, so when you need him he's already [[awake|dressed|at the station]]. It [[costs money|costs cash|costs you money]] every month and keeps heat down. Paying by the hour leaves you [[exposed|unprotected|on your own]].",
    left: {
      label: "Put him on retainer.",
      meters: { cash: "-s", heat: "-s" },
      ongoing: { id: "retainer", label: "Lindqvist's retainer", per: { cash: -1, heat: -1 }, seasons: 8 },
      result: "A check goes to {lindqvist} on the first of the month. Detectives who stop by now find a lawyer already sitting in your kitchen."
    },
    right: {
      label: "Pay by the hour.",
      meters: { heat: "+m", cash: "+s" },
      result: "{lindqvist} says the hour will be available when you need it, at the rate of the day. He doesn't say what day."
    }
  },
  {
    id: "ong_stop_retainer",
    title: "A New Rate",
    tags: ["law", "money"],
    when: { running: ["retainer"] },
    weight: 30, cooldown: 8,
    speaker: "lindqvist",
    slots: { day: { pool: "day" } },
    background: "bg.office",
    text: "{lindqvist} writes on [[heavy|cream|engraved]] paper: his retainer rises [[in the new year|in January]], for the complexity of your affairs. Paying the new rate [[costs money|costs cash|costs you money]]. Dropping him leaves you exposed.",
    left: {
      label: "Pay the new rate.",
      meters: { cash: "-m", heat: "-m" },
      result: "The check gets larger. {lindqvist} sends a bottle of wine at Christmas, which you suspect you paid for."
    },
    right: {
      label: "Drop the retainer.",
      meters: { heat: "+s", cash: "+s" },
      stop: ["retainer"],
      result: "You write back on cheaper paper. {lindqvist} replies that he remains available by the hour, and encloses a final bill."
    }
  },

  // ---- The hospital bill ----
  {
    id: "ong_the_hospital_bill",
    title: "The Surgery",
    tags: ["home", "money"],
    weight: 10, cooldown: 200,
    speaker: "narrator",
    slots: { day: { pool: "day" } },
    background: "bg.home",
    text: "Your [[father's|uncle's|grandfather's]] heart surgery went well. The bill from Saint Agnes did not. The payment plan costs a little every month for years. Paying it all now [[costs a fortune|costs a small fortune|costs a great deal]].",
    left: {
      label: "Take the payment plan.",
      meters: { loyalty: "+s", cash: "+s" },
      ongoing: { id: "hospital_bill", label: "the hospital bill", per: { cash: -1 }, seasons: 10 },
      result: "A small check to Saint Agnes every month. Your father walks to the corner and back now, slowly, and tells everyone you paid for it."
    },
    right: {
      label: "Pay it all now.",
      meters: { cash: "-l", loyalty: "+m" },
      result: "You pay the whole bill in cash at the billing window. The clerk counts it three times. Nobody in the family asks where it came from."
    }
  },
  {
    id: "ong_stop_bill",
    title: "Paid in Full",
    tags: ["home", "money"],
    when: { running: ["hospital_bill"] },
    weight: 30, cooldown: 8,
    speaker: "narrator",
    slots: { day: { pool: "day" } },
    background: "bg.home",
    text: "A [[good|strong|lucky]] week, and the hospital bill is on the [[kitchen table|counter]], as it is every month. Paying off the rest [[tonight|on {day}|this week]] [[costs money|costs you money|costs cash]] now. Keeping the plan [[costs face|costs you face|costs some face]] every month the envelope comes.",
    left: {
      label: "Pay off the rest.",
      meters: { cash: "-s", loyalty: "+s" },
      stop: ["hospital_bill"],
      result: "You pay off the rest. Saint Agnes sends a letter that says PAID IN FULL in red. Your father frames it."
    },
    right: {
      label: "Keep the plan.",
      meters: { cash: "+m", respect: "-s" },
      result: "You keep the plan and keep the cash. The envelope comes every month. Your father pretends not to see it."
    }
  }
]);
