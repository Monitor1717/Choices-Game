// Two more cards for each origin (DESIGN.md 25.4): the life each one brought to court,
// coming back to ask for something.
Game.pack("court").cards([

  // ---- The Page ----
  {
    id: "more_page_the_old_livery",
    title: "The Old Livery",
    tags: ["household", "name"],
    when: { origin: "page", rank: { min: "courtier" } },
    weight: 25,
    maxPerRun: 1,
    speaker: "narrator",
    slots: { page: { person: "courtier" } },
    background: "bg.gallery",
    text: "{page}, a new page, is wearing your old livery coat, patched at the elbow where you tore it. The gallery is laughing at the patch. Claiming it as yours costs you dignity. Saying nothing leaves {page.first} the joke.",
    left: {
      label: "Say nothing.",
      meters: { grace: "+s", allies: "-s" },
      result: "{page.first} is called Patches for a year. You never tell anyone, and feel it every time."
    },
    right: {
      label: "Claim the patch as yours.",
      meters: { allies: "+m", repute: "-s" },
      result: "The gallery laughs at you instead, and then with you. {page.first} carries your letters for free after that."
    }
  },
  {
    id: "more_page_the_sisters_wedding",
    title: "Your Sister's Wedding",
    tags: ["home", "money"],
    when: { origin: "page", turn: { min: 12 } },
    weight: 25,
    maxPerRun: 1,
    speaker: "home",
    background: "bg.home",
    text: "{home} is to be married, and the family can't pay for the wedding. Paying for it costs you a year's savings. Going without paying costs you nothing but her face when she sees the table.",
    left: {
      label: "Go without paying.",
      meters: { purse: "+s", allies: "-m" },
      result: "The wedding is small and the bread is stale. {home} smiles at you all day, which is harder than if she hadn't."
    },
    right: {
      label: "Pay for the wedding.",
      meters: { allies: "+m", purse: "-m" },
      result: "There's a roast and a fiddler. {home} dances with you twice and tells the groom you're the one who made it at court."
    }
  },

  // ---- The Second Son ----
  {
    id: "more_son_the_brothers_visit",
    title: "Your Brother at Court",
    tags: ["family", "rivals"],
    when: { origin: "second_son", turn: { min: 8 } },
    weight: 25,
    maxPerRun: 1,
    speaker: "narrator",
    background: "bg.gallery",
    text: "Your elder brother has come to court to be presented, in your father's best coat, and expects you to make the introductions. Presenting him well costs you the attention. Letting him fumble costs you the family.",
    left: {
      label: "Let him fumble.",
      meters: { repute: "+s", allies: "-m" },
      result: "He bows to the wrong duke and calls the Queen madam. He goes home in a week and tells your father it was your fault."
    },
    right: {
      label: "Present him well.",
      meters: { allies: "+m", repute: "-s" },
      result: "You make him look like a lord. The Queen likes him. For a month, everyone at court asks after your brother, not you."
    }
  },
  {
    id: "more_son_the_heiress",
    title: "An Heiress",
    tags: ["family", "money"],
    when: { origin: "second_son", rank: { min: "courtier" } },
    weight: 25,
    maxPerRun: 1,
    speaker: "narrator",
    slots: { lady: { person: "lady" }, estate: { pool: "estate" } },
    background: "bg.garden",
    text: "{lady}, heiress to {estate}, is plain, clever, and wary of men after her land. You are after her land. Courting her honestly costs you your pride. Courting her for the land costs you, if she sees it.",
    left: {
      label: "Tell her the truth.",
      meters: { repute: "+m", purse: "-s" },
      result: "{lady.first} laughs, and says you're the first honest man to try. She marries someone else, and stays your friend."
    },
    right: {
      label: "Court her for the land.",
      meters: { purse: "+m", repute: "-m" },
      result: "{lady.first} lets you court her all season, and then marries a poet. She tells everyone why, in detail."
    }
  },

  // ---- The Physician ----
  {
    id: "more_phys_the_birth",
    title: "A Difficult Birth",
    tags: ["medicine", "allies"],
    when: { origin: "physician", turn: { min: 6 } },
    weight: 25,
    maxPerRun: 1,
    speaker: "narrator",
    slots: { lady: { person: "lady" } },
    background: "bg.chamber",
    text: "{lady}'s child is coming wrong, and the midwife has sent for you. If it goes badly, the family will blame the physician. Going risks your name. Sending the midwife back with advice costs you the family's trust.",
    left: {
      label: "Send advice with the midwife.",
      meters: { repute: "+s", allies: "-m" },
      result: "The midwife does well, and the child lives. The family thanks her, and asks why the physician didn't come."
    },
    right: {
      label: "Go yourself.",
      meters: { allies: "+m", repute: "-s" },
      result: "You work all night. The mother lives and the child lives. The father pays double and tells everyone you work miracles, roughly."
    }
  },
  {
    id: "more_phys_the_quack",
    title: "The Quack at the Gate",
    tags: ["medicine", "name"],
    when: { origin: "physician", rank: { min: "courtier" } },
    weight: 25,
    maxPerRun: 1,
    speaker: "narrator",
    slots: { quack: { person: "merchant" } },
    background: "bg.town",
    text: "{quack} is selling a cure-all at the palace gate, and the pages swear by it. It's chalk and brandy. Denouncing {quack.him} costs you the pages' laughter. Ignoring it costs you, when somebody dies of chalk.",
    left: {
      label: "Ignore the quack.",
      meters: { allies: "+s", repute: "-m" },
      result: "The pages drink it and feel wonderful. A lord drinks a bottle and is very ill, and asks why his physician allowed it."
    },
    right: {
      label: "Denounce the cure-all.",
      meters: { repute: "+m", allies: "-s" },
      result: "You drink a bottle in front of the gate and describe what it is doing to you. {quack.first} leaves for Morrow by evening."
    }
  },

  // ---- The Merchant's Daughter ----
  {
    id: "more_md_the_ledger_lesson",
    title: "Sums for a Lady",
    tags: ["money", "allies"],
    when: { origin: "merchants_daughter", turn: { min: 6 } },
    weight: 25,
    maxPerRun: 1,
    speaker: "narrator",
    slots: { lady: { person: "lady" } },
    background: "bg.chamber",
    text: "{lady}, an earl's widow, asks you to teach her to read her accounts, because her steward is robbing her. Teaching her costs you evenings and makes the steward your enemy. Refusing costs you a grateful friend.",
    left: {
      label: "Refuse politely.",
      meters: { grace: "+s", allies: "-m" },
      result: "{lady.first} goes on being robbed. You hear about it at supper, as a joke, and don't laugh."
    },
    right: {
      label: "Teach her the books.",
      meters: { allies: "+m", grace: "-s" },
      result: "In a month she catches her steward. She tells everyone a merchant's girl taught her, and means it as praise."
    }
  },
  {
    id: "more_md_the_suitor",
    title: "A Suitor with a Title",
    tags: ["family", "money"],
    when: { origin: "merchants_daughter", rank: { min: "courtier" } },
    weight: 25,
    maxPerRun: 1,
    speaker: "narrator",
    slots: { lord: { person: "lord" } },
    background: "bg.garden",
    text: "{lord}, an old title with no money, proposes. Your father would pay anything for a title. Accepting costs you a husband you don't love. Refusing costs your father's dearest wish, and his allowance.",
    left: {
      label: "Refuse {lord.first}.",
      meters: { repute: "+m", purse: "-s" },
      result: "Your father writes that he raised a fool. The allowance shrinks. The court decides you have taste."
    },
    right: {
      label: "Accept the title.",
      meters: { purse: "+l", allies: "-m" },
      result: "Your father pays for everything, and the wedding is the best of the season. {lord.first} is kind, and very dull."
    }
  },

  // ---- The Envoy ----
  {
    id: "more_env_the_morrow_feast_day",
    title: "Morrow's Feast Day",
    tags: ["morrow", "home"],
    when: { origin: "envoy", turn: { min: 6 } },
    weight: 25,
    maxPerRun: 1,
    speaker: "narrator",
    background: "bg.chamber",
    text: "It's Morrow's founding day, and your rooms smell of the cakes your mother used to bake for it. Keeping it openly reminds Ardell where you're from. Letting it pass costs you the one day a year you're homesick for.",
    left: {
      label: "Let the day pass.",
      meters: { grace: "+s", repute: "-s" },
      result: "You work through it. A Morrow clerk at the gate gives you a cake anyway, and you eat it alone, at your desk."
    },
    right: {
      label: "Keep the feast openly.",
      meters: { allies: "+s", grace: "-m" },
      result: "You hang the blue ribbons. The Morrow servants at court come to your door all evening. {varga} counts them."
    }
  },
  {
    id: "more_env_the_translator",
    title: "The Interpreter",
    tags: ["morrow", "council"],
    when: { origin: "envoy", rank: { min: "steward" } },
    weight: 25,
    maxPerRun: 1,
    speaker: "narrator",
    slots: { lord: { person: "lord" } },
    background: "bg.council",
    text: "At the Morrow talks the council's interpreter is mistranslating, badly, in Morrow's favor. Correcting him aloud shows the council how much Morrow you still speak. Keeping quiet costs Ardell the talks.",
    left: {
      label: "Keep quiet.",
      meters: { grace: "+s", allies: "-m" },
      result: "The talks go Morrow's way. Afterwards {lord} asks you, in Morrow, whether you enjoyed them."
    },
    right: {
      label: "Correct him aloud.",
      meters: { allies: "+m", grace: "-m" },
      result: "The interpreter is replaced by lunch. The council is grateful and suspicious in equal parts."
    }
  },

  // ---- The Ward ----
  {
    id: "more_ward_the_mothers_letters",
    title: "Your Mother's Letters",
    tags: ["family", "letters"],
    when: { origin: "ward", turn: { min: 6 } },
    weight: 25,
    maxPerRun: 1,
    speaker: "home",
    background: "bg.home",
    text: "{home}, your old nurse, has kept your mother's letters for eighteen years, and asks if you want them. Reading them costs you the mother you imagined. Burning them unread costs you the only words she left you.",
    left: {
      label: "Burn them unread.",
      meters: { grace: "+s", repute: "-s" },
      result: "You burn them in the nurse's grate. {home} cries. You don't, and wonder what that means."
    },
    right: {
      label: "Read the letters.",
      meters: { repute: "+m", grace: "-s" },
      result: "She loved your father and feared him, and wrote it all down. One letter names a lord who still sits on the council."
    }
  },
  {
    id: "more_ward_the_queens_question",
    title: "The Queen's Question",
    tags: ["queen", "family"],
    when: { origin: "ward", rank: { min: "courtier" } },
    weight: 25,
    maxPerRun: 1,
    speaker: "queen",
    background: "bg.chamber",
    text: "{queen|cap} asks you, late one night, whether you hate her for what happened to your father. Saying no keeps her comfort and costs you the truth. Saying yes costs her comfort, and maybe your place.",
    left: {
      label: "Say no.",
      meters: { grace: "+m", repute: "-s" },
      result: "She takes your hand and says she knew it. You both pretend that settles it, and it almost does."
    },
    right: {
      label: "Say yes, a little.",
      meters: { repute: "+m", grace: "-m" },
      result: "She nods slowly, and says that's fair. From then on she never lies to you, which is a different kind of favor."
    }
  }
]);
