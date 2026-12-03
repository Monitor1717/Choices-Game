// Milestone 5 shared core cards: scores. Hijackings, burglaries, anything with a
// truck. Restraint on the left, force on the right, as in core-street.js.
Game.pack("mafia").cards([

  // ---- Street ranks ----
  {
    id: "score_the_tip",
    title: "The Tip",
    tags: ["scores", "crew"],
    when: { rank: { max: "soldier" } },
    speaker: "tipster",
    slots: { tipster: { person: "townsman" }, swag: { pool: "swag" } },
    background: "bg.bar",
    text: "{tipster}, who works the airport loading dock, says {swag} goes out Thursday with one driver and no escort. He wants ten percent. He also owes money to people who aren't you.",
    left: {
      label: "Take the truck.",
      meters: { cash: "+m", heat: "+m" },
      result: "You take the truck. It's exactly what he said. {tipster.first} gets his ten percent and spends it on the people who aren't you."
    },
    right: {
      label: "Check him out first.",
      meters: { cash: "-s", loyalty: "-s" },
      result: "You check him out. He owes a crew across the river, who wanted you on that truck when the police were. You thank him, in your way."
    }
  },
  {
    id: "score_the_jewelry_store",
    title: "Saturday Night",
    tags: ["scores", "law"],
    when: { rank: { max: "soldier" } },
    speaker: "narrator",
    slots: { business: { pool: "business" } },
    background: "bg.street",
    text: "The crew wants to go through the wall of {business} into the jewelry store next door, Saturday night. You know the jewelry store pays the family. Nobody else on the crew seems to know that.",
    left: {
      label: "Call it off.",
      meters: { loyalty: "+s", cash: "-s" },
      result: "You tell them who the jeweler pays. The job is called off. The crew is disappointed, and then very grateful, and then disappointed again."
    },
    right: {
      label: "Go through the wall.",
      meters: { cash: "+m", loyalty: "-m" },
      result: "You go through the wall and clean out the cases. On Monday the jeweler calls the family. On Tuesday the family calls you."
    }
  },
  {
    id: "score_the_furs",
    title: "Cold Storage",
    tags: ["scores", "money"],
    when: { rank: { max: "soldier" }, season: "summer" },
    speaker: "narrator",
    background: "bg.yard",
    text: "In summer the rich ladies of Port Calder put their furs in cold storage at a warehouse on Quarry Road. The night watchman is [[seventy-one|seventy-three|sixty-nine]] and sleeps at [[midnight|eleven|half past twelve]]. Somebody has done the math for you.",
    left: {
      label: "Take a few.",
      meters: { cash: "+s", heat: "+s" },
      result: "You take six coats from the back of the vault, where nobody looks until November. In November, six ladies are very upset."
    },
    right: {
      label: "Take the vault.",
      meters: { cash: "+l", heat: "+l" },
      result: "You take everything. It's in the newspaper for a week. Every fence in the city knows whose furs they are, and wants a discount."
    }
  },
  {
    id: "score_the_wrong_truck",
    title: "Wrong Truck",
    tags: ["scores", "rivals"],
    when: { rank: { max: "soldier" } },
    speaker: "narrator",
    slots: { rival: { pool: "rival.crew" } },
    background: "bg.yard",
    text: "The truck you hijacked last night was supposed to be [[televisions|stereos|microwaves|VCRs]]. It's full of them, and also a man tied up in the back, who says he works for {rival} and would like to go home.",
    left: {
      label: "Keep him a while.",
      meters: { cash: "+m", heat: "+m" },
      result: "You keep him for three days and sell {rival} his location for more than the load was worth. Nobody likes that you did it."
    },
    right: {
      label: "Drive him home.",
      meters: { cash: "-s", respect: "-s" },
      result: "You untie him and drive him home and keep the load. He thanks you. {rival|cap} sends a bill for the load."
    }
  },
  {
    id: "score_the_church_raffle",
    title: "The Raffle Car",
    tags: ["scores", "rituals"],
    when: { rank: { max: "soldier" } },
    speaker: "narrator",
    background: "bg.church",
    text: "The parish is raffling a brand new [[Buick|Cadillac|convertible]] for the roof fund, parked [[on the church steps|by the church steps|in front of the church|on the church lawn]] under [[a banner|a big bow|a banner and balloons]]. [[A soldier on the crew|A kid on the crew|One of the crew]] has already found a buyer for it, and only needs a driver.",
    left: {
      label: "Buy a raffle ticket.",
      meters: { cash: "-s", loyalty: "-s" },
      result: "You buy twenty tickets and talk the soldier out of it. You don't win. The roof gets fixed. The soldier tells everyone you went soft."
    },
    right: {
      label: "Drive it away.",
      meters: { cash: "+m", respect: "-m" },
      result: "You drive it away at three in the morning. The priest reads about it from the pulpit. Every grandmother in the parish looks at your mother."
    }
  },
  {
    id: "score_the_safecracker",
    title: "The Safecracker",
    tags: ["scores", "crew"],
    when: { rank: { max: "soldier" } },
    speaker: "cracker",
    slots: { cracker: { person: "townsman" } },
    background: "bg.yard",
    text: "{cracker} is the best safecracker in the city, and he's sober for the first time in a year. He wants in on a job, any job. His hands are steady. His wife has asked you, personally, to say no.",
    left: {
      label: "Turn him down.",
      meters: { cash: "-s", respect: "-s" },
      result: "You say no. He goes home and stays sober for a while longer. His wife sends you a card at Christmas with no return address."
    },
    right: {
      label: "Bring him in.",
      meters: { cash: "+m", heat: "+s" },
      result: "You bring him in. He opens the safe in four minutes and buys the whole crew a round with his cut. He isn't sober again."
    }
  },
  {
    id: "score_the_airport_freight",
    title: "Terminal C",
    tags: ["scores", "money"],
    when: { rank: { max: "soldier" } },
    speaker: "narrator",
    slots: { swag: { pool: "swag" } },
    background: "bg.yard",
    text: "A friend in airport freight has left a door unlocked at Terminal C, and behind it is {swag}, waiting for a plane that won't miss them until Monday. The door will be locked again at five.",
    left: {
      label: "Take the plane's worth.",
      meters: { cash: "+l", heat: "+l" },
      result: "You bring three trucks and take everything. It's the biggest theft in the airport's history. Your friend in freight is fired, and talks."
    },
    right: {
      label: "Take one pallet.",
      meters: { cash: "+s", loyalty: "-s" },
      result: "You take one pallet and leave the rest. Nobody notices until Wednesday. Your friend in freight is disappointed in your ambition."
    }
  },

  // ---- Capo and Underboss ----
  {
    id: "score_the_armored_car",
    title: "The Armored Car",
    tags: ["scores", "orders"],
    when: { rank: { min: "capo", max: "underboss" } },
    speaker: "planner",
    slots: { planner: { person: "wiseguy" } },
    background: "bg.office",
    text: "{planner} has spent a year planning an armored car job: the route, the guards, the timing to the minute. He wants your blessing and your best men. He has never done anything this size before.",
    left: {
      label: "Give him the men.",
      meters: { cash: "+l", heat: "+m" },
      result: "You give him your best men. The job goes perfectly, except for one guard who gets a good look at the getaway car's plate."
    },
    right: {
      label: "Make it smaller.",
      meters: { cash: "+s", respect: "-s" },
      result: "You talk him down to a smaller job, a payroll truck. It goes smoothly. He's grateful and disappointed, in that order."
    }
  },
  {
    id: "score_the_tribute",
    title: "Upstairs' Share",
    tags: ["scores", "money"],
    when: { rank: { min: "capo", max: "underboss" } },
    speaker: "narrator",
    slots: { swag: { pool: "swag" } },
    background: "bg.office",
    text: "Your crew took {swag} last week. Upstairs expects its share, and upstairs has no idea how big the score was. Your soldiers know. They're watching what you send up.",
    left: {
      label: "Send a smaller number.",
      meters: { cash: "+m", loyalty: "-m" },
      add: { style_greedy: 1 },
      result: "You send a smaller number. Upstairs takes it. Your soldiers learn that the number can be smaller, and start sending you smaller numbers."
    },
    right: {
      label: "Send the full share.",
      meters: { cash: "-m", loyalty: "+m" },
      result: "You send the full share, honest to the dollar. Upstairs is impressed. Your soldiers think you're either a saint or an idiot."
    }
  },
  {
    id: "score_the_warehouse_fire",
    title: "Electrical",
    tags: ["scores", "favors"],
    when: { rank: { min: "capo", max: "underboss" } },
    speaker: "owner",
    slots: { owner: { person: "civilian" } },
    background: "bg.yard",
    text: "{owner}, who owns a failing warehouse on Quarry Road, would like it to burn down on a night when nobody is inside, for the insurance. {owner.he|cap} will split the check. {owner.he|cap} has already increased the policy.",
    left: {
      label: "Turn it down.",
      meters: { cash: "-s", respect: "-s" },
      result: "You turn it down. {owner.first} finds somebody else, who does a bad job. The insurance company refuses to pay, and asks who did it."
    },
    right: {
      label: "Strike the match.",
      meters: { cash: "+l", heat: "+s" },
      result: "It burns beautifully on a Tuesday. The insurance pays. The fire marshal writes “electrical” and buys a new boat."
    }
  },
  {
    id: "score_the_bonds",
    title: "Bearer Bonds",
    tags: ["scores", "money"],
    when: { rank: { min: "capo", max: "underboss" } },
    speaker: "narrator",
    slots: { sum: { pool: "sum", tags: ["big"] } },
    background: "bg.office",
    text: "A [[messenger|bank messenger|courier]] from a brokerage on [[Halyard Street|Mercer Street|Pell Street]] has been robbed of bearer bonds worth a fortune, by your crew, by accident. The bonds are worth {sum} to the right buyer and twenty years to the wrong one.",
    left: {
      label: "Burn them.",
      meters: { cash: "-s", heat: "-m" },
      result: "You burn them in a steel drum behind the linen plant. A fortune goes up the chimney. Nobody ever traces them to anyone."
    },
    right: {
      label: "Find a buyer.",
      meters: { cash: "+l", heat: "+m" },
      result: "You find a buyer in Zurich through a man in Montreal. The money arrives. So does a letter from the Securities and Exchange Commission."
    }
  },
  {
    id: "score_the_cigarettes",
    title: "The Tax Stamps",
    tags: ["scores", "money"],
    when: { rank: { min: "capo", max: "underboss" } },
    speaker: "narrator",
    background: "bg.yard",
    text: "Cigarettes are cheap [[down south|in Carolina|in Virginia]] and taxed hard up here. A [[tractor trailer|moving van|box truck]] full of them could make the run every week, and a man at the tax office will sell you the stamps. He wants a [[weekly salary|salary, weekly|weekly envelope]].",
    left: {
      label: "Run it every week.",
      meters: { cash: "+l", heat: "+m" },
      result: "You run it every week. The money is steady. So is the attention of the Alcohol, Tobacco and Firearms people, who love this kind of thing."
    },
    right: {
      label: "One run, as a test.",
      meters: { cash: "+s", respect: "-s" },
      result: "You make one run. It works. The man at the tax office wants his weekly money anyway, since he took the risk once already."
    }
  },

  // ---- Boss ----
  {
    id: "score_the_big_one",
    title: "The Big One",
    tags: ["scores", "orders"],
    when: { rank: "boss" },
    speaker: "narrator",
    background: "bg.office",
    text: "Your best crew has brought you the biggest score anyone in the family has ever proposed: an airline's cash room, millions, on one night. If it works, it's legend. If it goes wrong, it's everyone.",
    left: {
      label: "Approve the job.",
      meters: { cash: "+xl", heat: "+l" },
      result: "You bless it. It works. It's in every newspaper in the country. Within a month, half of the men who did it are dead, one by one."
    },
    right: {
      label: "Veto the job.",
      meters: { respect: "-m", cash: "-s" },
      result: "You say no. The crew is crushed. Somebody else's crew does it two years later, gets every dollar, and gets every man arrested."
    }
  },
  {
    id: "score_the_share_upstairs",
    title: "From Below",
    tags: ["scores", "crew"],
    when: { rank: "boss" },
    speaker: "narrator",
    slots: { capo: { person: "wiseguy" } },
    background: "bg.office",
    text: "{capo}'s crew pulled a big score and sent you a share that doesn't add up. Everyone at the table knows it doesn't add up. Everyone is waiting to see whether you can count.",
    left: {
      label: "Count it out loud.",
      meters: { respect: "+m", loyalty: "-s" },
      result: "You count it out loud at the table, every dollar, and name the difference. {capo.first} pays it by morning. Nobody short-counts you again."
    },
    right: {
      label: "Say nothing, this time.",
      meters: { respect: "-m", loyalty: "+s" },
      result: "You let it go. {capo.first} is grateful. The other captains start to wonder how small their own envelopes could get."
    }
  }
]);
