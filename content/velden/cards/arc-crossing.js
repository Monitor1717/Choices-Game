// Arc: the crossing (DESIGN.md 24.5). Miriam Falk types for the Directorate and wants to come
// over; her brother Jonas guards the river and does not. Keep her in place for her pages, or
// promise to bring her out, then plan for one or for both. Four endings: The Crossing,
// The Night You Did Not Come, The Brother, Safe Across.
// Counter: cx_pages (the months you kept her typing).
Game.pack("velden").cards([

  // ---- The note ----
  {
    id: "cx_the_note",
    title: "A Note Under a Saucer",
    arc: "crossing",
    tags: ["east", "cafe"],
    when: { rank: { min: "case_officer" }, turn: { min: 10 }, flags: { lacks: ["cx_closed"] }, cast: { miriam: { status: "absent" } } },
    weight: 8,
    maxPerRun: 1,
    speaker: "frieda",
    slots: { east: { pool: "east" } },
    background: "bg.cafe",
    text: "{frieda} slides a note under your saucer: {miriam}, a translator on {east}, wants to come over. She has typed the Directorate's [[minutes|cables|letters]] for [[six|nine|eleven]] years. Answering is a promise. Passing her on is safer, and ends it.",
    left: {
      label: "Answer her yourself.",
      meters: { assets: "+m", suspicion: "+s" },
      set: ["cx_open"],
      cast: { miriam: { status: "active", bond: 1 } },
      result: "You leave a chalk mark on a lamppost by the river. Three days later a second mark answers it, smaller and neater than yours."
    },
    right: {
      label: "Pass the note to Vos.",
      meters: { trust: "+s", assets: "-s" },
      set: ["cx_closed"],
      result: "{vos} files the note. In the spring {frieda} hears that a translator on {east} was moved to a desk in the provinces."
    }
  },
  {
    id: "cx_the_pages",
    title: "The First Pages",
    arc: "crossing",
    tags: ["east", "sources"],
    when: { flags: { has: ["cx_open"], lacks: ["cx_inplace", "cx_promise"] }, since: { cx_open: { min: 1 } } },
    weight: 60,
    maxPerRun: 1,
    speaker: "miriam",
    slots: { secret: { pool: "secret" } },
    background: "bg.park",
    text: "{miriam}'s first delivery is [[eight|twelve|twenty]] pages of {secret}, [[perfectly|neatly|nervously]] typed. Keeping her in place brings more pages and more danger to her. Promising to bring her out means a crossing you'll have to plan.",
    left: {
      label: "Keep her in place.",
      meters: { assets: "+m", suspicion: "+s" },
      set: ["cx_inplace"],
      add: { cx_pages: 1 },
      result: "She keeps typing. The pages come every month, and every month her cover note is a little shorter."
    },
    right: {
      label: "Promise to bring her out.",
      meters: { trust: "-s", assets: "+s" },
      set: ["cx_promise"],
      cast: { miriam: { bond: 1 } },
      result: "You write one word: soon. She writes back two: how soon. You don't answer that, because you don't know."
    }
  },
  {
    id: "cx_the_watcher",
    title: "A Man Outside",
    arc: "crossing",
    tags: ["east", "sources"],
    when: { flags: { has: ["cx_inplace"], lacks: ["cx_promise", "cx_lost"] }, since: { cx_inplace: { min: 2 } } },
    weight: 60,
    maxPerRun: 2,
    speaker: "miriam",
    slots: { east: { pool: "east" } },
    background: "bg.street",
    text: "{miriam}'s note says a man in a gray [[hat|coat|car]] has stood outside her building on {east} for [[a week|nine days|a fortnight]]. Bringing her out now is rushed and costly. Keeping her typing gets better pages, and maybe gets her caught.",
    left: {
      label: "Bring her out now.",
      meters: { assets: "-m", suspicion: "+s" },
      set: ["cx_promise"],
      cast: { miriam: { bond: 1 } },
      result: "You start planning in a month a crossing that should take a season. She sends no pages that month, only a list of what she'll carry."
    },
    right: {
      label: "Ask for one more month.",
      meters: { assets: "+m", trust: "-s" },
      add: { cx_pages: 1 },
      cast: { miriam: { bond: -1 } },
      result: "The pages that month are the best she has ever sent. The cover note says only: please."
    }
  },
  {
    id: "cx_the_silence",
    title: "No Pages",
    arc: "crossing",
    tags: ["east", "sources"],
    when: { count: { cx_pages: { min: 3 } }, flags: { lacks: ["cx_promise", "cx_lost"] } },
    weight: 80,
    maxPerRun: 1,
    speaker: "narrator",
    slots: { drop: { pool: "drop" } },
    background: "bg.night",
    text: "No pages this month at {drop}, and no chalk mark. {frieda} hears a translator was taken from her desk [[on a Tuesday|at lunch|in front of everyone]]. Asking {reinholt} for her costs you a favor and a man. Saying nothing costs her.",
    left: {
      label: "Offer a trade for her.",
      meters: { assets: "-m", trust: "-s" },
      set: ["cx_lost"],
      cast: { miriam: { status: "away", remember: "came_for_her" }, reinholt: { bond: 1 } },
      result: "{reinholt} takes a Directorate clerk you were holding and gives you a date, two years off. She'll come over then, he says, if she's still able."
    },
    right: {
      label: "Close the file.",
      meters: { trust: "+s", reputation: "-m" },
      set: ["cx_lost"],
      cast: { miriam: { status: "gone", remember: "left_her" } },
      result: "You close the file and keep the last cover note. It says please. You read it more often than you'd admit."
    }
  },

  // ---- The plan ----
  {
    id: "cx_the_brother",
    title: "Jonas",
    arc: "crossing",
    tags: ["east", "bridges"],
    when: { flags: { has: ["cx_promise"], lacks: ["cx_both", "cx_alone"] }, since: { cx_promise: { min: 1 } } },
    weight: 70,
    maxPerRun: 1,
    speaker: "miriam",
    slots: { crossing: { pool: "crossing" } },
    background: "bg.wall",
    text: "{miriam}'s brother Jonas guards [[the river|a checkpoint|a factory gate]] and won't come. If she crosses, he [[loses his post|is questioned|pays]]. A route for two at {crossing} costs double. A route for one leaves him to answer for her.",
    left: {
      label: "Plan for both of them.",
      meters: { assets: "-m", trust: "-s" },
      set: ["cx_both"],
      result: "You ask for two places. {miriam} writes that Jonas laughed at the idea. Then she writes that he stopped laughing, and asked when."
    },
    right: {
      label: "Plan for her alone.",
      meters: { assets: "-s", trust: "+s" },
      set: ["cx_alone"],
      result: "You plan for one. {miriam} doesn't mention her brother again, which is how you know she thinks of him every day."
    }
  },

  // ---- The night ----
  {
    id: "cx_the_night_alone",
    title: "Crossing Night",
    arc: "crossing",
    tags: ["east", "bridges"],
    when: { rank: { min: "head_of_section" }, flags: { has: ["cx_alone"] }, since: { cx_alone: { min: 2 } } },
    weight: 90,
    maxPerRun: 1,
    speaker: "narrator",
    slots: { crossing: { pool: "crossing" } },
    background: "bg.bridge",
    text: "Crossing night at {crossing}, [[fog|rain|a hard frost]] on the water. {miriam} moves at [[midnight|two|four]]. Going over yourself sees her across, or keeps you there. A courier keeps you safe, and leaves her alone with a stranger.",
    left: {
      label: "Go over yourself.",
      meters: { suspicion: "+m", trust: "+m" },
      end: "the_crossing",
      cast: { miriam: { remember: "came_for_her" } },
      result: "You go over at eleven with a borrowed coat and someone else's papers. You see her at the far end of the tunnel, waving."
    },
    right: {
      label: "Send a courier.",
      meters: { trust: "-m", assets: "-m" },
      end: "the_night_you_did_not_come",
      cast: { miriam: { remember: "left_her" } },
      result: "The courier is young and good. You wait by the telephone until six. It rings at seven, and it's the wrong voice."
    }
  },
  {
    id: "cx_the_night_both",
    title: "Crossing Night",
    arc: "crossing",
    tags: ["east", "bridges"],
    when: { rank: { min: "head_of_section" }, flags: { has: ["cx_both"] }, since: { cx_both: { min: 2 } } },
    weight: 90,
    maxPerRun: 1,
    speaker: "narrator",
    slots: { crossing: { pool: "crossing" } },
    background: "bg.bridge",
    text: "{miriam} reaches {crossing} with Jonas, [[too calm|in uniform|smiling]], [[an hour early|on time|in the rain]]. Taking both across means trusting him with your route. Taking only her leaves him at the wall, and tells him you never trusted him.",
    left: {
      label: "Take them both.",
      meters: { suspicion: "+m", assets: "+m" },
      end: "the_brother",
      result: "Jonas helps her down the bank, very gently. Then he lifts a hand, and every light on the far side comes on at once."
    },
    right: {
      label: "Take only Miriam.",
      meters: { assets: "+l", trust: "-s" },
      end: "safe_across",
      cast: { miriam: { remember: "came_for_her" } },
      result: "You pull her into the boat and push off. Jonas doesn't shout. He watches you go, and then, very calmly, he walks the other way."
    }
  }
]);
