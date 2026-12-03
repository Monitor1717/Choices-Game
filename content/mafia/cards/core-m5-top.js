// Milestone 5 shared core cards for Capo, Underboss, and Boss: running people,
// money that has to look clean, rivals with patience, and the life around it.
// Restraint on the left, force on the right, as in core-street.js.
Game.pack("mafia").cards([

  // ---- Capo and Underboss ----
  {
    id: "top_the_promotion_list",
    title: "Who Gets Made",
    tags: ["crew", "rituals"],
    when: { rank: { min: "capo", max: "underboss" } },
    speaker: "narrator",
    slots: { a: { person: "wiseguy" }, b: { person: "wiseguy" } },
    background: "bg.linen",
    text: "One name can go up. {a} earns the most. {b} has been with you longest, and did a year inside for you. Picking {a.first} costs {b.first}. Picking {b.first} costs earnings.",
    left: {
      label: "Put up {a.first}.",
      meters: { cash: "+m", loyalty: "-m" },
      result: "You put up {a.first}. The crew's money goes up. {b.first} comes to the ceremony and drinks alone, and goes home early."
    },
    right: {
      label: "Put up {b.first}.",
      meters: { loyalty: "+m", cash: "-m" },
      result: "You put up {b.first}. He cries at the ceremony. {a.first} shakes his hand and starts earning a little less, every week, on purpose."
    }
  },
  {
    id: "top_the_soldiers_wife",
    title: "His Wife Calls",
    tags: ["crew", "home"],
    when: { rank: { min: "capo", max: "underboss" } },
    speaker: "wife",
    slots: { soldier: { person: "wiseguy" }, wife: { pool: "name.first.f" } },
    background: "bg.home",
    text: "{wife}, {soldier}'s wife, calls you at home: four nights gone, and a matchbook from a motel on Quarry Road. She means as his captain. Sending him home costs his loyalty. Staying out [[costs face|costs you face|costs some face]].",
    left: {
      label: "Send him home.",
      meters: { loyalty: "-s", respect: "+s" },
      result: "You find him at the motel and send him home. He's furious with you for a month. His wife sends you a ham at Easter."
    },
    right: {
      label: "Stay out of it.",
      meters: { respect: "-s", loyalty: "+s" },
      result: "You tell her it isn't your business. He comes home on the fifth night. She knows you knew, and tells the other wives."
    }
  },
  {
    id: "top_the_laundry",
    title: "Clean Money",
    tags: ["money", "law"],
    when: { rank: { min: "capo", max: "underboss" } },
    speaker: "narrator",
    slots: { business: { pool: "business" } },
    background: "bg.office",
    text: "Your crew has more cash than it can spend quietly, and {business} runs it through the register. Now the owner's accountant asks why the till is so lucky. Buying him [[draws heat|brings heat|draws the heat]]. Slowing down [[costs money|costs you money|costs cash]].",
    left: {
      label: "Slow down.",
      meters: { cash: "-m", heat: "-m" },
      result: "You slow the money to a trickle and bury the rest in coffee cans. The accountant stops asking. The cans start to add up."
    },
    right: {
      label: "Buy the accountant.",
      meters: { cash: "-s", heat: "+s" },
      result: "You put the accountant on the payroll. The till stays lucky. Now there are two people who know exactly how lucky."
    }
  },
  {
    id: "top_the_rival_capo_lunch",
    title: "Lunch Across the Bridge",
    tags: ["rivals", "favors"],
    when: { rank: { min: "capo", max: "underboss" } },
    speaker: "rival",
    slots: { rival: { person: "wiseguy" } },
    background: "bg.booth",
    text: "{rival}, a captain from another family, buys you lunch and asks nothing at all. Reporting it upstairs looks nervous. Keeping quiet and eating again looks like something else.",
    left: {
      label: "Report it upstairs.",
      meters: { loyalty: "+s", respect: "-s" },
      result: "You report the lunch upstairs, every word. Upstairs is pleased you told them. {rival.first} learns you told them, and stops buying lunch."
    },
    right: {
      label: "Keep having lunch with him.",
      meters: { respect: "+s", loyalty: "-s" },
      result: "You buy the next lunch. You become friends, carefully. It's useful, until upstairs sees a photograph of the two of you."
    }
  },
  {
    id: "top_the_construction",
    title: "The Concrete",
    tags: ["money", "rivals"],
    when: { rank: { min: "capo", max: "underboss" } },
    speaker: "narrator",
    background: "bg.yard",
    text: "A new [[office tower|hospital wing|courthouse annex]] downtown needs concrete, and every concrete company in Port Calder pays a family. Yours bid [[high|high|very high]], as agreed. Another family just bid under you. The Table is slow. Delaying their trucks is quick, and loud.",
    left: {
      label: "Take it to the Table.",
      meters: { cash: "-s", respect: "-s" },
      result: "You take it to the Table, who rules the bid stands but the other family owes you the next one. The next one is a parking garage."
    },
    right: {
      label: "Delay their trucks.",
      meters: { cash: "+m", heat: "+s" },
      result: "Their trucks are delayed for a week by flat tires and a strike. The developer gives up and hires your company, at the high bid."
    }
  },
  {
    id: "top_the_crews_kid",
    title: "The Bright One",
    tags: ["crew", "orders"],
    when: { rank: { min: "capo", max: "underboss" } },
    speaker: "kid",
    slots: { kid: { person: "wiseguy" } },
    background: "bg.bar",
    text: "{kid}, twenty-two, wants to run a car service that carries certain packages. It's a good idea. Letting him run it risks a kid's mistakes. Taking the idea [[costs his loyalty|loses his loyalty|costs you his loyalty]].",
    left: {
      label: "Let him run it small.",
      meters: { cash: "+s", respect: "-s" },
      result: "You give him two cars and a phone. He makes money from the first week. Older soldiers are annoyed that nobody gave them two cars."
    },
    right: {
      label: "Take the idea.",
      meters: { cash: "+m", loyalty: "-m" },
      result: "You take the idea and give it to a soldier with experience. It makes money. {kid.first} never brings you an idea again."
    }
  },
  {
    id: "top_the_newspaper",
    title: "Your Picture",
    tags: ["law", "home"],
    when: { rank: { min: "capo", max: "underboss" } },
    speaker: "narrator",
    background: "bg.street",
    slots: { grocer: { person: "townsman" } },
    text: "The [[Sunday Ledger|Evening Call|morning paper]] has run your photograph with a story about organized crime in Port Calder. It's [[a bad photograph|an old photograph|a photograph from a wedding]]. Your neighbors have seen it. Hiding [[costs face|costs you face|costs some face]]. Leaning on the editor makes a second story.",
    left: {
      label: "Keep your head down.",
      meters: { respect: "-s", heat: "-s" },
      result: "You stay home for a week and let it pass. It passes. The grocer still gives you extra, and you start feeling bad about it."
    },
    right: {
      label: "Lean on the editor.",
      meters: { respect: "+s", heat: "+m" },
      result: "You call the editor to complain about the photograph. He prints that you called. With a better photograph."
    }
  },
  {
    id: "top_the_feast_money",
    title: "The Feast",
    tags: ["rituals", "money"],
    when: { rank: { min: "capo", max: "underboss" }, season: "summer" },
    speaker: "narrator",
    background: "bg.church",
    text: "The [[summer feast|feast of Saint Rocco|August feast]] is yours to run this year: [[the stands, the rides, the parade, the saint|the stands, the rides, the saint|the zeppole, the rides, the saint]]. Every stand owner pays your crew for the spot. Higher fees cost goodwill. More for the church [[costs money|costs cash|costs you money]].",
    left: {
      label: "Raise the stand fees.",
      meters: { cash: "+m", respect: "-s" },
      add: { style_greedy: 1 },
      result: "You raise the fees. The zeppole cost a dollar more. Everyone knows why. The saint gets the usual."
    },
    right: {
      label: "Give the church more.",
      meters: { cash: "-m", respect: "+m" },
      add: { style_generous: 1 },
      result: "You pin a thick envelope on the saint yourself, in the parade, in front of everyone. The priest blesses your crew by name."
    }
  },
  {
    id: "top_the_retiring_soldier",
    title: "Thirty Years",
    tags: ["crew", "money"],
    when: { rank: { min: "capo", max: "underboss" } },
    speaker: "old",
    slots: { old: { person: "wiseguy" } },
    background: "bg.booth",
    text: "{old} is sixty-[[one|three|four]], with a bad [[hip|knee|back]], and wants to go live at his sister's in Florida. There's no pension in this life. An envelope [[costs money|costs cash|costs you money]]. Taking his route without one costs [[the crew's|your crew's|the men's]] faith.",
    left: {
      label: "Send him off with an envelope.",
      meters: { cash: "-m", loyalty: "+m" },
      result: "You send him off with a fat envelope and a party. Every soldier in your crew notices what thirty years is worth to you."
    },
    right: {
      label: "Keep his route.",
      meters: { cash: "+s", loyalty: "-m" },
      result: "You thank him and give his route to a younger man. He goes to Florida with a handshake. The crew notices that too."
    }
  },
  {
    id: "top_the_informant_rumor",
    title: "A Rumor",
    tags: ["law", "crew"],
    when: { rank: { min: "capo", max: "underboss" } },
    speaker: "narrator",
    slots: { soldier: { person: "wiseguy" } },
    background: "bg.booth",
    text: "The government seems to know about your crew's Tuesday meetings. Four men go. {soldier} is one, and he has a new car. Asking accuses a friend. Cancelling the meetings costs business.",
    left: {
      label: "Ask about the car.",
      meters: { respect: "+s", loyalty: "-m" },
      result: "You ask {soldier.first} about the car, in front of the others. He has a receipt, from his brother-in-law. Nobody quite believes it."
    },
    right: {
      label: "Cancel the Tuesday meetings.",
      meters: { respect: "-s", heat: "-m" },
      result: "You cancel them, and meet on different days in different places. Whoever it was has less to say. You never find out who."
    }
  },
  {
    id: "top_the_vacation",
    title: "Two Weeks",
    tags: ["home", "crew"],
    when: { rank: { min: "capo", max: "underboss" } },
    speaker: "narrator",
    background: "bg.home",
    text: "You haven't taken a day off in [[five|six|seven]] years. Your family wants two weeks at [[the shore|the lake|a cottage on the shore]]. Your crew will run itself, everyone says. Two weeks away loosens your grip. A weekend costs your family.",
    left: {
      label: "Take the two weeks.",
      meters: { loyalty: "-m", heat: "-s" },
      result: "You take the two weeks. You sleep. You come back to find your crew fine, and a little too comfortable without you."
    },
    right: {
      label: "Take a long weekend only.",
      meters: { loyalty: "+s", respect: "-s" },
      result: "You take a long weekend and call the club four times a day. Your family notices. So does the club."
    }
  },

  // ---- Boss ----
  {
    id: "boss_the_portrait",
    title: "The Portrait",
    tags: ["rituals", "home"],
    when: { rank: "boss" },
    speaker: "narrator",
    background: "bg.office",
    text: "Your captains have commissioned an oil portrait of you for the social club. The painter wants six sittings, and the FBI would presumably like a copy. Sitting [[draws heat|brings heat|draws the heat]]. Declining [[costs face|costs you face|costs some face]].",
    left: {
      label: "Thank them, and decline.",
      meters: { respect: "-s", heat: "-s" },
      result: "You thank them and ask for a donation to the church instead. The captains are relieved and a little offended."
    },
    right: {
      label: "Sit for it.",
      meters: { respect: "+m", heat: "+s" },
      result: "You sit for it. It's very flattering. It hangs in the club for years, and in a courtroom, briefly, as an exhibit."
    }
  },
  {
    id: "boss_the_two_captains",
    title: "The Succession Question",
    tags: ["crew", "orders"],
    when: { rank: "boss" },
    speaker: "narrator",
    slots: { a: { person: "wiseguy" }, b: { person: "wiseguy" } },
    background: "bg.office",
    text: "The captains want to know who comes after you. {a} is ruthless and earns. {b} is careful and loved. Name neither, and they'll choose for you. That's how bosses end.",
    left: {
      label: "Name {b.first}.",
      meters: { loyalty: "+m", respect: "-s" },
      result: "You name {b.first}, privately. {a.first} hears within a week, and comes to dinner very often, smiling, very interested in your health."
    },
    right: {
      label: "Name nobody.",
      meters: { loyalty: "-m", respect: "+s" },
      result: "You name nobody. Both captains start building alliances, carefully, which keeps them busy and you in the chair."
    }
  },
  {
    id: "boss_the_union_pension",
    title: "The Pension Fund",
    tags: ["money", "law"],
    when: { rank: "boss" },
    speaker: "narrator",
    background: "bg.office",
    text: "A union pension fund lends to whoever your family recommends, and a casino out west would like a loan. The casino's thanks are a fortune, and draw heat. A hospital instead [[costs money|costs you money|costs cash]], the thanks you didn't take.",
    left: {
      label: "Recommend a hospital instead.",
      meters: { cash: "-m", respect: "+s" },
      result: "You recommend a hospital, which repays on time. The trustees are bored. The casino finds another family, and another fund."
    },
    right: {
      label: "Recommend the casino.",
      meters: { cash: "+l", heat: "+m" },
      result: "You recommend the casino. The loan goes through and the skim comes back every month in a suitcase. So do the auditors, eventually."
    }
  },
  {
    id: "boss_the_grandchild",
    title: "The Christening",
    tags: ["home", "rituals"],
    when: { rank: "boss" },
    speaker: "narrator",
    background: "bg.church",
    text: "Your grandniece is being christened, and three captains want to be her godfather. Choosing the strongest gives him a claim on your family, and the other two a grievance. A cousin instead insults all three equally.",
    left: {
      label: "Choose a cousin instead.",
      meters: { loyalty: "-s", respect: "+s" },
      result: "You choose a cousin who sells insurance. The captains are insulted, equally, which is the point. The baby screams through the whole thing."
    },
    right: {
      label: "Choose your strongest captain.",
      meters: { loyalty: "+m", respect: "-m" },
      result: "You choose the strongest. He's honored, and closer to you than ever. The other two captains start talking to each other."
    }
  },
  {
    id: "boss_the_reform_candidate",
    title: "The Reformer",
    tags: ["law", "rivals"],
    when: { rank: "boss" },
    speaker: "narrator",
    background: "bg.office",
    text: "A young district attorney is running for mayor on one promise: you. He says your name at every rally. He's ahead in the polls. His opponent wants your help. Helping means money and heat. Staying out may mean him in office.",
    left: {
      label: "Stay out of the election.",
      meters: { respect: "-s", heat: "-s" },
      result: "You stay out. He wins. He spends four years building a case, and you spend four years being very, very careful."
    },
    right: {
      label: "Help his opponent.",
      meters: { cash: "-m", heat: "+m" },
      result: "You help his opponent, heavily. The opponent wins by a nose. The reformer goes back to the DA's office, with a grudge and your file."
    }
  },
  {
    id: "boss_the_old_boss_widow",
    title: "The Old Boss's Widow",
    tags: ["home", "favors"],
    when: { rank: "boss" },
    speaker: "narrator",
    background: "bg.home",
    text: "An old boss's widow still lives in the big house on Halyard Street on a large family allowance, twenty years on. Cutting it shames his memory. Paying it [[costs money|costs cash|costs you money]] the captains notice.",
    left: {
      label: "Cut it in half.",
      meters: { cash: "+s", loyalty: "-m" },
      result: "You cut it in half. She sells the big house and moves to a smaller one. The old men in the family never forgive you for it."
    },
    right: {
      label: "Keep paying.",
      meters: { cash: "-m", respect: "+s" },
      result: "You keep paying, and visit her on her birthday with flowers. The captains grumble. The old men in the family approve, deeply."
    }
  },
  {
    id: "boss_the_movie",
    title: "The Movie",
    tags: ["money", "law"],
    when: { rank: "boss" },
    speaker: "narrator",
    background: "bg.office",
    text: "A studio wants to film a picture about families like yours on your streets. A producer offers a small role or a percentage. A role puts your face on screen. A percentage puts your name in their books.",
    left: {
      label: "Take the role.",
      meters: { respect: "-m", cash: "-s" },
      result: "You play a restaurant owner with one line. You're terrible. Your captains watch it seventeen times, laughing harder every time."
    },
    right: {
      label: "Take the percentage.",
      meters: { cash: "+m", heat: "+s" },
      result: "You take the percentage. The movie is a hit. Every tourist in the country comes to eat at your restaurants, looking for you."
    }
  },
  {
    id: "boss_the_bad_heart",
    title: "The Cardiologist",
    tags: ["home", "orders"],
    when: { rank: "boss", age: { min: 50 } },
    speaker: "narrator",
    background: "bg.office",
    text: "A cardiologist wants you in the hospital for a week of tests. Going lets every captain see you weak in a gown. Bringing the machines home costs a fortune, and the tests still say what they say.",
    left: {
      label: "Have the tests at home.",
      meters: { cash: "-m", respect: "+s" },
      result: "You pay the cardiologist to bring the machines to your house. Nobody sees you in a gown. Your heart, the machines say, is very tired."
    },
    right: {
      label: "Go to the hospital.",
      meters: { loyalty: "-m", heat: "-s" },
      result: "You go. The tests are bad, but fixable. Every captain visits with flowers and counts the tubes. You come out stronger, and know it."
    }
  }
]);
