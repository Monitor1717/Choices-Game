// Intro cards: two per origin, shown in order at the start of a career.
// The first shows where you stand. The second is the first real decision,
// and it plants the first thing that comes back later.
Game.pack("velden").cards([

  // ---- The Clerk ----
  {
    id: "intro_clerk_1",
    title: "The Registry",
    kind: "intro",
    tags: ["service"],
    speaker: "vos",
    background: "bg.office",
    text: [
      { when: { last: {} },
        say: "{vos} comes down to the registry, which nobody from upstairs does. The desk you sit at was {last.name}'s. She has a source who will only talk to a stranger. Saying yes puts your face on the street. Saying no keeps you in the basement." },
      "{vos} comes down to the registry, which nobody from upstairs does, and sits on the corner of your desk. She has a source who will only talk to a stranger. Saying yes puts your face on the street. Saying no keeps you in the basement."
    ],
    left: {
      label: "Ask what the work pays.",
      meters: { assets: "+m", trust: "-s" },
      result: "“Less than you think,” {vos} says, “and more than this.” She waves at the filing cabinets. She writes your name on the back of an envelope anyway."
    },
    right: {
      label: "Say yes before she finishes.",
      meters: { reputation: "+s", suspicion: "+s" },
      result: "She smiles, which she rarely does. “Good,” she says. “The ones who think about it never come back up the stairs.”"
    }
  },
  {
    id: "intro_clerk_2",
    title: "The Typist",
    kind: "intro",
    tags: ["sources", "money"],
    speaker: "src",
    slots: { src: { person: "source" } },
    background: "bg.cafe",
    text: "The source is {src}, a typist at a ministry over the wall, at a table in {frieda}'s café. {src.he|cap} wants money for {src.his} mother's operation. Paying yourself costs you rent. Reporting it costs you {src.his} goodwill.",
    left: {
      label: "Pay from your own pocket.",
      meters: { assets: "+m", trust: "-s" },
      set: ["clerk_paid_own"],
      result: "You count the notes under the table. {src.first} doesn't count them. {src.he|cap} hands you a carbon of {src.his} morning's typing, folded into a napkin."
    },
    right: {
      label: "Report the request upstairs.",
      meters: { trust: "+l", assets: "-s" },
      result: "Accounts approves half the sum, in three weeks, on a form in triplicate. {src.first} takes it with a face that says the next carbon will be shorter."
    }
  },

  // ---- The Soldier ----
  {
    id: "intro_soldier_1",
    title: "Civilian Clothes",
    kind: "intro",
    tags: ["service"],
    speaker: "vos",
    background: "bg.quay",
    text: "{vos} looks at your haircut, your shoes, and the way you're standing, and sighs. The Service needs you to pass for a salesman by Monday. A new wardrobe costs your first month's pay. Keeping your own clothes costs you the cover.",
    left: {
      label: "Buy the salesman's suit.",
      meters: { assets: "-s", suspicion: "-m" },
      result: "The suit is brown and too wide in the shoulders, as salesmen's suits are. {vos} walks around you once and nods. You still stand up when she comes in."
    },
    right: {
      label: "Keep the army coat.",
      meters: { reputation: "+s", suspicion: "+m" },
      result: "“Fine,” {vos} says. “Be a veteran. Plenty of salesmen were.” The Directorate's file on you, when it opens, begins with the coat."
    }
  },
  {
    id: "intro_soldier_2",
    title: "The First Source",
    kind: "intro",
    tags: ["sources", "east"],
    speaker: "narrator",
    slots: { src: { person: "eastman" }, east: { pool: "east" } },
    background: "bg.wall",
    text: "Your first source is {src}, a corporal on {east} who wants money for a motorbike. You know his kind from the army. Paying cash gets you the tower rota tonight. Making him earn it costs you a week.",
    left: {
      label: "Pay him tonight.",
      meters: { assets: "+s", trust: "-s" },
      set: ["soldier_corporal"],
      result: "{src.first} counts the money twice and gives you the rota on a cigarette paper. He buys the motorbike the next week, which you'll have to talk to him about."
    },
    right: {
      label: "Make him earn it.",
      meters: { trust: "+l", assets: "-s" },
      result: "He brings you a week of rotas, all accurate, and a look that says he knows exactly what you were doing. Then he asks for the money again."
    }
  },

  // ---- The Professor ----
  {
    id: "intro_professor_1",
    title: "Office Hours",
    kind: "intro",
    tags: ["recruiting"],
    speaker: "vos",
    background: "bg.office",
    text: "{vos}, who sat in your seminar twenty years ago, comes to your office hours with a file instead of an essay. The Service wants you to run your students yourself. Saying yes ends your quiet. Saying no ends your usefulness.",
    left: {
      label: "Say yes. Close the door.",
      meters: { reputation: "+s", suspicion: "+s" },
      result: "{vos} smiles and puts the file on your desk. “You gave me a B,” she says. “I've always thought it should have been an A.”"
    },
    right: {
      label: "Ask for time to think.",
      meters: { trust: "+m", reputation: "-s" },
      result: "“Take a week,” {vos} says. You take two. She knew you would, and has already booked your first meeting for the Thursday after."
    }
  },
  {
    id: "intro_professor_2",
    title: "The Essay",
    kind: "intro",
    tags: ["recruiting", "sources"],
    speaker: "narrator",
    slots: { kid: { person: "source" }, east: { pool: "east" } },
    background: "bg.office",
    text: "{kid}, a student with family on {east}, hands in an essay that's either brilliant or a message. Asking {kid.him} about it risks frightening {kid.him} off. Grading it and waiting costs you a term.",
    left: {
      label: "Ask about the essay.",
      meters: { assets: "+s", suspicion: "+s" },
      set: ["prof_student"],
      result: "{kid.first} goes pale, then pink, then asks whether you know anyone who might want to hear more. You do."
    },
    right: {
      label: "Grade it. Wait.",
      meters: { assets: "-m", trust: "+s" },
      result: "You give it top marks and a careful comment in the margin. {kid.first} reads the comment three times and comes to office hours in May."
    }
  },

  // ---- The Defector ----
  {
    id: "intro_defector_1",
    title: "The Fourth Year",
    kind: "intro",
    tags: ["service", "mole"],
    speaker: "ashgrove",
    background: "bg.quay",
    text: "{ashgrove} would like to go over your story once more, for the file. It's the forty-first time. Telling it word for word looks rehearsed. Telling it differently gives him a thread to pull.",
    left: {
      label: "Tell it word for word.",
      meters: { trust: "+s", suspicion: "+s" },
      result: "You tell it exactly as you have forty times. {ashgrove} thanks you and makes a note that says, you later learn, “too exact.”"
    },
    right: {
      label: "Tell it as you remember it.",
      meters: { trust: "-s", reputation: "+l" },
      result: "This time you remember the rain, and a dog. {ashgrove} writes down the dog. He asks about the dog for the next three years."
    }
  },
  {
    id: "intro_defector_2",
    title: "A Letter from Home",
    kind: "intro",
    tags: ["east", "home"],
    speaker: "narrator",
    slots: { east: { pool: "east" } },
    background: "bg.flat",
    text: "A letter arrives from your sister on {east}, the first in four years. It's ordinary: weather, prices, a wedding. Answering it gives the Directorate an address. Ignoring it gives your sister the silence they warned her about.",
    left: {
      label: "Write back.",
      meters: { trust: "-s", reputation: "+s" },
      set: ["defector_letters"],
      result: "You write about weather and prices too. Somewhere in the East someone reads both letters before your sister does, and so does Ashgrove."
    },
    right: {
      label: "Hand it to Security.",
      meters: { trust: "+m", assets: "-s" },
      result: "Security keeps the letter and gives you a photocopy. You read the photocopy until the creases go white."
    }
  },

  // ---- The Illegal ----
  {
    id: "intro_illegal_1",
    title: "Flowers at the Station",
    kind: "intro",
    tags: ["service", "home"],
    speaker: "vos",
    background: "bg.station",
    text: "{vos} meets your train with flowers, because a sister would, and it's the first time in ten years you've seen her face. The Service wants a year of debriefing. Sitting for it costs a year. Asking for work now costs [[their patience|a clean file|some goodwill]].",
    left: {
      label: "Sit for the full year.",
      meters: { trust: "+m", reputation: "-s" },
      result: "Twelve months, four interviewers, one tape recorder. At the end they know your old flat better than you do, and they still have questions."
    },
    right: {
      label: "Ask for a section now.",
      meters: { reputation: "+m", trust: "-s" },
      result: "You get the section, and a deputy who reads everything you sign twice. He's polite about it. Ashgrove chose him."
    }
  },
  {
    id: "intro_illegal_2",
    title: "A Letter for Someone Else",
    kind: "intro",
    tags: ["east", "home"],
    speaker: "narrator",
    slots: { man: { person: "east" }, east: { pool: "east" } },
    background: "bg.office",
    text: "A letter comes from {man}, your old neighbor on {east}, addressed to your other name. {man.he|cap} only wants to know you're well. Answering puts {man.him} at risk. Silence leaves your one friend there wondering.",
    left: {
      label: "Write back, carefully.",
      meters: { assets: "+s", suspicion: "+s" },
      set: ["illegal_old_name"],
      result: "You write three lines in the other name's handwriting, which still comes easier than yours. {man.first} keeps the letter in a kitchen drawer."
    },
    right: {
      label: "Let it go unanswered.",
      meters: { trust: "+s", reputation: "-s" },
      result: "The letter goes into your file. A second one comes at Christmas, shorter. Then nothing comes, which is worse."
    }
  },

  // ---- The Correspondent ----
  {
    id: "intro_correspondent_1",
    title: "Lunch on the Service",
    kind: "intro",
    tags: ["press", "service"],
    speaker: "vos",
    background: "bg.cafe",
    text: "{vos} takes you to lunch, pays, and asks you to go on doing exactly what you do, and to tell her about it afterward. Taking her half salary gives every story you file a second reader. Refusing means she finds [[another reporter|someone hungrier|your rival]].",
    left: {
      label: "Take the half salary.",
      meters: { assets: "+m", reputation: "-s" },
      result: "The first envelope is thinner than your editor's and arrives more reliably. You start writing two versions of everything."
    },
    right: {
      label: "Hold out for a full salary.",
      meters: { reputation: "+s", trust: "-s" },
      result: "{vos} laughs, writes a number on the bill, and pushes it across. It isn't a full salary. It's the bill."
    }
  },
  {
    id: "intro_correspondent_2",
    title: "The Driver's Beer",
    kind: "intro",
    tags: ["press", "sources"],
    speaker: "src",
    slots: { src: { person: "east" }, secret: { pool: "secret" } },
    background: "bg.cafe",
    text: "Over beer, {src}, a minister's driver, tells you about {secret}, not knowing which of your employers is listening. Filing it makes page one. Telling the Service keeps it quiet, and {src.him} out of a cell.",
    left: {
      label: "File the story.",
      meters: { reputation: "+m", suspicion: "+m" },
      set: ["corr_scoop"],
      result: "Page one, top half, with your name under it. {src.first} reads it in the canteen and recognizes a sentence {src.he} said."
    },
    right: {
      label: "Pass it to the Service.",
      meters: { trust: "+m", reputation: "-s" },
      result: "{vos} sends a bottle. Your editor sends a telegram asking why you've filed nothing in a month."
    }
  }
]);
