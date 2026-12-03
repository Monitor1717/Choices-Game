// Demotion (DESIGN.md 14.16 and 24.3). Here it is losing the Service's faith: trust or
// reputation at 20 or under for four seasons. One called-in card per rank above Clerk,
// named by that rank's `demote` rule in pack.js: step down, or refuse and pay in the
// meters that are already low. Then two cards that demote directly, and three for a
// career climbing back.
Game.pack("velden").cards([

  // ---- Called in: one per rank ----
  {
    id: "demote_case_officer",
    kind: "demotion",
    title: "Back Downstairs",
    tags: ["service", "registry"],
    speaker: "vos",
    background: "bg.office",
    text: "{vos} has read [[three months|a season|half a year]] of your cables and found nothing to send home. She's giving your sources to a younger officer and wants you back in the registry. Going quietly keeps your file clean. Refusing puts a minder in your meetings.",
    left: {
      label: "Go back to the registry.",
      rank: "down",
      meters: { trust: "+s" },
      result: "Your old desk is where you left it, with someone else's mug on it. The new officer rings you twice the first week, to ask where your sources like to sit."
    },
    right: {
      label: "Ask for one more month.",
      meters: { trust: "-m", reputation: "-s" },
      result: "She gives you the month, and a second officer to sit in on every meeting. The sources notice the second officer before you do."
    }
  },
  {
    id: "demote_head_of_section",
    kind: "demotion",
    title: "A Smaller Desk",
    tags: ["service", "capital"],
    speaker: "vos",
    background: "bg.office",
    text: "{vos} says your section lost [[two sources|three sources|its best source]] this year, and the capital wants a name for it. She would rather the name went on a demotion than on a file. Taking it keeps your file clean. Refusing puts the losses in a file Ashgrove reads.",
    left: {
      label: "Take the smaller desk.",
      rank: "down",
      meters: { trust: "+s" },
      result: "You move your things in one box. The new Head of Section keeps your chair and your ashtray, and consults you loudly at meetings, to be seen consulting."
    },
    right: {
      label: "Make her write the file.",
      meters: { trust: "-m", reputation: "-m", suspicion: "+s" },
      result: "She writes it, four pages, fair and cold. It goes to Ashgrove's office, and Ashgrove's office starts reading your old cables too."
    }
  },
  {
    id: "demote_station_chief",
    kind: "demotion",
    title: "The Visit",
    tags: ["capital", "service"],
    speaker: "haldane",
    background: "bg.office",
    text: "{haldane} visits Velden for the first time in [[two years|a year|eighteen months]] and spends it with your deputies. On the last evening he offers you a section, here, under someone new. Accepting keeps you in Velden. Refusing makes him say why, in public.",
    left: {
      label: "Take the section.",
      rank: "down",
      meters: { trust: "+s" },
      result: "Your successor arrives on the Monday train and is kind to you in a way you'll spend months trying to forgive."
    },
    right: {
      label: "Ask him to put it in writing.",
      meters: { trust: "-m", reputation: "-m" },
      result: "{haldane} never puts anything in writing. He smiles, shakes your hand, and from then on the capital copies your deputies on everything."
    }
  },
  {
    id: "demote_chief",
    kind: "demotion",
    title: "A New Chief by Spring",
    tags: ["capital", "committee"],
    speaker: "committee",
    background: "bg.ministry",
    text: "{committee|cap} has lost faith in the Service, which means it has lost faith in you. It would like a new Chief by spring and offers you Velden station again, which you know better than anyone. Fighting means hearings, [[in public|on the radio|in the papers]].",
    left: {
      label: "Take Velden back.",
      rank: "down",
      meters: { trust: "+s" },
      result: "The new Chief gives a speech about continuity. You take the night train to Velden, and the station staff meet you on the platform, unsure whether to salute."
    },
    right: {
      label: "Fight it in the hearings.",
      meters: { trust: "-m", reputation: "-m", suspicion: "+m" },
      result: "You win the hearings and lose the newspapers. The Directorate reads every transcript and sends Reinholt a promotion."
    }
  },

  // ---- Direct demotions ----
  {
    id: "dem_the_sweep",
    title: "The Sweep",
    tags: ["sources", "east"],
    when: { rank: { min: "head_of_section", max: "station_chief" }, meters: { assets: { max: 30 } } },
    weight: 8,
    maxPerRun: 1,
    speaker: "narrator",
    slots: { man: { person: "officer" }, east: { pool: "east" } },
    background: "bg.night",
    text: "A sweep on {east} takes [[four|five|six]] of your sources in a week. The capital wants a name to put on it. Answering yourself costs your rank. Blaming {man}, who ran them, costs {man.him} a career and you [[your name|your nerve|sleep]].",
    left: {
      label: "Answer for it yourself.",
      rank: "down",
      meters: { trust: "+m", assets: "-s" },
      result: "You sign the report as the officer responsible. {man.first} brings you a bottle on your last day in the office and can't say anything at all."
    },
    right: {
      label: "Blame {man.first}.",
      meters: { reputation: "-m", trust: "+s" },
      result: "{man.first} is posted somewhere with sheep. The rest of your staff work very hard for you after that, and never once ask you to lunch."
    }
  },
  {
    id: "dem_the_wrong_bridge",
    title: "The Wrong Bridge",
    tags: ["bridges", "tradecraft"],
    when: { rank: { min: "case_officer", max: "head_of_section" }, meters: { reputation: { max: 30 } } },
    weight: 8,
    maxPerRun: 1,
    speaker: "narrator",
    slots: { crossing: { pool: "crossing" } },
    background: "bg.bridge",
    text: "You misread a cable and send [[a courier|two officers|a whole team]] to {crossing} while the source waits at the other bridge until dawn. Owning the mistake costs you a rank. Fixing the record costs you [[a clerk's job|your conscience|a friend]].",
    left: {
      label: "Own the mistake.",
      rank: "down",
      meters: { trust: "+m", reputation: "-s" },
      result: "You put it in writing, every hour of it. The source never comes to a bridge again, but the Service decides you can be believed."
    },
    right: {
      label: "Fix the record.",
      meters: { trust: "-m", suspicion: "+s" },
      result: "The cable is retyped with the right bridge on it. The courier is told to be more careful. The courier knows."
    }
  },

  // ---- After a demotion ----
  {
    id: "dem_after_the_successor",
    title: "Your Old Sources",
    tags: ["sources", "service"],
    when: { flags: { has: ["demoted"] } },
    maxPerRun: 1,
    speaker: "narrator",
    slots: { man: { person: "officer" }, spot: { pool: "spot" } },
    background: "bg.cafe",
    text: "{man} has your old sources now, and asks you at {spot} which of them [[drinks|lies|is frightened]]. Helping {man.him} keeps your sources alive. It also gives {man.him} the credit for [[every film|every cable|all of it]] they bring.",
    left: {
      label: "Tell {man.him} everything.",
      meters: { assets: "+s", reputation: "-m" },
      result: "You talk for two hours, and {man.first} fills a notebook. Your sources do well. {man.first} does better."
    },
    right: {
      label: "Let {man.him} learn.",
      meters: { reputation: "+s", assets: "-s" },
      result: "{man.first} learns, the slow way. One of your old sources stops coming to meetings, and you know which one, and why."
    }
  },
  {
    id: "dem_after_frieda",
    title: "On the House",
    tags: ["cafe", "sources"],
    when: { flags: { has: ["demoted"] }, cast: { frieda: { status: "active" } } },
    maxPerRun: 1,
    speaker: "frieda",
    background: "bg.cafe",
    text: "{frieda} brings your coffee without being asked and says she heard. A café that faces the wall [[hears a lot|sees everything|knows who's next]], she says, and she'd tell you some of it. Listening puts you in her debt. Not listening leaves you guessing.",
    left: {
      label: "Listen.",
      meters: { assets: "+m", suspicion: "+s" },
      cast: { frieda: { bond: 1 } },
      result: "She tells you which of the Directorate's men takes sugar and which one has stopped. It's worth more than a month of cables."
    },
    right: {
      label: "Thank her and pay.",
      meters: { assets: "-s", trust: "+s" },
      result: "You leave the money on the saucer. {frieda} leaves it there until you've gone, then puts it in the jar for the waiters."
    }
  },
  {
    id: "dem_after_the_climb",
    title: "Still Here",
    tags: ["service", "capital"],
    when: { flags: { has: ["demoted"] }, turn: { min: 6 } },
    maxPerRun: 1,
    speaker: "vos",
    slots: { west: { pool: "west" } },
    background: "bg.quay",
    text: "{vos} walks with you along {west} and says the capital has stopped asking about you, which is [[a start|the first step|something]]. She can put your name forward again in a year, if the year is quiet. Quiet means no risks, and [[no sources|no credit|no story]] either.",
    left: {
      label: "Keep it quiet.",
      meters: { suspicion: "-m", reputation: "-s" },
      result: "You keep your head down for a year. It is the dullest year of your life, and the capital reads every page of it with approval."
    },
    right: {
      label: "Take a risk anyway.",
      meters: { reputation: "+m", suspicion: "+m" },
      result: "You run one meeting nobody approved. It's a very good meeting. {vos} reads the cable and doesn't put your name forward."
    }
  }
]);
