// Core cards for the middle of the ladder: Head of Section and Station Chief.
// Officers to manage, networks to feed, and the capital on the telephone.
Game.pack("velden").cards([

  {
    id: "mid_the_young_officer",
    title: "The Young Officer",
    tags: ["service", "orders"],
    when: { rank: { min: "head_of_section", max: "station_chief" } },
    speaker: "officer",
    slots: { officer: { person: "officer" }, spot: { pool: "spot" } },
    background: "bg.quay",
    text: "{officer}, your newest officer, wants to recruit a Directorate [[major|colonel|captain]] who [[drinks|gambles|is in debt]]. Approving puts {officer.first} at {spot} with a professional. Refusing teaches {officer.him} to stop asking.",
    left: {
      label: "Approve the approach.",
      meters: { assets: "+l", suspicion: "+s" },
      result: "{officer.first} makes the pitch over brandy. The target promises to consider it, and on the way home he thinks about it out loud, to his own people."
    },
    right: {
      label: "Turn it down. Too soon.",
      meters: { suspicion: "-m", reputation: "-m" },
      result: "{officer.first} takes it well, in the way young officers take things well. The target is recruited by somebody else's section the next spring."
    }
  },
  {
    id: "mid_the_budget",
    title: "The Budget",
    tags: ["capital", "money"],
    when: { rank: { min: "head_of_section", max: "station_chief" } },
    speaker: "narrator",
    slots: { west: { pool: "west" } },
    background: "bg.ministry",
    text: "The capital wants the station's budget cut by [[a fifth|a quarter|a tenth]] before [[the new year|spring|the summer]]. Cutting sources saves the money and loses the product. Cutting officers, and the flat on {west}, leaves too few to run them.",
    left: {
      label: "Cut the weakest sources.",
      add: { style_greedy: 1 },
      meters: { assets: "-m", trust: "+s" },
      result: "You stop paying nine sources. Two of them were worth keeping, it turns out. One of them was the Directorate's, it also turns out."
    },
    right: {
      label: "Cut officers instead.",
      meters: { reputation: "-m", suspicion: "+s" },
      result: "Three officers go home. The ones who stay run eight sources each, sleep four hours a night, and start taking shortcuts."
    }
  },
  {
    id: "mid_the_cable",
    title: "The Cable",
    tags: ["capital", "service"],
    when: { rank: { min: "head_of_section", max: "station_chief" } },
    speaker: "haldane",
    slots: { east: { pool: "east" } },
    background: "bg.quay",
    text: "{haldane} wants a report by [[Friday|Monday|tomorrow]] on whether the Directorate is moving [[troops|tanks|missiles]] near {east}. Your sources disagree. Yes is what the capital wants to hear, and could be wrong. Not knowing is honest, and sounds it.",
    left: {
      label: "Tell him yes.",
      meters: { reputation: "+s", trust: "-m", suspicion: "-s" },
      result: "The capital is delighted. Ministers quote your cable in a speech. Two months later the movements turn out to be a harvest."
    },
    right: {
      label: "Tell him you don't know.",
      meters: { trust: "+m", reputation: "-m" },
      result: "{haldane} replies with one word: “Noted.” It's the coldest word in the Service, and it's also, in the spring, correct."
    }
  },
  {
    id: "mid_the_defector_in_the_lobby",
    title: "In the Lobby",
    tags: ["defectors", "east"],
    when: { rank: { min: "head_of_section", max: "station_chief" } },
    speaker: "defector",
    slots: { defector: { person: "east" }, crossing: { pool: "crossing" } },
    background: "bg.quay",
    text: "{defector}, a Directorate [[cipher clerk|driver|typist]], came over at {crossing} and is in the lobby with a [[suitcase|briefcase|birdcage]]. Taking {defector.him} in means a war with the Directorate. Sending {defector.him} back means whatever happens to those who try.",
    left: {
      label: "Take the defector in.",
      meters: { assets: "+m", suspicion: "+m", reputation: "+s" },
      result: "{defector.first} gives you the cipher room's floor plan and three names. The Directorate closes the crossing for a week, in protest, and in fury."
    },
    right: {
      label: "Send the defector back.",
      meters: { suspicion: "-l", trust: "-s", reputation: "-s" },
      result: "{defector.first} walks back out, luggage and all. You never hear the name again. Your officers hear what you did, and remember."
    }
  },
  {
    id: "mid_the_mole_list",
    title: "The List",
    tags: ["mole", "service"],
    when: { rank: { min: "head_of_section", max: "station_chief" } },
    speaker: "ashgrove",
    slots: { secret: { pool: "secret" } },
    background: "bg.quay",
    text: "{ashgrove} asks you for a list of everyone in the station who has seen {secret} in the [[East Section|cipher room|registry]]. Writing it puts your friends in a counterintelligence file. Refusing puts you there instead.",
    left: {
      label: "Write the list.",
      meters: { trust: "+m", assets: "-s" },
      cast: { ashgrove: { bond: 1 } },
      result: "You write fourteen names, including your own, because he'd notice. Three of the fourteen stop speaking to you by Christmas."
    },
    right: {
      label: "Refuse to name anyone.",
      meters: { reputation: "+s", trust: "-s", suspicion: "-s" },
      cast: { ashgrove: { bond: -1 } },
      result: "{ashgrove} smiles and says he quite understands. A week later your office safe has been opened and closed again, very neatly."
    }
  },
  {
    id: "mid_the_safe_house_fire",
    title: "Smoke",
    tags: ["safehouse", "police"],
    when: { rank: { min: "head_of_section", max: "station_chief" } },
    speaker: "narrator",
    slots: { west: { pool: "west" } },
    background: "bg.night",
    text: "A safe house on {west} catches fire with the station's [[radio set|camera kit|codebooks]] in the attic, and the fire brigade is [[on the stairs|on the way|outside]]. Sending a man in for the set risks a man. Letting it burn puts the remains in a police report.",
    left: {
      label: "Send someone for the set.",
      meters: { suspicion: "-m", trust: "-m" },
      result: "Your officer comes out with the set and a burned hand. He doesn't complain. He does put in for a transfer, the next week."
    },
    right: {
      label: "Let it burn. Call Kovac.",
      meters: { suspicion: "+m", reputation: "-m" },
      result: "{kovac} arrives with the fire brigade and stands looking at the attic for a while. “A radio,” he says, “for a ham enthusiast.” He writes that down."
    }
  },
  {
    id: "mid_the_exchange",
    title: "The Exchange",
    tags: ["east", "bridges"],
    when: { rank: { min: "head_of_section", max: "station_chief" } },
    speaker: "reinholt",
    slots: { crossing: { pool: "crossing" } },
    background: "bg.bridge",
    text: "{reinholt} offers to trade a Service officer held in the East for a Directorate man the West caught [[last year|in the spring|two winters ago]]. The trade, at {crossing}, gets your officer home. It also gives {reinholt} back the [[best|bravest|oldest]] agent he ever ran.",
    left: {
      label: "Hold out for more.",
      meters: { reputation: "+s", trust: "-m" },
      cast: { reinholt: { bond: -1 } },
      result: "You ask for two more names. {reinholt} gives you one, after a winter. Your officer comes home in spring, thinner, and doesn't thank you."
    },
    right: {
      label: "Make the trade.",
      meters: { trust: "+l", assets: "-m" },
      cast: { reinholt: { bond: 1 } },
      result: "The two men cross the bridge at dawn, ten meters apart, and neither looks across. Your officer weeps in the car. {reinholt} raises a hand from his side."
    }
  },
  {
    id: "mid_the_typing_pool",
    title: "The Typing Pool",
    tags: ["service", "mole"],
    when: { rank: { min: "head_of_section", max: "station_chief" } },
    speaker: "narrator",
    slots: { typist: { person: "officer" }, west: { pool: "west" } },
    background: "bg.office",
    text: "{typist} in the typing pool has a [[boyfriend|fiancé|friend]] nobody has met and a new [[coat|car|watch]] nobody on {west} could afford. Having {typist.him} watched costs you the pool's goodwill. Leaving it means your cables pass through those hands.",
    left: {
      label: "Have the typist watched.",
      meters: { suspicion: "-m", trust: "-s" },
      result: "The mystery man turns out to be a married dentist. The gift was his. The whole pool knows you had {typist.first} followed by Monday."
    },
    right: {
      label: "Trust the pool.",
      meters: { trust: "+m", suspicion: "+m" },
      result: "Nothing happens. Then, in the spring, a cable you dictated is quoted back to you, word for word, by a man from the Directorate."
    }
  },
  {
    id: "mid_the_minister_visits",
    title: "The Visit",
    tags: ["capital", "orders"],
    when: { rank: { min: "head_of_section", max: "station_chief" } },
    speaker: "committee",
    slots: { spot: { pool: "spot" } },
    background: "bg.wall",
    text: "A minister from {committee} wants to see the wall, and meet a source at {spot}, on [[Tuesday|Friday|Sunday]]. Showing him a real source risks the source. A fake one risks him finding out, and ministers [[always|eventually|usually]] find out.",
    left: {
      label: "Show him a real source.",
      meters: { reputation: "+s", assets: "-s" },
      result: "The minister shakes the source's hand and asks very loud questions. The source is reassigned in the East within the month, to a farm."
    },
    right: {
      label: "Show him an actor.",
      meters: { trust: "-m", reputation: "+m", suspicion: "-s" },
      result: "Your actor is magnificent. The minister is thrilled. Three years later he describes the meeting in his memoirs, with your name in it."
    }
  },
  {
    id: "mid_the_photographs",
    title: "The Photographs",
    tags: ["mole", "east"],
    when: { rank: { min: "head_of_section", max: "station_chief" } },
    speaker: "narrator",
    slots: { officer: { person: "officer" }, spot: { pool: "spot" } },
    background: "bg.office",
    text: "A source sends [[photographs|three photographs|a contact sheet]] of {officer}, your officer, meeting a Directorate man at {spot}. Confronting {officer.him} [[warns|tips off|alerts]] {officer.him} if it's true. Watching costs months, and all {officer.he} touches.",
    left: {
      label: "Watch and wait.",
      meters: { suspicion: "+s", reputation: "+l" },
      result: "You watch for four months. {officer.first} does nothing wrong at all, which is either innocence or very good training."
    },
    right: {
      label: "Confront the officer.",
      meters: { trust: "+s", assets: "-m", reputation: "-s" },
      result: "{officer.first} says {officer.he} was recruiting the man, and has notes to prove it. The notes are dated after the pictures were taken."
    }
  },
  {
    id: "mid_the_car_bomb",
    title: "Under the Car",
    tags: ["east", "tradecraft"],
    when: { rank: { min: "head_of_section", max: "station_chief" } },
    speaker: "narrator",
    slots: { west: { pool: "west" } },
    background: "bg.street",
    text: "Your driver finds a [[package|tin|parcel]] taped under your car on {west}, with [[wires|a battery|a clock]]. It's a bomb, or a message, or a test. Calling the police makes it public. Handling it inside the station risks the people handling it.",
    left: {
      label: "Call Kovac.",
      meters: { suspicion: "+s", trust: "+m" },
      result: "{kovac}'s men cordon off the street for six hours. It holds a radio beacon and a postcard of the cathedral. The papers run a photograph."
    },
    right: {
      label: "Have the station deal with it.",
      meters: { suspicion: "-m", trust: "-m" },
      result: "A technician spends an hour on his back under the car and comes out pale, with a beacon. Nobody outside the station hears. Everyone inside does."
    }
  },
  {
    id: "mid_the_old_source",
    title: "Thirty Years",
    tags: ["sources", "money"],
    when: { rank: { min: "head_of_section", max: "station_chief" } },
    speaker: "narrator",
    slots: { src: { person: "source" }, sum: { pool: "sum", tags: ["big"] } },
    background: "bg.flat",
    text: "{src} has worked for the Service for [[thirty|twenty-five|twenty]] years and wants to retire West with {sum}. Paying gives every source hope. Refusing saves the money and tells them what [[loyalty|those years|a life]] is worth.",
    left: {
      label: "Bring the old source out.",
      add: { style_generous: 1 },
      meters: { assets: "-s", trust: "+s", reputation: "+s" },
      result: "{src.first} crosses in the boot of a diplomatic car, cramped and furious and happy. Every New Year a card arrives from {src.him}, unsigned."
    },
    right: {
      label: "Keep the source in place.",
      meters: { assets: "+s", trust: "-m", suspicion: "-s" },
      result: "{src.first} keeps working, more slowly, with less care. You both know why. Neither of you says so, at a single meeting."
    }
  },
  {
    id: "mid_the_cousins",
    title: "The Allies",
    tags: ["capital", "allies"],
    when: { rank: { min: "head_of_section", max: "station_chief" } },
    speaker: "narrator",
    slots: { ally: { person: "officer" }, secret: { pool: "secret" } },
    background: "bg.cafe",
    text: "{ally}, of an allied service with a [[bigger|richer|newer]] budget, offers to share a source who brings {secret}, if you share yours. Sharing doubles what you know. It also doubles the people who could lose it.",
    left: {
      label: "Share the sources.",
      meters: { assets: "+l", suspicion: "+s" },
      result: "Their source is excellent. Yours, three months later, is arrested. Their service sends sympathy and a very short report."
    },
    right: {
      label: "Keep yours to yourself.",
      meters: { reputation: "-m", trust: "+s", suspicion: "-s" },
      result: "{ally.first} says the allies will remember this. They do. The next time you need a favor from them, the line is busy for a month."
    }
  },
  {
    id: "mid_the_honey",
    title: "The Introduction",
    tags: ["east", "recruiting"],
    when: { rank: { min: "head_of_section", max: "station_chief" } },
    speaker: "narrator",
    slots: { target: { person: "east" }, east: { pool: "east" } },
    background: "bg.night",
    text: "A Directorate officer, {target}, is lonely, posted to {east}, and has a weakness for [[cards|chess|horses]]. A friend could be arranged at the [[card table|club|track]]. It would work, and cost trust at home. Leaving {target.him} costs a source.",
    left: {
      label: "Arrange the friend.",
      meters: { assets: "+m", trust: "-m" },
      add: { style_hardball: 1 },
      result: "It takes four months. {target.first} becomes a source, and a nervous one, and never once meets your eye."
    },
    right: {
      label: "Leave the officer alone.",
      meters: { assets: "-m", suspicion: "-s", trust: "+s" },
      result: "{target.first} goes home on leave in the spring, still lonely, and is promoted, and is the Directorate's problem for a while longer."
    }
  }
]);
