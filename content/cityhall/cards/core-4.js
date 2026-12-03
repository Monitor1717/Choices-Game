// More core cards (DESIGN.md 20 and 23), weighted toward the families the pack had
// fewest of: orders, home, favors, rivals, press. Many of them pay into the war
// chest on one side, since money is the meter careers here run out of most.
Game.pack("cityhall").cards([

  // ---- orders ----
  {
    id: "c4_the_snow_route",
    title: "The Snow Routes",
    tags: ["orders", "precinct"],
    when: { rank: { min: "captain", max: "alderman" } },
    speaker: "narrator",
    slots: { staffer: { person: "staffer" }, ward: { pool: "ward" } },
    background: "bg.office",
    text: "{staffer}, who dispatches the plows for {ward}, asks which streets go first this winter. The list has always gone by [[who votes|who gives|who calls]]. {staffer.he|cap} would like to try going by [[hills|schools|bus routes]].",
    left: {
      label: "Keep the old list.",
      meters: { party: "+m", approval: "-m" },
      result: "The old list holds. {staffer} plows the captains' streets first and writes down the streets that waited."
    },
    right: {
      label: "Try the new way.",
      meters: { approval: "+m", party: "-m" },
      result: "The buses run all winter. The precinct captains on the flat streets complain, every one of them, by name."
    }
  },
  {
    id: "c4_the_garbage_contract",
    title: "Garbage",
    tags: ["orders", "money"],
    when: { rank: { min: "alderman" } },
    speaker: "narrator",
    slots: { builder: { person: "builder" } },
    background: "bg.office",
    text: "The private hauling contract for your ward is up. {builder}'s company is [[cheapest|fastest|the Club's favorite]], and has been late [[nine|twelve|seven]] times this year. A smaller company is honest and costs more.",
    left: {
      label: "Hire the honest one.",
      meters: { approval: "+m", chest: "-s" },
      result: "The garbage comes on time. {builder} gives to your opponent. The smaller company sends a fruit basket, which is all it can afford."
    },
    right: {
      label: "Renew the old contract.",
      meters: { chest: "+m", approval: "-m" },
      result: "{builder} renews, and sends a generous check. The garbage comes on Thursdays, or Fridays, or when it comes."
    }
  },
  {
    id: "c4_the_crossing_guard",
    title: "The Crossing Guard",
    tags: ["orders", "home"],
    when: { rank: { max: "alderman" } },
    speaker: "narrator",
    slots: { voter: { person: "voter" }, street: { pool: "street" } },
    background: "bg.street",
    text: "The corner of {street} outside the [[grade school|day care|library]] has no crossing guard since the budget cut. {voter} has been doing it for free, in [[an orange vest|a raincoat|a hat with a flower on it]], for a year.",
    left: {
      label: "Thank {voter.him} publicly.",
      meters: { approval: "+m", chest: "-s" },
      result: "You give {voter} a plaque at the ward meeting. {voter.he|cap} keeps doing it for free, now with a plaque."
    },
    right: {
      label: "Find money for a real guard.",
      meters: { approval: "+s", party: "-m" },
      result: "You move money from a Club favorite's line. {voter} gets the job, with a salary. The Club favorite gets the message."
    }
  },
  {
    id: "c4_the_curfew",
    title: "The Curfew",
    tags: ["orders", "law"],
    when: { rank: { min: "council_president" } },
    speaker: "narrator",
    slots: { cop: { person: "cop" } },
    background: "bg.chamber",
    text: "After [[a fight at the park|a summer of break-ins|a shooting on the boardwalk]], {cop} wants a curfew for anyone under eighteen. The parents in the gallery are split down the middle, loudly.",
    left: {
      label: "Fund the rec centers instead.",
      meters: { approval: "+m", chest: "-s" },
      result: "The rec centers open until midnight. Fewer fights, more basketball. {cop} says you got lucky, in public."
    },
    right: {
      label: "Pass the curfew.",
      meters: { party: "+m", approval: "-m" },
      result: "The curfew passes. Squad cars bring teenagers home at eleven. Their parents remember who sent the squad cars."
    }
  },
  {
    id: "c4_the_signs",
    title: "Welcome to Port Calder",
    tags: ["orders", "rituals"],
    when: { rank: "mayor" },
    speaker: "narrator",
    background: "bg.street",
    text: "Every road into the city has a sign that says Welcome to Port Calder, with the Mayor's name underneath. Your predecessor's name is still on them. Changing them costs [[forty|sixty|ninety]] thousand dollars.",
    left: {
      label: "Leave his name up.",
      meters: { chest: "+m", approval: "-m" },
      result: "Visitors are welcomed by a man who is no longer Mayor. Some of them write to ask whether he is still alive."
    },
    right: {
      label: "Put your name up.",
      meters: { approval: "+m", chest: "-m" },
      result: "Your name greets everyone. {delia} prints the bill next to a photograph of a pothole on the same road."
    }
  },

  // ---- home ----
  {
    id: "c4_the_anniversary",
    title: "The Anniversary",
    tags: ["home", "rituals"],
    when: { cast: { june: { status: "active" } } },
    speaker: "june",
    slots: { street: { pool: "street" } },
    background: "bg.home",
    text: "It is your [[tenth|twentieth|thirtieth]] anniversary with {june}. She has made a reservation at [[the harbor restaurant|the place you had your first date|a diner two towns over]], where nobody knows you. The block club on {street} meets the same night.",
    left: {
      label: "Go to dinner.",
      meters: { approval: "-m", party: "-s" },
      cast: { june: { bond: 1 } },
      result: "Nobody at the diner knows you. You talk about everything except City Hall. It is the best night you have had in years."
    },
    right: {
      label: "Go to the meeting.",
      meters: { approval: "+m", chest: "-s" },
      cast: { june: { bond: -1 } },
      result: "You win the meeting. {june} eats dinner alone, and sends the bill to your office, which is fair."
    }
  },
  {
    id: "c4_the_phone",
    title: "The Phone at Home",
    tags: ["home", "precinct"],
    speaker: "narrator",
    slots: { voter: { person: "voter" } },
    background: "bg.home",
    text: "Your home number is in the phone book, as it always has been. {voter} calls at [[two in the morning|dinner time|six on Sunday]] about [[a raccoon|the neighbor's music|a light that will not stop blinking]]. Unlist it, and you sleep. Keep it, and the ward keeps calling, and voting.",
    left: {
      label: "Unlist the number.",
      meters: { approval: "-m", chest: "+s" },
      result: "The calls stop. The ward notices the calls stopped. Someone says you have forgotten where you live."
    },
    right: {
      label: "Keep answering it.",
      meters: { approval: "+m", party: "-s" },
      result: "You talk {voter} through the raccoon, or the music, or the light. You do not sleep. You win the precinct by more."
    }
  },
  {
    id: "c4_the_kid_trouble",
    title: "Trouble at Home",
    tags: ["home", "law"],
    speaker: "narrator",
    slots: { cop: { person: "cop" } },
    background: "bg.home",
    text: "{cop} calls at midnight: your [[nephew|godson|neighbor's boy, who you more or less raised]] was picked up [[drag racing|with a few friends and a lot of beer|in a car that was not his]]. Nothing is written down yet.",
    left: {
      label: "Let it be written down.",
      meters: { party: "-s", scandal: "-s" },
      result: "It is written down. He does community service, and hates you for a year, and then does not."
    },
    right: {
      label: "Ask that nothing be written.",
      meters: { scandal: "+m", party: "+s" },
      result: "Nothing is ever written down. {cop} mentions it, warmly, every time {cop.he} needs a favor, which is often."
    }
  },
  {
    id: "c4_the_vacation",
    title: "A Week at the Lake",
    tags: ["home", "favors"],
    speaker: "narrator",
    slots: { builder: { person: "builder" } },
    background: "bg.home",
    text: "{builder} has a cabin on [[the lake|the dunes|an island]] that nobody uses in August. You could have it for a week, he says, for nothing. You have not had a vacation in [[four|six|nine]] years.",
    left: {
      label: "Rent a motel instead.",
      meters: { chest: "-s", approval: "+s" },
      result: "The motel has a pool and a view of the parking lot. It is the best week of your year anyway."
    },
    right: {
      label: "Take the cabin.",
      meters: { chest: "+s", scandal: "+m" },
      result: "The cabin is lovely. {builder} has a permit hearing in September, and mentions the cabin twice."
    }
  },

  // ---- favors ----
  {
    id: "c4_the_judge",
    title: "A Judgeship",
    tags: ["favors", "club"],
    when: { rank: { min: "alderman" } },
    speaker: "narrator",
    slots: { pol: { person: "pol" } },
    background: "bg.court",
    text: "The Club is slating judges. {pol}, who has been a loyal precinct captain for [[twenty|thirty|fifteen]] years, wants to be one. {pol.he|cap} has never tried a case, but {pol.he} has never lost a precinct either.",
    left: {
      label: "Back the loyal captain.",
      meters: { party: "+m", scandal: "+s" },
      result: "{pol} becomes Judge {pol}. The robes fit well. The bar association rates {pol.him} not recommended, in bold type."
    },
    right: {
      label: "Back a real lawyer.",
      meters: { party: "-m", approval: "+s" },
      result: "The real lawyer wins. {pol} stays a captain. At the next election {pol.his} precinct comes in a little light."
    }
  },
  {
    id: "c4_the_scholarship",
    title: "The Scholarship",
    tags: ["favors", "money"],
    speaker: "narrator",
    slots: { voter: { person: "voter" }, sum: { pool: "sum", tags: ["small"] } },
    background: "bg.office",
    text: "Your campaign gives a small scholarship every spring. {voter}'s [[daughter|son|grandchild]] has the best grades in the ward. A donor's kid has the second best, and the donor would be very grateful.",
    left: {
      label: "Give it on grades.",
      meters: { approval: "+m", chest: "-s" },
      result: "{voter} cries at the ceremony. The donor does not renew. The scholarship winner sends you a postcard from college every year."
    },
    right: {
      label: "Give it to the donor's kid.",
      meters: { chest: "+m", approval: "-m" },
      result: "The donor sends {sum} the next day, for the campaign, with a note about how much it means to the family."
    }
  },
  {
    id: "c4_the_liquor_license",
    title: "The License Board",
    tags: ["favors", "law"],
    when: { rank: { min: "alderman" } },
    speaker: "narrator",
    slots: { voterman: { person: "voterman" } },
    background: "bg.office",
    text: "{voterman} wants a liquor license for a [[package store|corner bar|bowling alley]] three doors from a church. The pastor is against it. {voterman} has [[a lot of cousins|a lot of friends at the Club|a very good lawyer]].",
    left: {
      label: "Side with the pastor.",
      meters: { approval: "+s", chest: "-s" },
      result: "No license. The pastor thanks you from the pulpit. {voterman}'s cousins vote elsewhere."
    },
    right: {
      label: "Side with {voterman}.",
      meters: { chest: "+m", approval: "-s" },
      result: "The license comes through. {voterman} holds the grand opening on a Sunday, which is a choice."
    }
  },
  {
    id: "c4_the_reference",
    title: "A Letter for Someone",
    tags: ["favors", "law"],
    speaker: "narrator",
    slots: { voterman: { person: "voterman" } },
    background: "bg.office",
    text: "{voterman}'s son is being sentenced for [[burglary|a bar fight|selling stolen tires]]. The family wants a letter from you to the judge, on your letterhead, saying he is a good boy. You have met him [[twice|once|at a funeral]].",
    left: {
      label: "Write the letter.",
      meters: { approval: "+m", scandal: "+m" },
      result: "The judge reads your letter aloud. The son gets probation. {delia} gets a copy of the letter."
    },
    right: {
      label: "Decline, kindly.",
      meters: { approval: "-m", scandal: "-m" },
      result: "You call the family yourself to say no. They understand, a little. The son gets two years."
    }
  },

  // ---- rivals ----
  {
    id: "c4_the_mailer",
    title: "The Mailer",
    tags: ["rivals", "money"],
    speaker: "narrator",
    slots: { pol: { person: "pol" } },
    background: "bg.office",
    text: "{pol}'s campaign has sent every house in the ward a mailer with an unflattering photo of you [[eating a sandwich|mid-sneeze|asleep at a hearing]]. Your printer can have an answer out by Friday.",
    left: {
      label: "Let it go.",
      meters: { approval: "-m", chest: "+s" },
      result: "The photo becomes a joke on the block. Then it becomes the way people describe you. You let it go, eventually."
    },
    right: {
      label: "Answer with a better photo.",
      meters: { approval: "+m", chest: "-s" },
      result: "Your mailer shows you holding a baby and a shovel. Voters like it. The printer likes it more."
    }
  },
  {
    id: "c4_the_spy",
    title: "A Volunteer with Two Jobs",
    tags: ["rivals", "precinct"],
    speaker: "narrator",
    slots: { voter: { person: "voter" } },
    background: "bg.precinct",
    text: "Your best volunteer, {voter}, has been seen [[going into|leaving|having coffee outside]] the other campaign's office. Twice. {voter.he|cap} has also been your best volunteer for [[two|three|four]] years.",
    left: {
      label: "Ask {voter.him} about it.",
      meters: { approval: "+s", party: "-s" },
      result: "{voter} says {voter.he} was dropping off a casserole for a cousin. It might even be true. You never find out."
    },
    right: {
      label: "Feed {voter.him} a false plan.",
      meters: { party: "+m", approval: "-s" },
      result: "The other campaign knocks on every door on the wrong street on Saturday. {voter} stops volunteering for anyone."
    }
  },
  {
    id: "c4_the_debate_prep",
    title: "Debate Prep",
    tags: ["rivals", "press"],
    when: { rank: { min: "alderman" } },
    speaker: "narrator",
    slots: { pol: { person: "pol" } },
    background: "bg.office",
    text: "You debate {pol} on [[Thursday|Sunday morning|the radio Friday]]. Your staff has found something about {pol.him}: [[an old arrest|an unpaid bill|a lawsuit]], small and real. They want you to bring it up.",
    left: {
      label: "Bring it up.",
      meters: { party: "+m", approval: "+m", scandal: "+m" },
      result: "{pol} goes pale and does not recover. You win. The story becomes about the tactic by Monday, which is fair."
    },
    right: {
      label: "Stick to the issues.",
      meters: { approval: "+m", party: "-m" },
      result: "You talk about sewers for an hour. You win on sewers. Nobody remembers the debate a week later."
    }
  },
  {
    id: "c4_the_poll",
    title: "The Poll",
    tags: ["rivals", "money"],
    when: { rank: { min: "alderman" } },
    speaker: "narrator",
    background: "bg.office",
    text: "A pollster offers to survey the [[ward|council districts|whole city]] for you: what voters think, about everything, including you. It costs [[eight|twelve|twenty]] thousand dollars, and the results cannot be unread.",
    left: {
      label: "Buy the poll.",
      meters: { chest: "-s", approval: "+m" },
      result: "The poll says they like you, and hate your haircut. You change the haircut. Your numbers go up three points."
    },
    right: {
      label: "Skip it.",
      meters: { chest: "+s", approval: "-s" },
      result: "You run on instinct. Your instincts are good, mostly. You never find out about the things they missed."
    }
  },

  // ---- press ----
  {
    id: "c4_the_weekly",
    title: "The Neighborhood Weekly",
    tags: ["press", "precinct"],
    speaker: "narrator",
    slots: { press: { person: "press" } },
    background: "bg.newsroom",
    text: "{press} runs the ward's little weekly paper out of [[a basement|a laundromat|the back of a pharmacy]]. It is going under. An ad from you every week would keep it alive, and keep it friendly.",
    left: {
      label: "Buy the ads.",
      meters: { chest: "-s", approval: "+m" },
      result: "The paper survives. Every week your face is on page two. Every week there is a nice story about you on page three."
    },
    right: {
      label: "Let it go under.",
      meters: { chest: "+s", approval: "-m" },
      result: "The last issue has a front-page editorial about you. It is very fair, which in a last issue is very rare."
    }
  },
  {
    id: "c4_the_leak",
    title: "The Leak",
    tags: ["press", "club"],
    when: { rank: { min: "alderman" } },
    speaker: "delia",
    background: "bg.newsroom",
    text: "{delia} has a copy of the Club's [[slate|budget|contract list]] before it is public, and wants you to confirm it. Only five people had it. You are one of them, and you did not leak it.",
    left: {
      label: "Confirm it.",
      meters: { approval: "+s", party: "-m" },
      cast: { delia: { bond: 1 } },
      result: "It runs with your confirmation. The Club decides you were the leak all along, which is easier than looking further."
    },
    right: {
      label: "Say nothing.",
      meters: { party: "+s", approval: "-s" },
      result: "{delia} runs it anyway, sourced elsewhere. Upstairs above the bakery, they narrow the five down to four."
    }
  },
  {
    id: "c4_the_tv_debate",
    title: "Channel Six",
    tags: ["press", "rivals"],
    when: { rank: { min: "council_president" } },
    speaker: "narrator",
    slots: { press: { person: "press" } },
    background: "bg.newsroom",
    text: "{press} of Channel Six wants you for a [[half hour|Sunday special|live interview]] about the city's [[finances|schools|future]]. Live television is the only place your staff cannot help you.",
    left: {
      label: "Send a deputy.",
      meters: { approval: "-m", scandal: "-s" },
      result: "Your deputy is very good and very boring. Nobody remembers it, which is the point of sending a deputy."
    },
    right: {
      label: "Do it yourself.",
      meters: { approval: "+m", scandal: "+s" },
      result: "You are wonderful for twenty-eight minutes. The two minutes in the middle are replayed for a week."
    }
  },
  {
    id: "c4_the_photo_archive",
    title: "An Old Photograph",
    tags: ["press", "home"],
    speaker: "narrator",
    slots: { street: { pool: "street" } },
    background: "bg.newsroom",
    text: "Someone has found a photograph of you, [[twenty|thirty|fifteen]] years younger, at a party on {street} with a man who later went to prison for [[fixing bids|running numbers|bribing a judge]]. You do not remember the party.",
    left: {
      label: "Make a joke about the shirt.",
      meters: { approval: "+m", party: "-m", chest: "+m" },
      result: "The shirt joke works. Somebody prints the shirt on a T-shirt and sells it at your fundraiser. It sells out."
    },
    right: {
      label: "Say you don't remember.",
      meters: { scandal: "+m", approval: "-m" },
      result: "Nobody believes you, though it is true. The photograph is very clear about the party, and the drink in your hand."
    }
  },

  // ---- club ----
  {
    id: "c4_the_dues",
    title: "Club Dues",
    tags: ["club", "money"],
    speaker: "narrator",
    slots: { sum: { pool: "sum", tags: ["small"] } },
    background: "bg.club",
    text: "The Club's dues are {sum} a year, and the treasurer would like them by [[Friday|the first|the spring dinner]]. Last year the dues paid for [[a new awning|the Christmas turkeys|the treasurer's car]]. Nobody [[asks which|asks|writes it down]].",
    left: {
      label: "Ask for a receipt.",
      meters: { party: "-m", chest: "+s" },
      result: "Nobody has ever asked for a receipt. The treasurer writes one on a napkin. It is passed around the Club for a week."
    },
    right: {
      label: "Pay the dues.",
      meters: { chest: "-s", party: "+s" },
      result: "You pay in cash at the bar. The treasurer writes your name in a book. It is a very old book, full of names."
    }
  },
  {
    id: "c4_the_card_game",
    title: "Thursday Cards",
    tags: ["club", "rituals"],
    speaker: "narrator",
    slots: { pol: { person: "pol" } },
    background: "bg.club",
    text: "The Thursday card game in the back room is where the Club's real decisions get made. {pol} has left the table, and you have been invited to take {pol.his} chair. The stakes are [[high|very high|not about money]].",
    left: {
      label: "Take the chair.",
      meters: { party: "+m", chest: "-m" },
      result: "You lose four hundred dollars and learn which alderman is retiring. It is the best four hundred dollars you ever lost."
    },
    right: {
      label: "Decline politely.",
      meters: { party: "-s", chest: "+s" },
      result: "You decline. The game goes on without you. The decisions go on without you too."
    }
  },
  {
    id: "c4_the_new_boss",
    title: "A New Ward Boss",
    tags: ["club", "rivals"],
    when: { rank: { min: "captain", max: "alderman" } },
    speaker: "narrator",
    slots: { pol: { person: "pol" }, ward: { pool: "ward" } },
    background: "bg.club",
    text: "{ward} has a new ward boss, {pol}, who is [[young|rich|loud]] and wants to make friends. {pol.he|cap} has invited you to a [[cookout|fish fry|ballgame]]. {teddy} has not been invited.",
    left: {
      label: "Stay loyal to {teddy}.",
      meters: { party: "+s", chest: "-s" },
      result: "You stay home. {teddy} hears that you stayed home, and buys you a drink that he does not explain."
    },
    right: {
      label: "Go to {pol.his} party.",
      meters: { chest: "+m", party: "-s" },
      result: "{pol} has excellent sausages and better donors. You come home with three checks and a slightly worse feeling."
    }
  },
  {
    id: "c4_the_raffle_rigged",
    title: "The Door Prize",
    tags: ["club", "money"],
    speaker: "narrator",
    background: "bg.club",
    text: "At the Club's [[spring|fall|holiday]] dinner, you win the door prize: a [[television|trip to the casino|gift certificate to the steak house]]. You did not buy a ticket.",
    left: {
      label: "Keep it.",
      meters: { party: "+m", chest: "+m", scandal: "+m" },
      result: "It is a nice prize. Everyone at the table knows why you won it. Now you know they know."
    },
    right: {
      label: "Give it back.",
      meters: { party: "-m", approval: "+s" },
      result: "You give it to the waitress. The room claps. The man who rigged the drawing does not."
    }
  },

  // ---- money ----
  {
    id: "c4_the_bank_board",
    title: "A Seat on the Board",
    tags: ["money", "favors"],
    when: { rank: { min: "alderman" } },
    speaker: "narrator",
    slots: { street: { pool: "street" } },
    background: "bg.office",
    text: "The [[savings and loan|community bank|credit union]] on {street} wants you on its board. It pays [[twelve|eighteen|twenty-five]] thousand a year for four meetings, and the city keeps its accounts there.",
    left: {
      label: "Join the board.",
      meters: { chest: "+m", scandal: "+s" },
      result: "Four meetings a year, all lunches. At the second one they ask about moving the city's payroll account. You say you'll look into it."
    },
    right: {
      label: "Decline the board.",
      meters: { chest: "-s", scandal: "-s" },
      result: "You decline. They ask another alderman, who accepts before they finish asking."
    }
  },
  {
    id: "c4_the_old_donor",
    title: "An Old Donor",
    tags: ["money", "home"],
    speaker: "narrator",
    slots: { voterman: { person: "voterman" } },
    background: "bg.home",
    text: "{voterman}, who has given to every campaign you ever ran, is in a nursing home now. His family wants to know if you'll visit. He still asks about you, they say, and about [[the Club|his parking space|the old days]].",
    left: {
      label: "Visit on Sunday.",
      meters: { approval: "+m", chest: "-m" },
      result: "You spend the afternoon. He tells you the same story four times. You laugh at it four times, and mean it twice."
    },
    right: {
      label: "Send flowers.",
      meters: { chest: "+m", approval: "-m" },
      result: "The flowers are very nice. His family mentions the flowers, every time anyone asks them about you."
    }
  },
  {
    id: "c4_the_tax_break",
    title: "A Tax Break",
    tags: ["money", "orders"],
    when: { rank: { min: "council_president" } },
    speaker: "narrator",
    slots: { builder: { person: "builder" } },
    background: "bg.chamber",
    text: "{builder} will build a [[factory|warehouse|headquarters]] in the city, with [[four hundred|nine hundred|two hundred]] jobs, if the council gives him twenty years without property taxes. The schools are funded by property taxes.",
    left: {
      label: "Give him twenty.",
      meters: { chest: "+m", approval: "-s", party: "+s" },
      result: "He takes twenty and builds it. Your campaign gets a check. The schools get a promise about the future."
    },
    right: {
      label: "Ten years, not twenty.",
      meters: { approval: "+s", chest: "-s" },
      result: "He takes ten. The building is smaller than promised, and so are the jobs. The schools get their money back sooner."
    }
  },
  {
    id: "c4_the_payday_loan",
    title: "Storefront Loans",
    tags: ["money", "precinct"],
    when: { rank: { min: "alderman" } },
    speaker: "narrator",
    slots: { street: { pool: "street" } },
    background: "bg.street",
    text: "[[Three|Four|Two]] storefront loan shops have opened on {street} in a year. They charge [[three hundred|four hundred|five hundred]] percent interest, legally. Their owners would like to buy a table at your fundraiser.",
    left: {
      label: "Sell them the table.",
      meters: { chest: "+m", approval: "-m" },
      result: "They buy two tables. They clap for every speech. Your ward's paychecks keep going to {street}, at the same rate."
    },
    right: {
      label: "Write a law against them.",
      meters: { approval: "+m", chest: "-s" },
      result: "The law caps their interest. They close, and open across the city line. Your fundraiser has an empty table."
    }
  },
  {
    id: "c4_the_estate_sale",
    title: "An Estate",
    tags: ["money", "home"],
    speaker: "narrator",
    slots: { voter: { person: "voter" } },
    background: "bg.home",
    text: "{voter}, who never missed an election, has died and left your campaign [[four thousand dollars|a car|a house full of furniture]] in the will. {voter.his|cap} grandson is contesting it, loudly, with a lawyer.",
    left: {
      label: "Give it to the grandson.",
      meters: { approval: "+s", chest: "-s" },
      result: "You sign it over. The grandson is surprised, and votes for you, and tells his friends you are not so bad."
    },
    right: {
      label: "Keep the bequest.",
      meters: { chest: "+m", approval: "-s" },
      result: "The will stands. The grandson tells everyone in the ward how you took his inheritance, which is not quite what happened."
    }
  },

  // ---- law ----
  {
    id: "c4_the_jury_duty",
    title: "Jury Duty",
    tags: ["law", "rituals"],
    speaker: "narrator",
    background: "bg.court",
    text: "You have been called for jury duty. Everyone in politics gets out of it; there is a form. This time, the trial is [[a Club precinct captain's|a contractor's|a cop's]], and it would be in all the papers.",
    left: {
      label: "Fill out the form.",
      meters: { party: "+s", approval: "-m" },
      result: "The form works, as it always has. The trial goes on without you. Nobody notices, except one reporter."
    },
    right: {
      label: "Serve.",
      meters: { approval: "+m", party: "-m" },
      result: "You are dismissed during selection, because of who you are. The papers report that you tried. It counts."
    }
  },
  {
    id: "c4_the_ethics_class",
    title: "Ethics Training",
    tags: ["law", "orders"],
    when: { rank: { min: "alderman" } },
    speaker: "narrator",
    slots: { street: { pool: "street" } },
    background: "bg.chamber",
    text: "The new ethics law requires every alderman to take a [[four|six|two]]-hour ethics class, in a school on {street}. The instructor is [[a law professor|a retired judge|a very earnest young woman]]. The Club is taking it as a joke.",
    left: {
      label: "Sit in the back with the Club.",
      meters: { party: "+m", scandal: "+s" },
      result: "You pass the test, which is open-book and impossible to fail. A photograph of the back row runs on Sunday."
    },
    right: {
      label: "Take it seriously.",
      meters: { scandal: "-m", party: "-s" },
      result: "You take notes. You learn three things you were doing wrong. You stop doing two of them."
    }
  },
  {
    id: "c4_the_wiretap_rumor",
    title: "The Phones",
    tags: ["law", "club"],
    when: { rank: { min: "captain" } },
    speaker: "narrator",
    background: "bg.club",
    text: "Everyone at the Club is saying the phones are tapped. Ward bosses have started talking in [[code|the parking lot|a language that sounds like baseball]]. {teddy} has bought a radio to play during conversations.",
    left: {
      label: "Say nothing on the phone.",
      meters: { scandal: "-m", party: "-s" },
      result: "You stop using the phone for anything that matters. It takes three times as long to do anything. Nothing ends up on tape."
    },
    right: {
      label: "Laugh it off.",
      meters: { party: "+s", scandal: "+s" },
      result: "You keep calling people about everything. Somewhere, a tape recorder clicks on and off, all spring."
    }
  },
  {
    id: "c4_the_inspector_general",
    title: "The Inspector General",
    tags: ["law", "orders"],
    when: { rank: { min: "council_president" } },
    speaker: "narrator",
    background: "bg.chamber",
    text: "The council can create an inspector general, with subpoena power, to investigate city departments. The reformers want it. The Club wants it to exist on paper only, with [[no budget|no staff|an office in the basement]].",
    left: {
      label: "Give it real teeth.",
      meters: { approval: "+m", party: "-l", scandal: "-s" },
      result: "The inspector general opens forty investigations in the first year. Two of them are about your friends."
    },
    right: {
      label: "Give it a basement.",
      meters: { party: "+m", approval: "-m" },
      result: "The inspector general has a desk, a phone, and no subpoenas. The reformers hold a funeral for the office on the steps."
    }
  },

  // ---- rituals ----
  {
    id: "c4_the_bowling_league",
    title: "The League",
    tags: ["rituals", "precinct"],
    speaker: "narrator",
    slots: { street: { pool: "street" } },
    background: "bg.club",
    text: "The bowling league on {street} needs a sponsor for its [[jerseys|trophies|banquet]]. Your name would be on [[every shirt|the big trophy|the banner over the bar]] for a year. So would your opponent's, if you say no.",
    left: {
      label: "Sponsor it.",
      meters: { chest: "-s", approval: "+m" },
      result: "Forty bowlers wear your name every Tuesday. They are terrible bowlers and excellent voters."
    },
    right: {
      label: "Let your opponent have it.",
      meters: { chest: "+s", approval: "-m" },
      result: "Your opponent's name goes on the shirts. The team loses every match that season, which feels like justice."
    }
  },
  {
    id: "c4_the_first_communion",
    title: "Godparent",
    tags: ["rituals", "favors"],
    speaker: "narrator",
    slots: { voter: { person: "voter" } },
    background: "bg.church",
    text: "{voter} wants you to be godparent to {voter.his} [[new baby|grandson|twins]]. You have met {voter} [[twice|at a wake|in a voting line]]. It is a great honor. It is also forever.",
    left: {
      label: "Say yes.",
      meters: { approval: "+m", chest: "-s" },
      result: "You hold the baby at the font. The baby cries. The whole precinct comes, and every one of them votes for you."
    },
    right: {
      label: "Send a gift instead.",
      meters: { approval: "-m", chest: "+s" },
      result: "The gift is a savings bond. {voter} says thank you, and asks someone else, who will now be your opponent's godparent."
    }
  }
]);
