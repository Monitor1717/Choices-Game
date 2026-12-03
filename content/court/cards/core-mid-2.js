// More core cards for the Household and the council (DESIGN.md 25.6): keys, kitchens,
// budgets, petitions, and the first real enemies.
Game.pack("court").cards([

  {
    id: "mid2_the_wine_cellar",
    title: "The Wine Cellar",
    tags: ["household", "money"],
    when: { rank: { min: "steward", max: "privy_councillor" } },
    weight: 10,
    cooldown: 30,
    speaker: "narrator",
    slots: { butler: { person: "servant" } },
    background: "bg.kitchen",
    text: "{butler}, the yeoman of the cellar, has been selling the Queen's wine to the town at [[half|a third|full]] price. Dismissing {butler.him} costs you a man who knows every cask. Taking a share costs you, when someone counts.",
    left: {
      label: "Dismiss {butler.first}.",
      meters: { grace: "+m", allies: "-m" },
      result: "The new yeoman can't find anything. For a month the Queen drinks the wrong wine and asks why. You tell her."
    },
    right: {
      label: "Take a share quietly.",
      meters: { purse: "+l", repute: "-m" },
      result: "The money comes in every quarter, with a bottle. Somebody in the kitchen starts keeping a little book."
    }
  },
  {
    id: "mid2_the_stable_master",
    title: "The Queen's Horses",
    tags: ["household", "queen"],
    when: { rank: { min: "steward", max: "privy_councillor" } },
    weight: 10,
    cooldown: 30,
    speaker: "narrator",
    slots: { master: { person: "servant" } },
    background: "bg.stables",
    text: "{master}, the stable master, wants the Queen's old white mare put down. She loves that horse. Telling her yourself costs her mood for a week. Letting {master.first} do it quietly costs you, if she finds out who agreed.",
    left: {
      label: "Tell the Queen yourself.",
      meters: { repute: "+m", grace: "-m" },
      result: "She goes down to the stable in the rain and stays an hour. She doesn't speak to you for a week, and then thanks you."
    },
    right: {
      label: "Let {master.first} do it.",
      meters: { grace: "+s", allies: "-s" },
      result: "The mare is gone by morning. The Queen asks after her a month later. {master.first} tells her who signed the order."
    }
  },
  {
    id: "mid2_the_great_feast",
    title: "The Great Feast",
    tags: ["household", "supper"],
    when: { rank: { min: "steward", max: "privy_councillor" } },
    weight: 10,
    cooldown: 30,
    speaker: "vell",
    slots: { dish: { pool: "dish" } },
    background: "bg.kitchen",
    text: "The Morrow feast is in a week and the Household budget is spent. {vell} says do it cheaply. Doing it grandly costs you a fortune of your own. Doing it cheaply, with {dish} for the main course, costs Ardell's face.",
    left: {
      label: "Do it cheaply.",
      meters: { purse: "+s", grace: "-m" },
      result: "The {dish} is served. The Ambassador eats it politely and writes home about Ardell's poverty, at length."
    },
    right: {
      label: "Pay for it yourself.",
      meters: { grace: "+l", purse: "-m" },
      result: "Forty courses, a fountain of wine, and a sugar castle. The Queen glows. Your steward weeps over the bills."
    }
  },
  {
    id: "mid2_the_spy_in_the_house",
    title: "The Spy in the Household",
    tags: ["morrow", "household"],
    when: { rank: { min: "steward", max: "privy_councillor" } },
    weight: 10,
    cooldown: 30,
    speaker: "varga",
    slots: { maid: { person: "servant" } },
    background: "bg.night",
    text: "{varga} says {maid}, a chambermaid, reports to Morrow. Dismissing {maid.him} warns the embassy. Keeping {maid.him} and feeding {maid.him} lies costs you the effort, and the risk of feeding the wrong ones.",
    left: {
      label: "Dismiss {maid.first}.",
      meters: { grace: "+s", repute: "-s" },
      result: "{maid.first} goes, in tears, swearing innocence. Morrow has a new maid in the palace within the month."
    },
    right: {
      label: "Feed {maid.first} lies.",
      meters: { grace: "+m", allies: "-m" },
      cast: { varga: { bond: 1 } },
      result: "For a year Morrow believes the Queen has gout, a lover, and a new fleet. {varga} enjoys it more than she says."
    }
  },
  {
    id: "mid2_the_bishops_tithe",
    title: "The Bishop's Tithe",
    tags: ["chapel", "money"],
    when: { rank: { min: "steward", max: "privy_councillor" } },
    weight: 10,
    cooldown: 30,
    speaker: "hale",
    background: "bg.chapel",
    text: "{hale} wants the Household to pay a tithe on its [[bread|candles|wine]], as the old reign did. Paying it buys the Bishop and costs the budget. Refusing costs you his pulpit, which the Queen sits under every week.",
    left: {
      label: "Refuse the tithe.",
      meters: { purse: "+m", grace: "-m" },
      cast: { hale: { bond: -1 } },
      result: "{hale} preaches on greedy stewards the next Sunday. The Queen asks you afterwards whether you're greedy."
    },
    right: {
      label: "Pay the tithe.",
      meters: { grace: "+m", purse: "-s" },
      cast: { hale: { bond: 1 } },
      result: "The tithe is paid. {hale} preaches on generous stewards. The Household eats one less loaf a day."
    }
  },
  {
    id: "mid2_the_lord_lieutenant",
    title: "A County to Give",
    tags: ["council", "allies"],
    when: { rank: { min: "steward", max: "privy_councillor" } },
    weight: 10,
    cooldown: 30,
    speaker: "narrator",
    slots: { a: { person: "lord" }, b: { person: "lord" } },
    background: "bg.council",
    text: "You name the next lord lieutenant of a northern county: {a}, able and nobody's friend, or {b}, everybody's cousin. The able man costs you friends. The cousin costs the county.",
    left: {
      label: "Name {a.first}.",
      meters: { repute: "+m", allies: "-m" },
      result: "{a.first} runs the county well and writes you no thanks. The cousins at court remember who wasn't chosen."
    },
    right: {
      label: "Name {b.first}.",
      meters: { allies: "+m", repute: "-m" },
      result: "{b.first}'s family sends you a cask of wine and a list of their other cousins. The county complains, at length."
    }
  },
  {
    id: "mid2_the_reform",
    title: "The Household Reform",
    tags: ["household", "council"],
    when: { rank: { min: "steward", max: "privy_councillor" } },
    weight: 10,
    cooldown: 30,
    speaker: "vell",
    background: "bg.council",
    text: "Half the Household's offices are paid and do nothing: [[a Keeper of the Swans|a Clerk of the Spurs|a Master of the Ferrets]] and forty more. Abolishing them saves money and makes forty enemies. Leaving them costs the treasury.",
    left: {
      label: "Leave the offices.",
      meters: { allies: "+m", purse: "-s" },
      result: "The Keeper of the Swans thanks you with a swan. Vell sighs and adds the cost to the Household's debts."
    },
    right: {
      label: "Abolish the offices.",
      meters: { purse: "+l", allies: "-l" },
      result: "You save a fortune. Forty families lose an income and gain a hobby: you."
    }
  },
  {
    id: "mid2_the_princes_tutor",
    title: "The Prince's Tutor",
    tags: ["ansel", "council"],
    when: { rank: { min: "steward", max: "privy_councillor" }, cast: { ansel: { status: "active" } } },
    weight: 8,
    cooldown: 40,
    speaker: "queen",
    background: "bg.chamber",
    text: "{queen|cap} wants you to teach {ansel} how the council works, two hours a day. He'd rather be riding. Teaching him well costs you his good mood. Teaching him lightly costs you the Queen's trust.",
    left: {
      label: "Teach him lightly.",
      meters: { allies: "+s", grace: "-m" },
      cast: { ansel: { bond: 1 } },
      result: "You talk about horses for two hours a day. {ansel} likes you. The Queen asks him a question about taxes. He doesn't know."
    },
    right: {
      label: "Teach him properly.",
      meters: { grace: "+m", allies: "-s" },
      cast: { ansel: { bond: -1 } },
      result: "He learns the tax rolls by heart and hates you for it. Years later, he'll be the only king who can read a budget."
    }
  },
  {
    id: "mid2_the_robbery",
    title: "The Road Home",
    tags: ["money", "home"],
    when: { rank: { min: "steward", max: "privy_councillor" } },
    weight: 8,
    cooldown: 40,
    speaker: "narrator",
    slots: { sum: { pool: "sum", tags: ["big"] } },
    background: "bg.estate",
    text: "Highwaymen stopped your coach on the north road and took {sum} and your [[watch|rings|good boots]]. Asking Captain Varga to hunt them costs a favor. Letting it go costs you the money, and the next coach.",
    left: {
      label: "Let it go.",
      meters: { allies: "+s", purse: "-m" },
      result: "You tell it as a funny story at supper. Everyone laughs. Two of them ask, quietly, which road you took."
    },
    right: {
      label: "Ask Varga to hunt them.",
      meters: { purse: "+s", grace: "-m" },
      cast: { varga: { bond: -1 } },
      result: "{varga} hangs three men by the north road. One of them still had your things. The Queen asks why her Guard is hunting for your belongings."
    }
  },
  {
    id: "mid2_the_secretary",
    title: "Your Secretary",
    tags: ["letters", "secrets"],
    when: { rank: { min: "steward", max: "privy_councillor" } },
    weight: 10,
    cooldown: 30,
    speaker: "narrator",
    slots: { clerk: { person: "courtier" } },
    background: "bg.council",
    text: "{clerk}, your secretary, is brilliant, and was seen dining with Lord Vell's secretary [[twice|every Friday|last night]]. Dismissing {clerk.him} costs you the best clerk at court. Keeping {clerk.him} costs you, if {clerk.he} talks.",
    left: {
      label: "Keep {clerk.first} on.",
      meters: { repute: "+m", grace: "-m" },
      result: "Your letters are perfect. Your plans are known in the council a day before you propose them."
    },
    right: {
      label: "Dismiss {clerk.first}.",
      meters: { grace: "+s", repute: "-m" },
      result: "{clerk.first} goes straight to Vell's office, where {clerk.he} is very welcome and knows everything you did."
    }
  },
  {
    id: "mid2_the_morrow_merchant",
    title: "The Morrow Merchants",
    tags: ["morrow", "money"],
    when: { rank: { min: "steward", max: "privy_councillor" } },
    weight: 10,
    cooldown: 30,
    speaker: "ambassador",
    background: "bg.river",
    text: "{ambassador|cap} asks you to let Morrow merchants sell [[cloth|glass|wine]] at the palace gate. It would make you rich in gifts and the town's merchants furious. Refusing costs you Morrow's goodwill.",
    left: {
      label: "Refuse the Morrow merchants.",
      meters: { allies: "+m", purse: "-s" },
      result: "The town's merchants send you a silver cup. {ambassador|cap} sends no cup at all, and notes who did."
    },
    right: {
      label: "Let them sell.",
      meters: { purse: "+l", allies: "-m" },
      result: "The gate fills with Morrow stalls. Your rooms fill with Morrow gifts. The town merchants burn a straw figure in your coat."
    }
  },
  {
    id: "mid2_the_fire_drill",
    title: "The Kitchen Fire",
    tags: ["household", "servants"],
    when: { rank: { min: "steward", max: "privy_councillor" } },
    weight: 8,
    cooldown: 40,
    speaker: "narrator",
    slots: { boy: { person: "servant" } },
    background: "bg.kitchen",
    text: "A fire in the bakehouse is out, but {boy}, who turns the spits, is badly burned. Paying for the Queen's own physician costs you a fortune. Sending for the town barber costs the boy his chances.",
    left: {
      label: "Send for the barber.",
      meters: { purse: "+s", allies: "-m" },
      result: "The barber does what he can. {boy.first} lives, with a scarred arm. The kitchen remembers who paid for whom."
    },
    right: {
      label: "Pay for the Queen's physician.",
      meters: { allies: "+m", purse: "-s" },
      result: "{boy.first} recovers. The kitchen would walk through fire for you now, which is a terrible phrase to think of."
    }
  },
  {
    id: "mid2_the_rival_steward",
    title: "Vell's Nephew",
    tags: ["vell", "rivals"],
    when: { rank: { min: "steward", max: "privy_councillor" }, cast: { vell: { status: "active" } } },
    weight: 8,
    cooldown: 40,
    speaker: "vell",
    slots: { nephew: { person: "lord" } },
    background: "bg.council",
    text: "{vell} wants his nephew {nephew} made your deputy, to learn the trade. {nephew.first} is a fool. Taking him costs you a year of mistakes. Refusing costs you Vell, who never forgets a no.",
    left: {
      label: "Refuse the nephew.",
      meters: { repute: "+s", allies: "-m" },
      cast: { vell: { remember: "went_over_him" } },
      result: "{vell} says he understands, which he does, perfectly. The nephew is given a post in the Treasury instead, beside your budget."
    },
    right: {
      label: "Take {nephew.first} on.",
      meters: { allies: "+m", repute: "-m" },
      cast: { vell: { bond: 1 } },
      result: "{nephew.first} loses the silver inventory in a week. {vell} apologizes, charmingly, and owes you."
    }
  },
  {
    id: "mid2_the_drought",
    title: "The Dry Summer",
    tags: ["kingdom", "council"],
    when: { rank: { min: "steward", max: "privy_councillor" } },
    weight: 8,
    cooldown: 40,
    speaker: "assembly",
    background: "bg.council",
    text: "It hasn't rained since [[spring|the planting|the Queen's birthday]], and the river towns want grain from the royal stores. Opening the stores costs the Crown's reserve. Keeping them shut costs the towns, and they'll remember.",
    left: {
      label: "Keep the stores shut.",
      meters: { purse: "+m", repute: "-m" },
      result: "The Crown's reserve is safe. The river towns send a delegation in black, which stands at the palace gate for a week."
    },
    right: {
      label: "Open the royal stores.",
      meters: { repute: "+l", purse: "-m" },
      result: "Grain carts go down the river roads with your name on the orders. The towns cheer you. The Treasury doesn't."
    }
  }
]);
