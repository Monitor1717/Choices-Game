// Demotion (DESIGN.md 14.16). One called-in card per rank above Associate, named by
// that rank's `demote` rule in pack.js: step down, or refuse and pay in the meters
// that are already low. Then a few cards that demote directly where the story earns
// it, and cards for a career that has gone down a rank and is climbing again.
Game.pack("mafia").cards([

  // ---- Called in: one per rank ----
  {
    id: "demote_soldier",
    kind: "demotion",
    title: "The Books Close",
    tags: ["rituals", "crew"],
    speaker: "crumbs",
    background: "bg.bakery",
    text: "{crumbs} says the books can close on a name as well as open. Nobody in the crew will stand next to you at the bakery. The Deacon wants your button back, quietly, before somebody takes it loudly.",
    left: {
      label: "Give the button back.",
      rank: "down",
      meters: { loyalty: "+s" },
      result: "You hand {crumbs} the button. He puts it in a drawer with others. You're an associate again, and the bakery coffee tastes the same."
    },
    right: {
      label: "Refuse to give up the button.",
      meters: { respect: "-m", loyalty: "-m" },
      result: "You keep the button, and everyone keeps their distance. {crumbs} says he tried. He says it to the Deacon, not to you."
    }
  },
  {
    id: "demote_capo",
    kind: "demotion",
    title: "Someone Else's Crew",
    tags: ["rituals", "crew"],
    speaker: "deacon",
    background: "bg.linen",
    text: "{deacon|cap} says the Gantry Street crew isn't listening to you anymore, and a crew that doesn't listen is a crew that talks. He has a man in mind for it. He wants you to hand it over yourself.",
    left: {
      label: "Hand over the crew.",
      rank: "down",
      meters: { loyalty: "+s" },
      result: "You hand the crew to a man from Ferry Street and shake his hand in front of them. You report to him now. He's very polite about it."
    },
    right: {
      label: "Refuse, keep the crew.",
      meters: { respect: "-m", loyalty: "-m" },
      result: "You keep the crew. {deacon|cap} lets you. Half the crew starts taking orders from somebody else, and nobody tells you which half."
    }
  },
  {
    id: "demote_underboss",
    kind: "demotion",
    title: "The Right Hand Moves",
    tags: ["rituals", "orders"],
    speaker: "deacon",
    background: "bg.linen",
    text: "{deacon|cap} says the captains have stopped bringing things to you. They bring them to him, around you. He says a right hand that the captains walk around isn't a right hand. He has your old crew ready.",
    left: {
      label: "Take back a crew.",
      rank: "down",
      meters: { respect: "-s" },
      result: "You move out of the office next to the Deacon's and back to Gantry Street. The captains say congratulations on the new crew. Nobody laughs."
    },
    right: {
      label: "Refuse, keep the office.",
      meters: { respect: "-m", loyalty: "-m" },
      result: "You keep the office and the title. The captains keep walking around you. {deacon|cap} keeps a second chair by his desk now."
    }
  },
  {
    id: "demote_boss",
    kind: "demotion",
    title: "The Table Decides",
    tags: ["rituals", "rivals"],
    speaker: "table",
    background: "bg.booth",
    text: "{table|cap} meets without you, which has never happened before, and then sends for you. The family isn't following you, they say. Step back to the right hand, or the Table chooses for the family.",
    left: {
      label: "Give up the chair.",
      rank: "down",
      meters: { loyalty: "+s" },
      result: "You give up the chair at a dinner nobody will talk about. You sit at the new boss's right hand. He asks your advice in front of everyone."
    },
    right: {
      label: "Refuse, keep the chair.",
      meters: { respect: "-m", loyalty: "-m" },
      result: "You keep the chair. {table|cap} lets you keep it, for now. Men from three families start counting your friends."
    }
  },

  // ---- Direct demotions: where the story earns it ----
  {
    id: "dem_the_wrong_house",
    title: "The Wrong House",
    tags: ["orders", "law"],
    when: { rank: { min: "soldier", max: "capo" } },
    weight: 8, cooldown: 200,
    speaker: "deacon",
    slots: { day: { pool: "day" } },
    background: "bg.linen",
    text: "The piece of work went to the wrong house: same street, same [[color door|porch|green door]], a retired [[fireman|mailman|teacher]] inside. It's in [[every paper|every paper in town]] by {day}. {deacon|cap} wants someone to answer for it, and it was your job.",
    left: {
      label: "Take the blame and the demotion.",
      rank: "down",
      meters: { loyalty: "+s", respect: "-m" },
      result: "You take it, all of it, and lose a rank for it. {deacon|cap} says it was the right thing. He says it once, which is once more than he usually does."
    },
    right: {
      label: "Blame the driver.",
      meters: { respect: "-s", loyalty: "-s", heat: "+s" },
      result: "The driver disappears for a while, and then for good. You keep your rank. The crew rides with you now very carefully."
    }
  },
  {
    id: "dem_the_wrong_side",
    title: "The Wrong Side",
    tags: ["rivals", "orders"],
    when: { rank: { min: "capo", max: "underboss" }, cast: { tramontana: { status: "active" } } },
    weight: 8, cooldown: 200,
    speaker: "deacon",
    slots: { day: { pool: "day" } },
    background: "bg.linen",
    text: "You [[backed|sided with|stood with]] {tramontana} in the dispute over the [[fish market|car lot|bakery]], and the Table ruled the other way on {day}. {deacon|cap} says a man who picks the wrong side in public can't keep a seat [[that high|that close to him]].",
    left: {
      label: "Defend your choice.",
      meters: { respect: "+s", loyalty: "-m" },
      result: "You stand by it. {deacon|cap} says nothing at all, which is how you know. Your name isn't mentioned at the next three dinners."
    },
    right: {
      label: "Apologize to the Deacon.",
      rank: "down",
      meters: { loyalty: "+s", respect: "-m" },
      result: "You kiss the ring in front of the captains and take one step down. {tramontana} sends no flowers. {deacon|cap} sends a bottle."
    }
  },
  {
    id: "dem_the_long_year",
    title: "A Year with Bernie",
    tags: ["home", "rituals"],
    when: { rank: { min: "boss" }, cast: { bernie: { status: "active" } } },
    weight: 10, cooldown: 200,
    speaker: "bernie",
    slots: { day: { pool: "day" } },
    background: "bg.home",
    text: "The doctor at Saint Agnes gives {bernie} [[a year|a year or two|eighteen months]], maybe more if it's a quiet one. The chair is [[not quiet|never quiet]]. Your right hand could hold it while you sit at home [[and hold something else|instead|on {day}s]].",
    left: {
      label: "Step down for the year.",
      rank: "down",
      meters: { loyalty: "+m" },
      result: "You hand the chair to your right hand and take his seat beside it. You spend the afternoons at home. It's a quiet year, mostly."
    },
    right: {
      label: "Stay in the chair.",
      meters: { respect: "+s", loyalty: "-m" },
      result: "You stay in the chair and come home late. {bernie} says it's fine, the way people say it when it isn't."
    }
  },

  // ---- After a demotion ----
  {
    id: "dem_after_the_first_name",
    title: "First Names",
    tags: ["crew", "rituals"],
    when: { flags: { has: ["demoted"] } },
    weight: 18, cooldown: 200,
    speaker: "narrator",
    slots: { old: { person: "wiseguy" } },
    background: "bg.bakery",
    text: "{old}, who used to wait for you to sit first, calls you by your first name now, loudly, at the bakery counter. He waits to see what you do about it. So does everyone holding a coffee.",
    left: {
      label: "Take him outside.",
      meters: { respect: "+s", heat: "+s" },
      result: "You correct him, outside, next to the dumpsters. He waits for you to sit again. He also tells people you're sore about it."
    },
    right: {
      label: "Let him say it.",
      meters: { loyalty: "+s", respect: "-s" },
      result: "You let it go. {old.first} looks almost disappointed. By next week the whole counter calls you by your first name."
    }
  },
  {
    id: "dem_after_renzo",
    title: "One Drink",
    tags: ["crew", "home"],
    when: { flags: { has: ["demoted"] }, cast: { renzo: { status: "active" } } },
    weight: 18, cooldown: 200,
    speaker: "renzo",
    slots: { bar: { pool: "bar" } },
    background: "bg.bar",
    text: "{renzo} buys you one drink at {bar} and doesn't say anything about the rank. He talks about the old days on [[Kiln Street|Gantry Street|the docks]] instead, when neither of you had anything to lose.",
    left: {
      label: "Ask Renzo what went wrong.",
      meters: { respect: "+s", loyalty: "-s" },
      result: "{renzo} says it: you got lazy, you got proud, and you can get it back. He pays for the drink. It's the most useful thing anyone tells you."
    },
    right: {
      label: "Talk about the old days.",
      meters: { loyalty: "+s", cash: "-s" },
      result: "One drink becomes four. You both laugh about the time the car wouldn't start. For an hour the rank is nobody's business."
    }
  },
  {
    id: "dem_after_the_deacon",
    title: "Watched",
    tags: ["orders", "rituals"],
    when: { flags: { has: ["demoted"] } },
    weight: 18, cooldown: 200,
    speaker: "deacon",
    slots: { day: { pool: "day" } },
    background: "bg.linen",
    text: "{deacon|cap} gives you a small job on {day}, beneath you once, and stands at the [[window|door|top of the stairs]] while you do it. He wants to [[see|find out|know]] whether the step down took the fight out of you, or [[put it back|put more in]].",
    left: {
      label: "Do it fast.",
      meters: { respect: "+s", loyalty: "-s" },
      result: "You do it quickly and walk past without looking up. {deacon|cap} says you haven't changed. He doesn't say which way he means it."
    },
    right: {
      label: "Do it perfectly.",
      meters: { loyalty: "+m", cash: "-s" },
      result: "You do the small job as if it were the biggest one in the city. {deacon|cap} goes back inside before you finish. That's a good sign."
    }
  },
  {
    id: "dem_after_the_kid",
    title: "Outranked",
    tags: ["crew", "orders"],
    when: { flags: { has: ["demoted"] } },
    weight: 18, cooldown: 200,
    speaker: "kid",
    slots: { kid: { person: "kid" } },
    background: "bg.street",
    text: "{kid}, who ran coffee for you three years ago, outranks you now. He gives you an order on the sidewalk, and it's a good order. He looks like he wants to apologize for it.",
    left: {
      label: "Do it your own way.",
      meters: { respect: "+s", loyalty: "-s" },
      result: "You do it your way, which works better. {kid.first} takes the credit upstairs. You let him. You also remember."
    },
    right: {
      label: "Follow the order.",
      meters: { loyalty: "+s", respect: "-s" },
      result: "You follow it to the letter. {kid.first} thanks you afterward, quietly. He asks your advice twice that month, also quietly."
    }
  },
  {
    id: "dem_after_the_office",
    title: "The Old Office",
    tags: ["home", "crew"],
    when: { flags: { has: ["demoted"] } },
    weight: 18, cooldown: 200,
    speaker: "narrator",
    slots: { day: { pool: "day" } },
    background: "bg.office",
    text: "Your old office has someone else's [[calendar|photographs|girlie calendar]] on the wall and someone else's [[coffee cup|ashtray|reading glasses]] on the desk. Your [[chair|old chair]] is still there. It squeaks the way it always did, for somebody new. It's {day}.",
    left: {
      label: "Take your chair back.",
      meters: { respect: "+s", loyalty: "-s" },
      result: "You carry the squeaky chair down the hall to your new desk. The new man in your old office says nothing. The whole floor hears it squeak."
    },
    right: {
      label: "Walk past it.",
      meters: { loyalty: "+s", respect: "-s" },
      result: "You walk past without slowing down. Nobody sees you look. You looked."
    }
  },
  {
    id: "dem_after_handshakes",
    title: "Condolences",
    tags: ["rivals", "disputes"],
    when: { flags: { has: ["demoted"] }, cast: { tramontana: { status: "active" } } },
    weight: 18, cooldown: 200,
    speaker: "tramontana",
    slots: { day: { pool: "day" } },
    background: "bg.docks",
    text: "{tramontana} finds you on the [[pier|fish market steps|ferry dock]] on {day} and offers [[condolences|sympathy]] on your career, with all of his teeth. Then he [[offers|quietly offers]] you work across the [[bridge|river]], at the rank you used to have.",
    left: {
      label: "Ask what it pays.",
      meters: { cash: "+s", loyalty: "-m" },
      result: "You only ask. {tramontana} tells you, and then tells everyone you asked. The question follows you back across town."
    },
    right: {
      label: "Laugh it off.",
      meters: { loyalty: "+s", respect: "-s" },
      result: "You laugh, and he laughs, and nobody means it. You tell {deacon} about the offer before somebody else does."
    }
  },
  {
    id: "dem_after_okoro",
    title: "An Opening",
    tags: ["law", "rivals"],
    when: { flags: { has: ["demoted"] }, cast: { okoro: { status: "active" } } },
    weight: 18, cooldown: 200,
    speaker: "okoro",
    slots: { day: { pool: "day" } },
    background: "bg.street",
    text: "{okoro} [[falls into step|falls in]] beside you on [[Kiln Street|Cable Street|Mercer Street]] on {day}. She heard about your step down. People who get stepped on, she says, [[sometimes|often]] want to step back. She has a [[card|business card]] with a phone number on it.",
    left: {
      label: "Take the card.",
      meters: { heat: "-s", loyalty: "-m" },
      result: "You take the card and drop it in the first trash can. Somebody across the street saw you take it. Nobody saw the trash can."
    },
    right: {
      label: "Walk faster.",
      meters: { loyalty: "+s", heat: "+s" },
      result: "You walk faster. {okoro} lets you go and puts the card back in her pocket. She looks like a woman who keeps cards a long time."
    }
  },
  {
    id: "dem_after_the_climb",
    title: "Climbing Again",
    tags: ["orders", "scores"],
    when: { flags: { has: ["demoted"] } },
    weight: 18, cooldown: 200,
    speaker: "narrator",
    slots: { day: { pool: "day" } },
    background: "bg.night",
    text: "A truck of [[cigarettes|televisions|razor blades]], [[unguarded|unlocked|keys in it]], on the Route 9 lot {day} night. It's the kind of job you'd have handed to a kid, once. Tonight it's the kind of job that gets a name [[said upstairs|noticed upstairs]].",
    left: {
      label: "Take the truck.",
      meters: { respect: "+m", heat: "+m" },
      result: "You drive the truck yourself, at two in the morning, with the lights off. By noon the story is upstairs. So is your name."
    },
    right: {
      label: "Leave it for the kids.",
      meters: { heat: "-s", respect: "-s" },
      result: "You leave the truck. A kid takes it, and his name goes upstairs instead. You're home before midnight, which is something."
    }
  }
]);
