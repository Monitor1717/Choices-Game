// Short cards that allow twists (DESIGN.md 20.3). Each keeps its own text to 160
// characters so a twist line fits after it, and puts the careful choice on the
// left and the bold choice on the right.
Game.pack("velden").cards([

  // ---- tradecraft ----
  {
    id: "short_the_fogged_film",
    title: "Fogged",
    tags: ["tradecraft", "sources"],
    twists: true,
    weight: 8,
    speaker: "narrator",
    slots: { drop: { pool: "drop" } },
    background: "bg.office",
    text: "Film from {drop} comes back [[fogged|spotted|streaked]]: [[four|six|nine]] frames read. Sending those looks thin. A reshoot puts the source back at risk.",
    left: {
      label: "Send the frames you have.",
      add: { style_quiet: 1 },
      meters: { reputation: "-m", suspicion: "-s" },
      result: "The capital calls it a promising start, which is what the capital calls things it has stopped reading."
    },
    right: {
      label: "Ask the source to reshoot.",
      meters: { assets: "+m", suspicion: "+s" },
      result: "The new roll is perfect. The source took it at lunch, at his desk, with the door open, and tells you so twice."
    }
  },
  {
    id: "short_the_lamppost",
    title: "Two Marks",
    tags: ["tradecraft", "east"],
    twists: true,
    when: { rank: { max: "head_of_section" } },
    weight: 8,
    speaker: "narrator",
    slots: { east: { pool: "east" } },
    background: "bg.street",
    text: "Two chalk marks on {east}, one [[yours|blue|fresh]], one you've [[never seen|not made|no code for]]. Leaving them costs a meeting. Crossing over to read them risks a watcher.",
    left: {
      label: "Leave the marks alone.",
      add: { style_quiet: 1 },
      meters: { assets: "-s", suspicion: "-s" },
      result: "You walk past without slowing. The meeting doesn't happen. Next week both marks are washed off, and nobody explains."
    },
    right: {
      label: "Cross over and read them.",
      meters: { assets: "+m", suspicion: "+s" },
      result: "The second mark is a reply from a source you thought was dead. A man at the tram stop writes something down."
    }
  },
  {
    id: "short_the_wrong_umbrella",
    title: "The Umbrella",
    tags: ["tradecraft", "cafe"],
    twists: true,
    weight: 8,
    speaker: "narrator",
    slots: { spot: { pool: "spot" } },
    background: "bg.cafe",
    text: "The signal at {spot} is a [[red|green|striped]] umbrella. Two people have one, [[today|in the rain|at noon]]. Leaving wastes the meeting. Guessing risks a stranger.",
    left: {
      label: "Walk away and try next week.",
      meters: { assets: "-s", reputation: "-s" },
      result: "You leave. The real source waits an hour and decides you've lost your nerve, and says so in the next note."
    },
    right: {
      label: "Pick one and sit down.",
      add: { style_hardball: 1 },
      meters: { assets: "+m", suspicion: "+m" },
      result: "You guess right. The other umbrella belongs to a dentist, who watches you with great interest until you leave."
    }
  },
  {
    id: "short_the_numbers",
    title: "Numbers",
    tags: ["tradecraft", "radio"],
    twists: true,
    when: { rank: { min: "case_officer" } },
    weight: 8,
    speaker: "narrator",
    slots: { secret: { pool: "secret" } },
    background: "bg.night",
    text: "A numbers station reads your group at [[two|three|four]] a.m., [[twice|slowly|out of order]]: {secret} is coming. Radio is fast and loud. The post is slow.",
    left: {
      label: "Answer by the post.",
      meters: { assets: "-s", suspicion: "-s" },
      result: "Your letter takes nine days. By then the source has decided nobody is listening, and sends half."
    },
    right: {
      label: "Answer by radio tonight.",
      add: { style_hardball: 1 },
      meters: { assets: "+m", suspicion: "+s" },
      result: "You answer in four minutes. The source sends everything. A van with an aerial parks on your street the next week."
    }
  },

  // ---- sources ----
  {
    id: "short_the_raise",
    title: "A Raise",
    tags: ["sources", "recruiting"],
    twists: true,
    weight: 8,
    speaker: "src",
    slots: { src: { person: "source" }, east: { pool: "east" } },
    background: "bg.park",
    text: "{src} from {east} wants [[double|a third more|more]] for the same pages, [[now|this month|by Friday]]. Paying sets a price. Refusing may lose {src.him}.",
    left: {
      label: "Refuse the raise.",
      meters: { assets: "-m", trust: "+s" },
      result: "{src.first} takes the old rate and stops bringing the second envelope, the one with the good pages."
    },
    right: {
      label: "Pay what {src.he} asks.",
      add: { style_greedy: 1 },
      meters: { assets: "+m", trust: "-s" },
      result: "{src.first} brings more than ever. Accounts asks who this is and why {src.he} costs as much as a colonel."
    }
  },
  {
    id: "short_the_daughter",
    title: "Her Daughter",
    tags: ["sources", "home"],
    twists: true,
    weight: 8,
    speaker: "src",
    slots: { src: { person: "source" }, west: { pool: "west" } },
    background: "bg.park",
    text: "{src}'s daughter wants to study on {west} [[next term|in autumn|this year]] and needs a [[place|visa|room]]. Helping goes on file. Refusing sours {src.him}.",
    left: {
      label: "Say it can't be done.",
      meters: { assets: "-s", suspicion: "-s" },
      result: "{src.first} says {src.he} understands. The next delivery is a week late and very short."
    },
    right: {
      label: "Arrange it quietly.",
      add: { style_greedy: 1 },
      meters: { assets: "+m", suspicion: "+s", trust: "-s" },
      result: "The girl arrives in September with one suitcase. {src.first} works twice as hard, and the registry notes the favor."
    }
  },
  {
    id: "short_the_ill_source",
    title: "Hospital",
    tags: ["sources", "east"],
    twists: true,
    when: { rank: { min: "case_officer" } },
    weight: 8,
    speaker: "narrator",
    slots: { src: { person: "source" }, east: { pool: "east" } },
    background: "bg.street",
    text: "{src} is in hospital on {east}, [[a stroke|pneumonia|a fall]], [[three|five|six]] days now. Waiting may cost the network. Visiting is watched.",
    left: {
      label: "Wait for word.",
      meters: { assets: "-m", suspicion: "-s" },
      result: "{src.first} comes home in a month, thinner. The two people {src.he} ran for you have found someone else to talk to."
    },
    right: {
      label: "Visit with flowers.",
      add: { style_hardball: 1 },
      meters: { assets: "+s", suspicion: "+s" },
      result: "{src.first} squeezes your hand and whispers two names. The nurse at the desk writes down yours."
    }
  },
  {
    id: "short_the_gift",
    title: "A Gift",
    tags: ["sources", "registry"],
    twists: true,
    weight: 8,
    speaker: "src",
    slots: { src: { person: "source" }, spot: { pool: "spot" } },
    background: "bg.cafe",
    text: "At {spot}, {src} gives you [[a watch|a bottle|a lighter]], [[engraved|wrapped|still warm]]. Declining hurts {src.him}. Keeping it means a form, or a lie.",
    left: {
      label: "Decline it politely.",
      meters: { assets: "-s", trust: "+s" },
      result: "{src.first} puts it away and doesn't mention it again. The next meeting is shorter, and so is the one after."
    },
    right: {
      label: "Keep it and skip the form.",
      add: { style_greedy: 1 },
      meters: { assets: "+m", trust: "-m" },
      result: "You keep it in a drawer at home. It ticks, or doesn't, and either way you find yourself listening to it at night."
    }
  },
  {
    id: "short_the_typist",
    title: "Carbon",
    tags: ["sources", "east"],
    twists: true,
    weight: 8,
    speaker: "narrator",
    slots: { secret: { pool: "secret" } },
    background: "bg.office",
    text: "A typist offers the carbon of {secret}, [[smudged|torn|creased]], for [[cash|coffee|stockings]]. Paying from your pocket costs you. Using Service money means a file.",
    left: {
      label: "Pay from your own pocket.",
      meters: { reputation: "-s", assets: "+s" },
      result: "You pay. The carbon is real. Your own rent is late, and your landlord is a patient man, for now."
    },
    right: {
      label: "Open a file and pay.",
      meters: { assets: "+m", suspicion: "+s", trust: "-s" },
      result: "The file gets a number and a code name. The typist gets paid and, a month later, a visit from someone asking about her new friend."
    }
  },

  // ---- service ----
  {
    id: "short_the_lost_key",
    title: "The Key",
    tags: ["service", "registry"],
    twists: true,
    when: { rank: { max: "head_of_section" } },
    weight: 8,
    speaker: "narrator",
    slots: { spot: { pool: "spot" } },
    background: "bg.street",
    text: "You lost the key to [[the safe|the code room|a drop box]] [[on a tram|at the cinema|in the rain]] near {spot}. Reporting it goes on file. Hunting alone may come too late.",
    left: {
      label: "Report the lost key.",
      meters: { trust: "+s", reputation: "-m" },
      result: "Security changes every lock in the building and puts a note on your file that begins “regrettably.”"
    },
    right: {
      label: "Search for it yourself.",
      add: { style_hardball: 1 },
      meters: { reputation: "+s", suspicion: "+m" },
      result: "You find it on the second day, in a lost property office, where a clerk has carefully written down your face."
    }
  },
  {
    id: "short_the_late_report",
    title: "Late",
    tags: ["service", "capital"],
    twists: true,
    weight: 8,
    speaker: "narrator",
    slots: { secret: { pool: "secret" } },
    background: "bg.office",
    text: "Your report on {secret} is [[two days|a week|four days]] late and [[thin|half done|dull]]. Sending it as it is looks slow. Padding it with guesses risks being wrong.",
    left: {
      label: "Send it as it is.",
      meters: { reputation: "-s", trust: "+s" },
      result: "The capital writes back one word, “noted,” which in the capital means a great many words."
    },
    right: {
      label: "Pad it with guesses.",
      meters: { reputation: "+m", trust: "-m" },
      result: "It reads beautifully. Two of the guesses are wrong, and one of them is quoted to a minister."
    }
  },
  {
    id: "short_the_farewell",
    title: "Farewell",
    tags: ["service", "cafe"],
    twists: true,
    when: { rank: { min: "case_officer" } },
    weight: 8,
    speaker: "narrator",
    slots: { spot: { pool: "spot" } },
    background: "bg.cafe",
    text: "An old watcher's farewell drinks at {spot}, [[tonight|Friday|after work]], with [[sherry|schnapps|warm beer]]. Skipping it looks cold. Going means three hours of loose talk.",
    left: {
      label: "Skip the farewell.",
      meters: { reputation: "-s", suspicion: "-s" },
      result: "You stay in and file. On Monday the watchers are a little slower to answer when you call."
    },
    right: {
      label: "Go and stay late.",
      add: { style_hardball: 1 },
      meters: { reputation: "+m", suspicion: "+s", trust: "-s" },
      result: "You stay till midnight and say one true thing too many about the Chief. Everybody remembers it but you."
    }
  },
  {
    id: "short_the_cipher_slip",
    title: "A Slip",
    tags: ["service", "registry"],
    twists: true,
    when: { rank: { min: "case_officer" } },
    weight: 8,
    speaker: "officer",
    slots: { officer: { person: "officer" }, secret: { pool: "secret" } },
    background: "bg.office",
    text: "{officer} sent {secret} in [[the old cipher|clear|last month's key]], [[once|by mistake|at night]]. Reporting it ends {officer.his} posting. Covering it makes you {officer.his} keeper.",
    left: {
      label: "Report the slip.",
      meters: { trust: "+m", assets: "-m" },
      result: "{officer.first} is posted to a weather station. {officer.his|cap} replacement is careful, slow, and never speaks to you."
    },
    right: {
      label: "Cover for {officer.first}.",
      add: { style_greedy: 1 },
      meters: { assets: "+m", trust: "-s" },
      result: "Nobody notices. {officer.first} is loyal to you for life, which is a long time to owe someone."
    }
  },
  {
    id: "short_the_desk_move",
    title: "The Window",
    tags: ["service", "home"],
    twists: true,
    weight: 6,
    speaker: "narrator",
    slots: { west: { pool: "west" } },
    background: "bg.office",
    text: "The new office has a window over {west}, [[sunny|quiet|wide]], and someone [[senior|older|louder]] wants it. Yielding costs face. Keeping it costs a friend upstairs.",
    left: {
      label: "Give up the window.",
      meters: { reputation: "-s", trust: "+s" },
      result: "You take the room by the lift. It's dark, and the lift is loud, and you can hear everything said in it."
    },
    right: {
      label: "Keep the window.",
      meters: { reputation: "+m", trust: "-s" },
      result: "You keep it. Your requests take a little longer from now on, and arrive with a little less."
    }
  },

  // ---- safehouse ----
  {
    id: "short_the_scratched_lock",
    title: "Scratches",
    tags: ["safehouse", "tradecraft"],
    twists: true,
    weight: 8,
    speaker: "narrator",
    slots: { west: { pool: "west" } },
    background: "bg.flat",
    text: "Someone has scratched the lock of the safe flat on {west}, [[lightly|twice|neatly]], [[last night|this week|on Sunday]]. Moving costs sources. Staying risks a visit.",
    left: {
      label: "Move to a new flat.",
      meters: { assets: "-m", suspicion: "-s" },
      result: "You move in a day. Two sources can't find the new place, and one decides that's a sign."
    },
    right: {
      label: "Keep using the flat.",
      add: { style_hardball: 1 },
      meters: { assets: "+s", suspicion: "+s" },
      result: "Nothing happens for a month. Then the light switch is on the wrong way, and the sugar has been moved."
    }
  },
  {
    id: "short_the_neighbor",
    title: "Next Door",
    tags: ["safehouse", "city"],
    twists: true,
    weight: 8,
    speaker: "narrator",
    slots: { west: { pool: "west" } },
    background: "bg.flat",
    text: "The neighbor at the safe flat on {west} [[knocks|asks|stops you]] about the [[visitors|late hours|footsteps]]. Moving costs sources. A story might not hold.",
    left: {
      label: "Move the flat.",
      meters: { assets: "-m", suspicion: "-s" },
      result: "You move. The neighbor is sorry to see you go, and tells the police so, kindly, at some length."
    },
    right: {
      label: "Tell her a story.",
      add: { style_hardball: 1 },
      meters: { suspicion: "+s", reputation: "+s", assets: "-s" },
      result: "You tell her you're a married man with a friend. She is shocked and delighted and tells the whole building."
    }
  },
  {
    id: "short_the_coal",
    title: "Coal",
    tags: ["safehouse", "sources"],
    twists: true,
    when: { rank: { min: "case_officer" } },
    weight: 6,
    speaker: "narrator",
    slots: { east: { pool: "east" } },
    background: "bg.flat",
    text: "A source from {east} sleeps at the safe flat, [[cold|coughing|hungry]], [[a week|ten days|a month]] now. Sending him back risks him. Keeping him costs the flat.",
    left: {
      label: "Send him back east.",
      meters: { assets: "-m", trust: "+m" },
      result: "He goes back with a scarf and a story. He's a little less brave now, and he knows you know it."
    },
    right: {
      label: "Keep him and buy coal.",
      add: { style_greedy: 1 },
      meters: { assets: "+s", suspicion: "+s", trust: "-s" },
      result: "He stays and warms up. He also talks to the coal man, every week, about his home town."
    }
  },

  // ---- east and bridges ----
  {
    id: "short_the_guard",
    title: "The Guard",
    tags: ["east", "bridges"],
    twists: true,
    when: { rank: { min: "case_officer" } },
    weight: 8,
    speaker: "guard",
    slots: { guard: { person: "eastman" }, crossing: { pool: "crossing" } },
    background: "bg.wall",
    text: "{guard} at {crossing} [[nods|winks|coughs]] when you pass, [[every time|twice now|on purpose]]. Ignoring it wastes a chance. Nodding back may be a trap.",
    left: {
      label: "Ignore him.",
      meters: { assets: "-s", suspicion: "-s" },
      result: "You look ahead. Next week he's moved to another post, and the guard who replaces him checks your papers twice."
    },
    right: {
      label: "Nod back.",
      add: { style_hardball: 1 },
      meters: { assets: "+m", suspicion: "+s" },
      result: "Next time he passes you a cigarette packet with a phone number inside. It's real. So is the man who watched him do it."
    }
  },
  {
    id: "short_the_parcel",
    title: "A Parcel",
    tags: ["east", "sources"],
    twists: true,
    weight: 8,
    speaker: "narrator",
    slots: { east: { pool: "east" } },
    background: "bg.street",
    text: "A source on {east} wants [[coffee|nylons|a radio]] in a parcel, [[monthly|by Christmas|for his wife]]. Refusing sours him. Sending it risks the customs men.",
    left: {
      label: "Refuse the parcel.",
      meters: { assets: "-s", trust: "+m" },
      result: "He says he understands. He also says the price of everything has gone up."
    },
    right: {
      label: "Send the parcel.",
      add: { style_greedy: 1 },
      meters: { assets: "+m", suspicion: "+s", trust: "-s" },
      result: "The parcel arrives opened and retied. He's delighted, and the customs man now knows what the source likes."
    }
  },
  {
    id: "short_the_ferry",
    title: "The Ferry",
    tags: ["bridges", "east"],
    twists: true,
    when: { rank: { min: "case_officer" } },
    weight: 8,
    speaker: "narrator",
    slots: { crossing: { pool: "crossing" } },
    background: "bg.bridge",
    text: "A courier is due at {crossing} at [[six|nine|midnight]], [[late|alone|nervous]]. Waiting west is safe and blind. Crossing to meet him puts you in reach.",
    left: {
      label: "Wait on the west side.",
      meters: { assets: "-s", suspicion: "-s" },
      result: "You wait. He comes over at last, without the package, which he says he left with a friend."
    },
    right: {
      label: "Cross over to meet him.",
      add: { style_hardball: 1 },
      meters: { assets: "+m", suspicion: "+s" },
      result: "You meet him halfway and take the package. The guard who stamps you back gives you a long, interested look."
    }
  },
  {
    id: "short_the_east_wedding",
    title: "The Wedding",
    tags: ["east", "home"],
    twists: true,
    weight: 6,
    speaker: "narrator",
    slots: { east: { pool: "east" } },
    background: "bg.church",
    text: "A cousin is marrying on {east} in [[May|June|August]], and wants you there [[in a suit|as a witness|with a gift]]. Skipping hurts family. Going needs papers.",
    left: {
      label: "Post a gift and stay west.",
      meters: { reputation: "-s", suspicion: "-s" },
      result: "The gift arrives. So do photographs, a year later, with you circled in the place where you would have stood."
    },
    right: {
      label: "Go to the wedding.",
      add: { style_hardball: 1 },
      meters: { reputation: "+m", suspicion: "+s", assets: "+m" },
      result: "You dance with the groom's mother, who asks a great many good questions. You answer most of them badly."
    }
  },

  // ---- recruiting and defectors ----
  {
    id: "short_the_student",
    title: "The Student",
    tags: ["recruiting", "east"],
    twists: true,
    when: { rank: { max: "head_of_section" } },
    weight: 8,
    speaker: "src",
    slots: { src: { person: "source" }, east: { pool: "east" } },
    background: "bg.park",
    text: "{src}, a student from {east}, says [[yes|maybe|perhaps]] [[too fast|too easily|smiling]]. Testing {src.him} takes months. Signing now may sign a plant.",
    left: {
      label: "Test {src.him} for months.",
      meters: { assets: "-s", trust: "+s" },
      result: "{src.first} passes every test and then stops answering. You never learn if that was a pass or a fail."
    },
    right: {
      label: "Sign {src.him} up today.",
      add: { style_greedy: 1 },
      meters: { assets: "+m", trust: "-s", suspicion: "+m" },
      result: "{src.first} brings a great deal, very quickly. Some of it is true, and you spend a year working out which."
    }
  },
  {
    id: "short_the_drunk_attache",
    title: "Brandy",
    tags: ["recruiting", "capital"],
    twists: true,
    when: { rank: { min: "case_officer" } },
    weight: 8,
    speaker: "narrator",
    slots: { spot: { pool: "spot" } },
    background: "bg.night",
    text: "A Directorate attaché is [[very|loudly|sadly]] drunk at {spot}, [[talking|weeping|singing]] about his wife. Leaving wastes him. Taking him home makes a story.",
    left: {
      label: "Leave him there.",
      meters: { assets: "-s", suspicion: "-s" },
      result: "You leave. Somebody else takes him home, and you read about it in a cable from another station."
    },
    right: {
      label: "Take him home.",
      add: { style_hardball: 1 },
      meters: { assets: "+m", suspicion: "+s", reputation: "-s" },
      result: "He tells you everything in the taxi. In the morning he remembers some of it, and so does his driver."
    }
  },
  {
    id: "short_the_suitcase",
    title: "Baggage",
    tags: ["defectors", "bridges"],
    twists: true,
    when: { rank: { min: "case_officer" } },
    weight: 8,
    speaker: "narrator",
    slots: { crossing: { pool: "crossing" } },
    background: "bg.bridge",
    text: "A defector at {crossing} won't leave without [[a cello|his cat|two suitcases]], [[tonight|in the rain|at dawn]]. Saying no may stop him. Saying yes slows the crossing.",
    left: {
      label: "Say he goes as he is.",
      meters: { assets: "-s", suspicion: "-s" },
      result: "He goes as he is. Halfway over he starts to cry, and you never quite get the debrief back on track."
    },
    right: {
      label: "Bring the extra baggage.",
      add: { style_hardball: 1 },
      meters: { assets: "+m", suspicion: "+s" },
      result: "It takes three men and an hour. Everyone on the far bank hears something, and nobody shoots, this time."
    }
  },

  // ---- press, police, and the city ----
  {
    id: "short_the_photographer",
    title: "The Photographer",
    tags: ["press", "city"],
    twists: true,
    weight: 8,
    speaker: "narrator",
    slots: { spot: { pool: "spot" } },
    background: "bg.street",
    text: "A press photographer at {spot} snaps you [[twice|by chance|mid-meeting]], [[smiling|with a source|in a hat]]. Ignoring it risks print. Buying the film makes him curious.",
    left: {
      label: "Ignore the photographer.",
      meters: { reputation: "-s", suspicion: "+s", assets: "-s" },
      result: "The photograph runs small, page nine, as a picture of a nice day. Somebody in the East cuts it out."
    },
    right: {
      label: "Buy the film from him.",
      meters: { suspicion: "-m", assets: "-s", trust: "-s" },
      result: "He sells it for a week's wages and a smile. He keeps a print, of course, as anybody would."
    }
  },
  {
    id: "short_the_parking",
    title: "A Ticket",
    tags: ["police", "city"],
    twists: true,
    weight: 6,
    speaker: "cop",
    slots: { cop: { person: "cop" }, west: { pool: "west" } },
    background: "bg.street",
    text: "{cop} writes you a ticket on {west} [[mid-meeting|at night|in the rain]], and asks for your [[papers|address|name]]. Paying leaves a record. Pulling rank leaves a story.",
    left: {
      label: "Pay the ticket.",
      meters: { suspicion: "+s", reputation: "-s" },
      result: "You pay. Your real details are now on a form at a police station, in a drawer anybody can open."
    },
    right: {
      label: "Show your Service card.",
      add: { style_quiet: 1 },
      meters: { suspicion: "-s", trust: "-m" },
      result: "{cop.first} tears it up and salutes. By the evening the whole station knows which car to leave alone."
    }
  },
  {
    id: "short_the_columnist",
    title: "The Column",
    tags: ["press", "capital"],
    twists: true,
    when: { rank: { min: "head_of_section" } },
    weight: 8,
    speaker: "narrator",
    slots: { west: { pool: "west" } },
    background: "bg.cafe",
    text: "A columnist on {west} wants [[a lunch|a quote|ten minutes]] about the Service, [[this week|today|by Friday]]. Declining leaves him guessing. Talking leaves you quoted.",
    left: {
      label: "Decline the lunch.",
      meters: { reputation: "-s", trust: "+m" },
      result: "His column calls the Service “a closed door in a draughty corridor.” It's quoted in the capital for a month."
    },
    right: {
      label: "Talk to him off the record.",
      meters: { reputation: "+m", trust: "-s" },
      result: "The column is fair, even kind. Your phrase about the wall is in it, and so is a hint of where you sit."
    }
  },

  // ---- home ----
  {
    id: "short_the_new_neighbors",
    title: "The Neighbors",
    tags: ["home", "city"],
    twists: true,
    when: { cast: { home: { status: "active" } } },
    weight: 8,
    speaker: "home",
    slots: { west: { pool: "west" } },
    background: "bg.home",
    text: "{home} wants the new couple from {west} to dinner [[Saturday|Friday|Sunday]]. They're [[charming|curious|very keen]]. Saying no hurts {home}. Saying yes means an evening of lies.",
    left: {
      label: "Find an excuse.",
      meters: { reputation: "-m", suspicion: "-s" },
      result: "{home} cancels for you, and doesn't speak much that week. The couple wave from their window, every morning."
    },
    right: {
      label: "Have them to dinner.",
      add: { style_hardball: 1 },
      meters: { reputation: "+m", suspicion: "+s" },
      result: "They're lovely. He asks what exactly you do, three times, in three different ways, and writes nothing down."
    }
  },
  {
    id: "short_the_letter_home",
    title: "Post",
    tags: ["home", "registry"],
    twists: true,
    weight: 6,
    speaker: "narrator",
    slots: { east: { pool: "east" } },
    background: "bg.home",
    text: "A letter reaches your flat from {east}, [[unsigned|in pencil|in capitals]], [[opened|resealed|damp]]. Reporting it means questions. Keeping it means a secret.",
    left: {
      label: "Report the letter.",
      meters: { trust: "+m", reputation: "-s" },
      result: "Security takes it and asks you nine questions about your family, two of which you can't answer."
    },
    right: {
      label: "Read it and keep it.",
      meters: { assets: "+s", trust: "-m" },
      result: "It's from an old friend, asking for nothing. That's what worries you. You keep it in a book, and move the book."
    }
  },

  // ---- registry ----
  {
    id: "short_the_missing_file",
    title: "Missing",
    tags: ["registry", "service"],
    twists: true,
    weight: 8,
    speaker: "narrator",
    slots: { secret: { pool: "secret" } },
    background: "bg.office",
    text: "The file on {secret} is out of the registry, signed out [[a week|a month|ten days]] ago by [[nobody|initials|a dead man]]. Asking makes noise. Not asking leaves a gap.",
    left: {
      label: "Leave it alone.",
      add: { style_quiet: 1 },
      meters: { reputation: "-s", suspicion: "-s" },
      result: "It comes back on its own a month later, with one page fewer and a coffee ring nobody owns."
    },
    right: {
      label: "Ask the registry.",
      meters: { reputation: "+m", trust: "-s", suspicion: "+s" },
      result: "The registrar finds it in an hour, on the desk of someone senior, who asks you why you were asking."
    }
  },
  {
    id: "short_the_shredder",
    title: "The Shredder",
    tags: ["registry", "safehouse"],
    twists: true,
    when: { rank: { min: "case_officer" } },
    weight: 6,
    speaker: "narrator",
    slots: { west: { pool: "west" } },
    background: "bg.office",
    text: "The shredder at {west} station is [[broken|jammed|on fire]] again, [[with a bag|for a week|tonight]] to go. Waiting for it risks a cleaner. Burning it risks the alarm.",
    left: {
      label: "Wait for the repairman.",
      meters: { suspicion: "+s", trust: "+s" },
      result: "You lock the bag in your safe and wait. The repairman comes Thursday, and he's very interested in your safe."
    },
    right: {
      label: "Burn it in the yard.",
      add: { style_quiet: 1 },
      meters: { suspicion: "-s", trust: "-s" },
      result: "It goes up beautifully. So does the alarm. Three fire engines and a junior minister come to see."
    }
  },
  {
    id: "short_the_typo",
    title: "One Letter",
    tags: ["registry", "sources"],
    twists: true,
    weight: 6,
    speaker: "narrator",
    slots: { secret: { pool: "secret" } },
    background: "bg.office",
    text: "Your report on {secret} spells a source's code name [[wrong|twice|backwards]], [[once|on page two|in the title]]. Fixing it means a new file. Leaving it may tip someone.",
    left: {
      label: "Leave the typo in.",
      meters: { suspicion: "+s", trust: "+s" },
      result: "Nobody notices, except one reader who notices everything, and who wonders what the right spelling is."
    },
    right: {
      label: "Recall it and retype it.",
      meters: { suspicion: "-s", reputation: "-s" },
      result: "You retype it at midnight. The registry logs the recall, and the log is more interesting than the report."
    }
  },

  // ---- capital ----
  {
    id: "short_the_minister_visit",
    title: "A Visit",
    tags: ["capital", "service"],
    twists: true,
    when: { rank: { min: "head_of_section" } },
    weight: 8,
    speaker: "narrator",
    slots: { west: { pool: "west" } },
    background: "bg.ministry",
    text: "A minister visits {west} [[Tuesday|next week|tomorrow]] and wants to [[see the wall|meet a source|look east]]. Refusing offends him. Arranging it risks a scene.",
    left: {
      label: "Give him a briefing instead.",
      meters: { reputation: "-s", trust: "+m" },
      result: "He sits through a briefing and yawns twice. He tells the capital the station is “very professional,” which hurts."
    },
    right: {
      label: "Arrange what he asks.",
      add: { style_hardball: 1 },
      meters: { reputation: "+m", suspicion: "+s", trust: "-s" },
      result: "He's photographed looking very brave. A source he met is picked up a month later, in a separate matter."
    }
  },
  {
    id: "short_the_telegram",
    title: "Urgent",
    tags: ["capital", "registry"],
    twists: true,
    when: { rank: { min: "head_of_section" } },
    weight: 8,
    speaker: "narrator",
    slots: { secret: { pool: "secret" } },
    background: "bg.office",
    text: "The capital wants {secret} by [[noon|tonight|Friday]], [[in writing|on one page|in full]]. Telling them it takes a week costs face. Pushing a source costs the source.",
    left: {
      label: "Tell them it takes a week.",
      meters: { reputation: "-s", assets: "+m" },
      result: "The capital says a week is fine, in the tone of a doctor who has seen the X-ray."
    },
    right: {
      label: "Push the source for it.",
      meters: { reputation: "+m", assets: "-m" },
      result: "You have it by the deadline. The source who got it took it from a desk in daylight and hasn't slept since."
    }
  },
  {
    id: "short_the_dinner_party",
    title: "Dinner",
    tags: ["capital", "home"],
    twists: true,
    when: { rank: { min: "head_of_section" } },
    weight: 6,
    speaker: "narrator",
    slots: { west: { pool: "west" } },
    background: "bg.home",
    text: "An ambassador's dinner on {west}: [[nine|twelve|twenty]] guests, one from the East, seated [[beside you|across|too close]]. Talking to him gets noticed. Ignoring him wastes a chance.",
    left: {
      label: "Talk about the weather.",
      meters: { assets: "-s", trust: "+s" },
      result: "You discuss rain for two hours. He seems relieved, and you realize later that he'd wanted to say something."
    },
    right: {
      label: "Talk to him properly.",
      add: { style_greedy: 1 },
      meters: { assets: "+m", suspicion: "+s", trust: "-s" },
      result: "He tells you a joke about his own minister that's worth a month of cables. Three guests see you laugh."
    }
  }
]);
