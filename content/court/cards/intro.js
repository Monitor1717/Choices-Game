// Intro cards: two per origin, shown in order at the start of a career.
// The first shows where you stand. The second is the first real decision,
// and it plants the first thing that comes back later.
Game.pack("court").cards([

  // ---- The Page ----
  {
    id: "intro_page_1",
    title: "The Sealed Letter",
    kind: "intro",
    tags: ["letters"],
    speaker: "corrow",
    background: "bg.gallery",
    text: [
      { when: { last: {} },
        say: "{corrow} hands you a letter for the Chancellor, sealed in green wax. The last page to carry her letters was {last.name}. Reading it on the way costs you her trust if she finds out. Carrying it blind keeps you ignorant." },
      "{corrow} hands you a letter for the Chancellor, sealed in green wax, and watches you hold it. Your first errand. Reading it on the way costs you her trust if she finds out. Carrying it blind keeps you ignorant of what you carry."
    ],
    left: {
      label: "Lift the seal with a hot knife.",
      meters: { allies: "+s", grace: "-s" },
      result: "The letter says the Chancellor's cook is stealing butter. You reseal it badly. {corrow} notices the wax and says nothing, which is worse."
    },
    right: {
      label: "Carry it straight there.",
      meters: { grace: "+s", repute: "-s" },
      result: "{vell} takes it without looking at you. {corrow} hears you were quick, and gives you her gloves to carry next time, which is promotion."
    }
  },
  {
    id: "intro_page_2",
    title: "The Kitchen Door",
    kind: "intro",
    tags: ["servants", "money"],
    speaker: "cook",
    slots: { cook: { person: "servant" } },
    background: "bg.kitchen",
    text: "{cook}, an undercook, will feed you if you say which lords eat where tonight. You're always hungry. The deal costs you a page's discretion. Refusing costs you supper, and {cook.first}'s goodwill.",
    left: {
      label: "Trade gossip for pie.",
      meters: { purse: "+s", allies: "+s", repute: "-s" },
      set: ["page_kitchen_friend"],
      result: "You eat like a lord's dog for a month. {cook.first} knows every table in the palace by Friday, and says it was the page who told."
    },
    right: {
      label: "Go to bed hungry.",
      meters: { repute: "+s", purse: "-s" },
      result: "You eat the pages' bread and cheese, which is mostly cheese rind. {cook.first} feeds a different page, who grows fat and well informed."
    }
  },

  // ---- The Second Son ----
  {
    id: "intro_second_son_1",
    title: "The Spare",
    kind: "intro",
    tags: ["ansel", "home"],
    speaker: "ansel",
    background: "bg.stables",
    text: [
      { when: { last: {} },
        say: "{ansel} slaps your shoulder in the stable yard. “The spare,” he says. “The last spare was {last.name}.” He wants you on his hunt. Going costs you the Queen's levee. Missing it costs you the Prince's company." },
      "{ansel} slaps your shoulder in the stable yard and calls you the spare, which he means kindly. He wants you on his hunt tomorrow. Going costs you the Queen's levee, where favor is handed out. Missing it costs you the Prince's company."
    ],
    left: {
      label: "Ride with the Prince.",
      meters: { allies: "+m", grace: "-s" },
      result: "You ride all day and lose your hat in a stream. {ansel} laughs until he falls off his horse, and introduces you to everyone as his spare."
    },
    right: {
      label: "Attend the Queen's levee.",
      meters: { grace: "+m", allies: "-s" },
      result: "You stand in the crowd for three hours. {queen|cap} looks at you once, and asks your name, and gets it wrong, and remembers it right next time."
    }
  },
  {
    id: "intro_second_son_2",
    title: "Your Brother's Allowance",
    kind: "intro",
    tags: ["home", "money"],
    speaker: "home",
    background: "bg.home",
    text: "{home} writes that your brother has cut your allowance by half, to pay for a new roof on a house you'll never own. Writing to beg costs you pride. Borrowing from {fenn} costs you interest, and Fenn knows your father.",
    left: {
      label: "Write to your brother.",
      meters: { purse: "+s", repute: "-s" },
      set: ["son_begged"],
      result: "Your brother restores a quarter of it, with a letter about thrift. You keep the letter. It's the longest he's ever written you."
    },
    right: {
      label: "Borrow from Fenn.",
      meters: { purse: "+m", allies: "-s" },
      cast: { fenn: { bond: 1 } },
      result: "{fenn} lends it with the family smile he keeps for younger sons. He mentions your father's health, kindly, twice."
    }
  },

  // ---- The Physician ----
  {
    id: "intro_physician_1",
    title: "The Queen's Pulse",
    kind: "intro",
    tags: ["queen", "medicine"],
    speaker: "queen",
    background: "bg.chamber",
    text: [
      { when: { last: {} },
        say: "{queen|cap} holds out her wrist and asks what you hear. Her last physician was {last.name}, who said too much. Telling her the truth about her heart costs her good mood. Telling her she's well costs you, if she isn't." },
      "{queen|cap} holds out her wrist and asks what you hear. Her pulse is quick and uneven. Telling her the truth about her heart costs her good mood. Telling her she's in perfect health costs you, later, if she isn't."
    ],
    left: {
      label: "Tell her the truth.",
      meters: { repute: "+m", grace: "-s" },
      result: "She listens without blinking and asks how long. You say years, with care. She says she'll hold you to it, and you see she means it."
    },
    right: {
      label: "Say she's in perfect health.",
      meters: { grace: "+m", repute: "-s" },
      result: "She smiles and dances that evening, twice. You watch from the wall and count her breaths, and don't sleep."
    }
  },
  {
    id: "intro_physician_2",
    title: "The Lord's Complaint",
    kind: "intro",
    tags: ["medicine", "rivals"],
    speaker: "lord",
    slots: { lord: { person: "lord" } },
    background: "bg.chamber",
    text: "{lord} has the pox, and wants it treated, recorded, and paid for as gout. Treating it honestly risks his temper and his wife's. Writing gout in the book makes you his, and the book is the Household's.",
    left: {
      label: "Write gout in the book.",
      meters: { purse: "+m", repute: "-s" },
      set: ["phys_wrote_gout"],
      result: "He pays double. His wife thanks you for caring for her husband's poor feet. You write gout in a firm, honest hand."
    },
    right: {
      label: "Write what it is.",
      meters: { repute: "+s", allies: "-m" },
      result: "He calls you a butcher and finds a physician who knows gout when he sees it. Half his friends stop seeing you too."
    }
  },

  // ---- The Merchant's Daughter ----
  {
    id: "intro_merchants_daughter_1",
    title: "The Wool Joke",
    kind: "intro",
    tags: ["rivals", "name"],
    speaker: "lady",
    slots: { lady: { person: "lady" } },
    background: "bg.gallery",
    text: [
      { when: { last: {} },
        say: "{lady} asks loudly whether you'll be shearing the Queen's sheep. The last merchant's child here was {last.name}. Laughing costs your pride. Asking what her land is worth costs a lady with a dozen cousins." },
      "{lady} asks loudly whether you've come to shear the Queen's sheep, and the ladies around her laugh. Laughing along costs you your pride. Asking what her land is worth costs you a lady with a dozen cousins at court."
    ],
    left: {
      label: "Laugh along with them.",
      meters: { allies: "+m", repute: "-s" },
      result: "You laugh hardest. {lady.first} decides you're harmless, and lets you carry her train at chapel, which is a kind of friendship."
    },
    right: {
      label: "Ask what her land is worth.",
      meters: { repute: "+m", allies: "-s" },
      result: "You name the figure, and the mortgage, to the crown. The ladies stop laughing. Two of them ask you to look at their accounts."
    }
  },
  {
    id: "intro_merchants_daughter_2",
    title: "Your Father's Letter",
    kind: "intro",
    tags: ["home", "money"],
    speaker: "narrator",
    slots: { town: { pool: "town" } },
    background: "bg.town",
    text: "Your father writes from {town}: he wants the Crown's wool contract, and you're to mention his name to the Steward. Mentioning it costs you the court's opinion of you. Refusing costs you his allowance, which pays for your gowns.",
    left: {
      label: "Mention his name.",
      meters: { purse: "+m", repute: "-s" },
      set: ["md_mentioned_father"],
      result: "The Steward says he'll keep it in mind. Your father sends a bolt of blue wool in thanks, the best you've ever seen."
    },
    right: {
      label: "Write that it isn't done.",
      meters: { repute: "+s", purse: "-m" },
      result: "Your father halves your allowance and writes that you've grown grand. You wear last season's gown to the masque."
    }
  },

  // ---- The Envoy ----
  {
    id: "intro_envoy_1",
    title: "The Recall Letter",
    kind: "intro",
    tags: ["morrow", "queen"],
    speaker: "queen",
    background: "bg.throne",
    text: [
      { when: { last: {} },
        say: "Morrow has recalled you as ambassador, and you have not gone. {queen|cap}, who lost {last.name} to Morrow's spies, asks why. Telling her you love Ardell costs your pride. Telling her Morrow would hang you costs her trust." },
      "Morrow has recalled you as ambassador, and you have not gone. {queen|cap} asks why, before the whole court. Telling her you love Ardell costs your pride. Telling her Morrow would hang you costs her trust in your love."
    ],
    left: {
      label: "Say you love Ardell.",
      meters: { grace: "+m", repute: "-s" },
      result: "The court laughs, and the Queen doesn't. She gives you the Household keys, and a guard to carry them behind you."
    },
    right: {
      label: "Say Morrow would hang you.",
      meters: { repute: "+s", grace: "-s" },
      result: "She nods, as if that's the only answer she'd believe. You get the Household keys, and Captain Varga gets a new folder."
    }
  },
  {
    id: "intro_envoy_2",
    title: "The Embassy Silver",
    kind: "intro",
    tags: ["morrow", "money"],
    speaker: "ambassador",
    background: "bg.river",
    text: "{ambassador|cap}, your successor, asks for the embassy silver you took when you left. Most of it was yours, some wasn't. Returning all of it costs you most of your fortune. Keeping it costs you every Morrow friend at court.",
    left: {
      label: "Return every piece.",
      meters: { allies: "+s", purse: "-m" },
      result: "He counts it in the street, piece by piece, with Ardell watching. Two spoons are missing. You buy two spoons."
    },
    right: {
      label: "Keep the silver.",
      meters: { purse: "+m", allies: "-s" },
      cast: { ambassador: { bond: -1 } },
      result: "He says Morrow has a long memory and a short list. You eat off embassy silver that night, alone."
    }
  },

  // ---- The Ward ----
  {
    id: "intro_ward_1",
    title: "Eighteen",
    kind: "intro",
    tags: ["queen", "family"],
    speaker: "queen",
    background: "bg.chamber",
    text: [
      { when: { last: {} },
        say: "On your eighteenth birthday {queen|cap} gives you a ring that was {last.name}'s, and a place at court. She says your parents would be proud. Asking who they were costs the moment. Thanking her costs you the question." },
      "On your eighteenth birthday {queen|cap} gives you a ring, a place at court, and says your parents would be proud. Nobody has ever told you who they were. Asking now costs the moment. Thanking her costs you the question."
    ],
    left: {
      label: "Ask who they were.",
      meters: { repute: "+s", grace: "-s" },
      result: "Her face closes like a door. She says another day, and gives you the ring, and the room is suddenly full of people leaving."
    },
    right: {
      label: "Thank her and kneel.",
      meters: { grace: "+m", allies: "-s" },
      result: "She raises you by the hand and kisses your forehead. The pages watching decide you're her pet, and don't like it."
    }
  },
  {
    id: "intro_ward_2",
    title: "The Pages' Hall",
    kind: "intro",
    tags: ["rivals", "household"],
    speaker: "narrator",
    slots: { boy: { person: "courtier" } },
    background: "bg.kitchen",
    text: "{boy} asks, across the whole pages' hall, whether you know what your father did. Everyone else does. Hitting {boy.him} costs you the Household's patience. Shrugging it off loses you the hall, today.",
    left: {
      label: "Hit {boy.first}.",
      meters: { allies: "+s", grace: "-m" },
      result: "You split {boy.first}'s lip. The hall respects you by supper. Lord Vell hears by morning and writes something down."
    },
    right: {
      label: "Shrug and ask what you missed.",
      meters: { grace: "+s", allies: "-s" },
      result: "Nobody tells you. They laugh with you, which is worse. {boy.first} takes your bread for a week."
    }
  }
]);
