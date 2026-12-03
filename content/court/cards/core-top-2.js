// More core cards for the council table and the seals (DESIGN.md 25.6): grants,
// pensions, wars, and the price of being the one who decides.
Game.pack("court").cards([

  {
    id: "top2_the_land_grant",
    title: "The Abbey Lands",
    tags: ["money", "council"],
    when: { rank: { min: "privy_councillor" } },
    weight: 10,
    cooldown: 30,
    speaker: "queen",
    slots: { estate: { pool: "estate" } },
    background: "bg.council",
    text: "{queen|cap} offers you {estate}, crown land since the old abbey closed, for your service. Accepting makes you rich and gives every lord who wanted it a grievance. Declining costs you the land, and puzzles her.",
    left: {
      label: "Decline the land.",
      meters: { repute: "+m", grace: "-s" },
      result: "She says you're either very honest or very clever. The land goes to a cousin, who thanks you for not taking it."
    },
    right: {
      label: "Accept the land.",
      meters: { purse: "+l", repute: "-m" },
      result: "The rents are excellent. The tenants call you the new abbot, and three lords stop inviting you to supper."
    }
  },
  {
    id: "top2_the_customs_farm",
    title: "The Customs Farm",
    tags: ["money", "kingdom"],
    when: { rank: { min: "privy_councillor" } },
    weight: 10,
    cooldown: 30,
    speaker: "fenn",
    background: "bg.town",
    text: "{fenn} wants to farm the river customs: he pays the Crown a fixed sum and keeps the rest. He'll pay you [[a tenth|a fifth|a share]] for the council's vote. Taking it makes you rich and his. Refusing costs you Fenn.",
    left: {
      label: "Vote it down.",
      meters: { repute: "+m", allies: "-m" },
      cast: { fenn: { bond: -1 } },
      result: "The vote fails. {fenn} buys you a drink anyway, and asks what your price would have been. You don't tell him."
    },
    right: {
      label: "Take Fenn's share.",
      meters: { purse: "+l", repute: "-m" },
      cast: { fenn: { bond: 1 } },
      result: "The customs pay Fenn handsomely and you a little less so. The river merchants pay everyone, and say so."
    }
  },
  {
    id: "top2_the_pension_list",
    title: "The Pension List",
    tags: ["money", "queen"],
    when: { rank: { min: "privy_councillor" } },
    weight: 10,
    cooldown: 30,
    speaker: "vell",
    background: "bg.council",
    text: "{vell} is drawing up the Queen's pension list and offers to add your name, at [[a hundred|two hundred|three hundred]] crowns a year. Accepting fills your purse and empties the treasury. Refusing costs you the money.",
    left: {
      label: "Take the pension.",
      meters: { purse: "+l", grace: "-m" },
      result: "The pension is paid on quarter day, every quarter day. The Queen signs the list without reading it, this year."
    },
    right: {
      label: "Leave your name off.",
      meters: { grace: "+s", purse: "-s" },
      result: "{vell} crosses you off with a little smile. The list goes to the Queen with forty names on it, all of them friends of his."
    }
  },
  {
    id: "top2_the_war_vote",
    title: "War with Morrow",
    tags: ["morrow", "kingdom"],
    when: { rank: { min: "privy_councillor" } },
    weight: 8,
    cooldown: 40,
    speaker: "varga",
    background: "bg.council",
    text: "Morrow has seized [[a river island|two barges|a toll house]], and {varga} wants a war, short and sharp. Voting for war pleases the Guard and empties the treasury. Voting for talks costs you the soldiers.",
    left: {
      label: "Vote for talks.",
      meters: { purse: "+m", allies: "-m" },
      cast: { varga: { bond: -1 } },
      result: "The talks take a year and get back half of what Morrow took. {varga} calls you a clerk, in your hearing."
    },
    right: {
      label: "Vote for war.",
      meters: { allies: "+l", purse: "-m" },
      cast: { varga: { bond: 1 } },
      result: "The war is short and sharp and costs twice what anyone said. The Guard drinks your health. The Treasury doesn't."
    }
  },
  {
    id: "top2_the_portrait_of_state",
    title: "The State Portrait",
    tags: ["name", "queen"],
    when: { rank: { min: "privy_councillor" } },
    weight: 10,
    cooldown: 30,
    speaker: "queen",
    background: "bg.throne",
    text: "{queen|cap} is having her state portrait painted, and wants a councillor in it, behind her shoulder. Standing there makes you famous and makes every other councillor your enemy. Declining costs her the face she wanted.",
    left: {
      label: "Decline politely.",
      meters: { allies: "+m", grace: "-m" },
      result: "Lord Vell stands behind her instead. You see the portrait every day in the gallery, and so does he."
    },
    right: {
      label: "Stand behind her.",
      meters: { repute: "+m", allies: "-m" },
      result: "You stand for forty hours. The portrait hangs in the great hall forever. Six councillors stop speaking to you."
    }
  },
  {
    id: "top2_the_mint_master",
    title: "The Mint",
    tags: ["money", "council"],
    when: { rank: { min: "privy_councillor" } },
    weight: 10,
    cooldown: 30,
    speaker: "narrator",
    slots: { master: { person: "merchant" } },
    background: "bg.town",
    text: "{master}, master of the mint, has been [[clipping|shaving|lightening]] the new crowns and sharing the silver. {master.he|cap} offers you a share for silence. Taking it makes you an accomplice. Reporting it costs a friend at the mint.",
    left: {
      label: "Report {master.first}.",
      meters: { repute: "+m", allies: "-s" },
      result: "{master.first} is dismissed and the coins are recalled. The Queen asks how you knew. You say you weighed one."
    },
    right: {
      label: "Take the share.",
      meters: { purse: "+l", repute: "-l" },
      result: "Your share comes in good, heavy, unclipped crowns. The town starts biting every coin it's paid."
    }
  },
  {
    id: "top2_the_assembly_bribe",
    title: "Votes for Sale",
    tags: ["assembly", "money"],
    when: { rank: { min: "privy_councillor" } },
    weight: 10,
    cooldown: 30,
    speaker: "assembly",
    slots: { lord: { person: "lord" } },
    background: "bg.council",
    text: "{lord} offers you the votes of [[ten|twelve|twenty]] Assembly lords for the Queen's tax, for a price paid to each. Buying them passes the tax and costs your purse. Fighting it in open debate costs you the vote, probably.",
    left: {
      label: "Fight it in debate.",
      meters: { repute: "+m", grace: "-m" },
      result: "You speak for two hours, beautifully. The tax fails by six votes. The Queen thanks you for the speech, coldly."
    },
    right: {
      label: "Buy the votes.",
      meters: { grace: "+l", purse: "-m" },
      result: "The tax passes by four. {lord.first} sends you a receipt, as a joke, which you burn at once."
    }
  },
  {
    id: "top2_the_bishopric",
    title: "A Bishopric",
    tags: ["chapel", "money"],
    when: { rank: { min: "privy_councillor" } },
    weight: 8,
    cooldown: 40,
    speaker: "hale",
    slots: { priest: { person: "cleric" } },
    background: "bg.chapel",
    text: "A northern bishopric is empty, and the Queen will name whoever you suggest. {priest}'s family will pay you well for it. {hale} wants a scholar named. The family's money costs the Bishop's goodwill.",
    left: {
      label: "Name {priest.first}.",
      meters: { purse: "+l", repute: "-m" },
      cast: { hale: { bond: -1 } },
      result: "{priest.first}'s family pays in gold. {priest.first} is a fool, and the north writes to {hale} about it, often."
    },
    right: {
      label: "Name Crane's scholar.",
      meters: { grace: "+m", purse: "-s" },
      cast: { hale: { bond: 1 } },
      result: "The scholar is pious and poor and writes you three pages of thanks in the old tongue, which nobody can read."
    }
  },
  {
    id: "top2_the_famine_grain",
    title: "Grain from Morrow",
    tags: ["morrow", "kingdom"],
    when: { rank: { min: "privy_councillor" } },
    weight: 8,
    cooldown: 40,
    speaker: "ambassador",
    background: "bg.river",
    text: "Ardell's harvest failed. {ambassador|cap} offers Morrow grain at a fair price, if the council recognizes Morrow's claim to [[the river islands|the south bank|the fishing grounds]]. Accepting feeds the towns and costs Ardell a claim. Refusing costs the towns.",
    left: {
      label: "Refuse the grain.",
      meters: { allies: "+m", repute: "-l" },
      result: "Ardell keeps its claim and goes hungry. The river towns remember the winter, and who voted for it."
    },
    right: {
      label: "Take the grain.",
      meters: { repute: "+l", allies: "-m" },
      result: "The towns eat. The war party calls you Morrow's man in every tavern, and some of them mean it."
    }
  },
  {
    id: "top2_the_old_friend",
    title: "An Old Friend in Trouble",
    tags: ["allies", "honor"],
    when: { rank: { min: "privy_councillor" } },
    weight: 10,
    cooldown: 30,
    speaker: "narrator",
    slots: { friend: { person: "courtier" } },
    background: "bg.prison",
    text: "{friend}, who helped you when you were nobody, is in the Guard's cells for [[debt|a duel|a libel]]. Signing the release costs you the council's eyebrow. Leaving {friend.him} there costs you the friend, and everyone who remembers.",
    left: {
      label: "Leave {friend.first} there.",
      meters: { grace: "+s", allies: "-l" },
      result: "{friend.first} gets out in a year, older and quieter. {friend.he|cap} passes you in the gallery and doesn't bow."
    },
    right: {
      label: "Sign the release.",
      meters: { allies: "+m", grace: "-m" },
      result: "{friend.first} is out by supper and weeps on your shoulder. The council notes that you sign releases for friends."
    }
  },
  {
    id: "top2_the_chancellors_house",
    title: "The Great House",
    tags: ["money", "name"],
    when: { rank: { min: "privy_councillor" } },
    weight: 10,
    cooldown: 30,
    speaker: "narrator",
    slots: { town: { pool: "town" } },
    background: "bg.town",
    text: "Every great councillor has a great house in {town}. Building one costs a fortune and says you've arrived. Renting a modest one saves the money, and the court decides you haven't.",
    left: {
      label: "Rent a modest house.",
      meters: { purse: "+m", repute: "-m" },
      result: "The house is comfortable and nobody visits it. You save a fortune, and the gallery calls you the clerk."
    },
    right: {
      label: "Build a great house.",
      meters: { repute: "+m", purse: "-m" },
      result: "It has forty windows and a ballroom. Your creditors walk past it every morning, slowly, counting the windows."
    }
  },
  {
    id: "top2_the_secret_treaty",
    title: "The Secret Article",
    tags: ["morrow", "queen"],
    when: { rank: { min: "privy_councillor" } },
    weight: 8,
    cooldown: 40,
    speaker: "queen",
    background: "bg.chamber",
    text: "{queen|cap} has signed a secret article with Morrow and wants you to deny it to the Assembly, on your honor. Lying for her keeps her trust and spends your name. Refusing costs you her trust.",
    left: {
      label: "Refuse to lie.",
      meters: { repute: "+m", grace: "-l" },
      cast: { queen: { remember: "crossed_her" } },
      result: "She sends someone else to lie. They do it badly. She remembers that you wouldn't, and isn't sure which she minds."
    },
    right: {
      label: "Deny it on your honor.",
      meters: { grace: "+l", repute: "-l" },
      cast: { queen: { remember: "saved_her_face" } },
      result: "You deny it beautifully. The Assembly believes you. A year later the article is printed in Morrow, with your speech beside it."
    }
  }
]);
