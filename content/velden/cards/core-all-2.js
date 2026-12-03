// More core cards for any rank: the city itself, its weather and accidents, and the
// ordinary lives that keep getting in the way of the work.
Game.pack("velden").cards([

  {
    id: "all_the_ham_radio",
    title: "The Ham",
    tags: ["radio", "home"],
    speaker: "narrator",
    slots: { west: { pool: "west" } },
    background: "bg.flat",
    text: "Your neighbor on {west} is a radio [[amateur|enthusiast|hobbyist]] and says he keeps hearing [[numbers|clicks|a woman counting]] on a band near yours. Asking him to stop makes him curious. Moving the set costs a month on air.",
    left: {
      label: "Move the radio set.",
      meters: { assets: "-m", suspicion: "-m" },
      result: "You move it to a garage across the city. For a month your sources hear nothing, and two of them assume the worst."
    },
    right: {
      label: "Ask him to stop listening.",
      add: { style_hardball: 1 },
      meters: { suspicion: "+s", assets: "+s" },
      result: "He promises, and buys a better aerial. He tells his radio club about the mystery, with great excitement."
    }
  },
  {
    id: "all_the_power_cut",
    title: "Blackout",
    tags: ["tradecraft", "city"],
    speaker: "narrator",
    slots: { crossing: { pool: "crossing" } },
    background: "bg.night",
    text: "The power fails across the city for [[an hour|two hours|the night]], and the searchlights at {crossing} [[flicker|go out|stutter]]. A source could cross now, with no papers. Sending word takes a risk. Waiting wastes the dark.",
    left: {
      label: "Send the source across.",
      add: { style_hardball: 1 },
      meters: { assets: "+m", suspicion: "+s" },
      result: "{crossing|cap} is pitch black. Your source comes over soaked and shaking, and the guards count heads twice in the morning."
    },
    right: {
      label: "Let the dark pass.",
      meters: { assets: "-m", trust: "+m" },
      result: "The lights come back at midnight. Three other people crossed in the dark. None of them were yours."
    }
  },
  {
    id: "all_the_flood",
    title: "High Water",
    tags: ["tradecraft", "city"],
    speaker: "narrator",
    slots: { drop: { pool: "drop" } },
    background: "bg.quay",
    text: "The river is up [[a meter|two meters|to the steps]], and the drop at {drop} may be under water with [[a month's|two weeks'|a week's]] pages in it. Wading out in daylight is seen. Waiting may cost the pages.",
    left: {
      label: "Wait for the water to fall.",
      meters: { assets: "-m", suspicion: "-s" },
      result: "The river drops on Thursday. The pages are pulp. The source sends the same pages again, and asks whether you're serious."
    },
    right: {
      label: "Wade out and get it.",
      add: { style_hardball: 1 },
      meters: { assets: "+m", suspicion: "+m" },
      result: "You come back with wet trousers and dry pages. A photographer for the evening paper gets a fine shot of the flood, with you in it."
    }
  },
  {
    id: "all_the_tram_crash",
    title: "Witness",
    tags: ["police", "city"],
    speaker: "narrator",
    slots: { west: { pool: "west" } },
    background: "bg.street",
    text: "A tram hits a [[cyclist|delivery van|taxi]] on {west}, right in front of you, and the police want [[witnesses|statements|names]]. Giving one puts your cover name in a police file. Walking away looks callous, and someone saw you see.",
    left: {
      label: "Give a statement.",
      meters: { suspicion: "+s", reputation: "+m" },
      result: "You give a careful statement under your cover name. The inspector reads it twice and asks where you work, exactly."
    },
    right: {
      label: "Walk away quietly.",
      add: { style_quiet: 1 },
      meters: { suspicion: "-s", reputation: "-m" },
      result: "You walk away. The evening paper asks why a well-dressed man left a dying man in the road, and describes your hat."
    }
  },
  {
    id: "all_the_funeral",
    title: "The Funeral",
    tags: ["sources", "east"],
    speaker: "narrator",
    slots: { east: { pool: "east" } },
    background: "bg.church",
    text: "A source you ran for [[years|a decade|six years]] is buried on {east} on [[Saturday|Monday|Friday]]. The Directorate will photograph every mourner. Going honors the dead. Staying away tells the living what they're worth.",
    left: {
      label: "Stay away from the funeral.",
      meters: { assets: "-m", suspicion: "-m" },
      result: "You light a candle in a church in the West instead. The source's widow notices you weren't there, and tells the network."
    },
    right: {
      label: "Go to the funeral.",
      add: { style_hardball: 1 },
      meters: { assets: "+m", suspicion: "+s" },
      result: "You stand at the back in a borrowed coat. A man with a camera stands at the gate, and so do three of your sources."
    }
  },
  {
    id: "all_the_lottery",
    title: "The Lottery",
    tags: ["sources", "money"],
    speaker: "src",
    slots: { src: { person: "source" }, sum: { pool: "sum" } },
    background: "bg.cafe",
    text: "{src} has won {sum} in the [[lottery|football pools|state draw]] and wants to stop [[working for you|spying|taking risks]]. Letting {src.him} go loses a source. Holding {src.him} to the deal makes {src.him} resentful.",
    left: {
      label: "Let {src.first} go.",
      meters: { assets: "-m", trust: "+s" },
      result: "{src.first} sends you a postcard from the seaside. There's no message on it, which is the message."
    },
    right: {
      label: "Hold {src.first} to the deal.",
      add: { style_hardball: 1 },
      meters: { assets: "+m", suspicion: "+m" },
      result: "{src.first} keeps coming, sullen and rich. {src.he|cap} buys a car the whole street talks about."
    }
  },
  {
    id: "all_the_crossword",
    title: "Nine Across",
    tags: ["tradecraft", "press"],
    speaker: "narrator",
    slots: { west: { pool: "west" } },
    background: "bg.cafe",
    text: "The [[Tuesday|Saturday|Thursday]] crossword in a paper sold on {west} carries messages for you in [[the clues|the grid|nine across]]. Solving it on the tram is fast and public. Solving it at home costs a day.",
    left: {
      label: "Solve it at home.",
      meters: { assets: "-s", suspicion: "-m" },
      result: "You solve it over supper. The message is a day old, and the meeting it names was yesterday."
    },
    right: {
      label: "Solve it on the tram.",
      add: { style_hardball: 1 },
      meters: { assets: "+m", suspicion: "+s" },
      result: "You solve it in four stops. The man beside you solves it in three, and makes a note in his own margin."
    }
  },
  {
    id: "all_the_mugging",
    title: "The Briefcase",
    tags: ["police", "city"],
    speaker: "narrator",
    slots: { west: { pool: "west" } },
    background: "bg.night",
    text: "Two [[boys|men|youths]] take your briefcase on {west}, with [[a report|a source's photo|a code pad]] inside. Calling the police gets it back with a record. Hunting them yourself takes a night and your cover.",
    left: {
      label: "Call the police.",
      meters: { suspicion: "+s", trust: "+s" },
      result: "The police find it in a day, in a canal, and give it back with a list of its contents, typed in triplicate."
    },
    right: {
      label: "Hunt them down yourself.",
      meters: { suspicion: "-m", trust: "-m", reputation: "+s" },
      result: "You find them in a billiard hall by midnight. They give it back with apologies, and remember you vividly."
    }
  },
  {
    id: "all_the_old_classmate",
    title: "The Reunion",
    tags: ["recruiting", "east"],
    speaker: "narrator",
    slots: { spot: { pool: "spot" } },
    background: "bg.cafe",
    text: "A school friend you haven't seen in [[twenty|fifteen|twelve]] years sits down beside you at {spot}. He works for the Directorate now, he says, [[cheerfully|quietly|proudly]]. Talking risks a pitch. Leaving wastes a door.",
    left: {
      label: "Stay and talk.",
      meters: { assets: "+m", suspicion: "+m" },
      result: "You talk for two hours about teachers and girls. At the end he pays, and asks if you'd like to do this again."
    },
    right: {
      label: "Leave politely.",
      add: { style_quiet: 1 },
      meters: { assets: "-m", suspicion: "-m" },
      result: "You plead an appointment. He looks disappointed, genuinely, and you wonder for weeks what he wanted to say."
    }
  },
  {
    id: "all_the_wrong_number",
    title: "Wrong Number",
    tags: ["home", "tradecraft"],
    speaker: "narrator",
    slots: { east: { pool: "east" } },
    background: "bg.home",
    text: "Someone keeps phoning your flat at [[three|four|two]] a.m. asking for [[Mr. Hartmann|Uncle Willi|the doctor]], with a voice from {east}. Changing the number costs a form and a week. Listening may teach you something.",
    left: {
      label: "Change the number.",
      add: { style_generous: 1 },
      meters: { trust: "+s", assets: "-m" },
      result: "The calls stop. A week later a letter arrives, addressed to the same name, at your flat, in the same voice's handwriting."
    },
    right: {
      label: "Keep answering and listen.",
      meters: { assets: "+m", suspicion: "+s" },
      result: "On the fifth night the voice gives an address and hangs up. The address is real, and someone is waiting there."
    }
  },
  {
    id: "all_the_dock_strike",
    title: "The Strike",
    tags: ["sources", "city"],
    speaker: "src",
    slots: { src: { person: "source" }, west: { pool: "west" } },
    background: "bg.quay",
    text: "The docks on {west} are on strike, and {src}, a source among the [[crane men|stevedores|tally clerks]], wants your help with [[the union|the police|the papers]]. Helping is politics. Refusing loses a friend on the docks.",
    left: {
      label: "Help {src.first} quietly.",
      meters: { assets: "+m", trust: "-m" },
      result: "You make two calls. The strike ends well. A minister asks, coldly, why the Service is settling labor disputes."
    },
    right: {
      label: "Stay out of the strike.",
      add: { style_generous: 1 },
      meters: { assets: "-m", trust: "+s" },
      result: "The strike ends badly. {src.first} keeps working the docks, and stops telling you which ships come in from the East."
    }
  },
  {
    id: "all_the_orchestra",
    title: "The Violinist",
    tags: ["defectors", "capital"],
    speaker: "narrator",
    slots: { west: { pool: "west" } },
    background: "bg.night",
    text: "An Eastern orchestra plays on {west} tonight, and a [[violinist|cellist|harpist]] has slipped a note into a program: she wants to stay. The minders count heads [[after|before|during]] the interval. Helping her draws suspicion. Ignoring her costs reputation.",
    left: {
      label: "Leave the note unanswered.",
      add: { style_quiet: 1 },
      meters: { reputation: "-m", suspicion: "-m" },
      result: "The orchestra goes home. Her chair is empty on the next tour, and nobody in the East will say why."
    },
    right: {
      label: "Get her out at the interval.",
      meters: { reputation: "+m", suspicion: "+s" },
      result: "She leaves through the kitchens in a waiter's jacket. The papers love it. The East cancels a trade fair in protest."
    }
  },
  {
    id: "all_the_fire",
    title: "Fire",
    tags: ["safehouse", "city"],
    speaker: "narrator",
    slots: { west: { pool: "west" } },
    background: "bg.night",
    text: "The building next to the safe flat on {west} is on fire, and the firemen are [[evacuating|searching|soaking]] the whole block. Your files are [[in the flat|under the floor|in a suitcase]]. Going in is seen. Waiting risks the files.",
    left: {
      label: "Go in for the files.",
      meters: { assets: "+m", suspicion: "+m", reputation: "+s" },
      result: "You come out with the suitcase and singed eyebrows. A fireman shakes your hand and asks what was worth it."
    },
    right: {
      label: "Wait behind the cordon.",
      add: { style_quiet: 1 },
      meters: { assets: "-m", suspicion: "-s" },
      result: "The fire stops one wall short. The firemen were thorough, and one of them now knows what you keep in there."
    }
  },
  {
    id: "all_the_bookshop",
    title: "Banned Books",
    tags: ["recruiting", "east"],
    speaker: "narrator",
    slots: { east: { pool: "east" } },
    background: "bg.street",
    text: "A bookseller wants your couriers to carry [[novels|poems|philosophy]] banned in the East to readers on {east}, [[a few|twenty|a box]] at a time. Agreeing builds a network of readers. Refusing keeps the couriers clean.",
    left: {
      label: "Carry the books.",
      meters: { assets: "+m", suspicion: "+s" },
      result: "The books go over. One reader is a ministry clerk, who writes a long, grateful letter in the margins of a poem."
    },
    right: {
      label: "Keep the couriers clean.",
      add: { style_generous: 1 },
      meters: { assets: "-m", trust: "+m" },
      result: "The bookseller finds another way. Six months later her readers are the most interesting people in the East, and none of them know you."
    }
  },
  {
    id: "all_the_photo_booth",
    title: "The Booth",
    tags: ["tradecraft", "registry"],
    speaker: "narrator",
    slots: { crossing: { pool: "crossing" } },
    background: "bg.station",
    text: "The photo booth near {crossing}, where your people take [[passport|travel|visa]] pictures, keeps a [[second strip|negative|copy]] of everything. Buying the booth costs a fortune. Changing booths costs every officer a new photo.",
    left: {
      label: "Send everyone elsewhere.",
      meters: { assets: "-m", trust: "-s" },
      result: "Twenty officers queue at a booth across the city. The new pictures look worse, and the old strips are still out there."
    },
    right: {
      label: "Buy the booth.",
      add: { style_quiet: 1 },
      meters: { assets: "+m", trust: "-m", suspicion: "-m" },
      result: "You buy it through a cousin of a cousin. The old strips turn out to have been collected, every week, by someone else."
    }
  },
  {
    id: "all_the_football",
    title: "The Match",
    tags: ["sources", "east"],
    speaker: "narrator",
    slots: { east: { pool: "east" } },
    background: "bg.park",
    text: "East plays West at football on [[Sunday|Saturday|the holiday]], and a source from {east} wants to meet in the [[crowd|stands|queue]]. Forty thousand people hide a meeting, or watch it. Saying no costs a month.",
    left: {
      label: "Meet somewhere else.",
      meters: { assets: "-m", suspicion: "-s" },
      result: "The source won't come anywhere quieter. The next meeting is in six weeks, and the news is six weeks old."
    },
    right: {
      label: "Meet at the match.",
      add: { style_hardball: 1 },
      meters: { assets: "+m", suspicion: "+s" },
      result: "You meet at half time, over sausages. The West loses. Your source is so pleased he gives you twice what he planned."
    }
  },
  {
    id: "all_the_borrowed_car",
    title: "Mud",
    tags: ["service", "police"],
    speaker: "officer",
    slots: { officer: { person: "officer" }, east: { pool: "east" } },
    background: "bg.street",
    text: "{officer} borrowed the station car and brought it back with [[red mud|a dent|a ticket]] from {east} and [[no log|a story|a shrug]]. Asking makes it a matter. Not asking leaves a car the East may have handled.",
    left: {
      label: "Ask {officer.first} where it went.",
      meters: { suspicion: "-m", trust: "-m" },
      result: "{officer.first} says {officer.he} was visiting {officer.his} mother. {officer.his|cap} mother lives in the West."
    },
    right: {
      label: "Clean the car and forget it.",
      meters: { suspicion: "+s", trust: "+s" },
      result: "The car is spotless. In April a mechanic finds something wired under the dashboard that isn't part of a car."
    }
  },
  {
    id: "all_the_drunk_source",
    title: "Drunk",
    tags: ["sources", "cafe"],
    speaker: "src",
    slots: { src: { person: "source" }, spot: { pool: "spot" } },
    background: "bg.cafe",
    text: "{src} arrives at {spot} [[very|loudly|sadly]] drunk, [[singing|crying|laughing]], with the delivery. Sending {src.him} home loses this month's pages. Sitting {src.him} down keeps the pages, and a scene.",
    left: {
      label: "Sit {src.first} down.",
      meters: { assets: "+m", suspicion: "+m" },
      result: "You get the envelope and two coffees into {src.first}. The waiter will remember this table for a very long time."
    },
    right: {
      label: "Send {src.first} home.",
      add: { style_quiet: 1 },
      meters: { assets: "-m", suspicion: "-m" },
      result: "You put {src.first} in a taxi with the envelope still in {src.his} coat. {src.he|cap} sends it next month, sober and ashamed."
    }
  },
  {
    id: "all_the_typist_crush",
    title: "Flowers",
    tags: ["service", "home"],
    speaker: "narrator",
    slots: { spot: { pool: "spot" } },
    background: "bg.office",
    text: "A typist at the station has left [[flowers|a card|a cake]] on your desk, [[twice|three times|every Monday]], and asked to meet at {spot}. She types your reports. Saying no hurts her. Saying yes is a risk.",
    left: {
      label: "Let her down gently.",
      meters: { reputation: "-m", trust: "+s" },
      result: "She takes it well and types your reports with great care and no warmth, ever again."
    },
    right: {
      label: "Meet her for coffee.",
      meters: { reputation: "+m", trust: "-m" },
      result: "She's funny and bright and asks good questions. Security asks better ones, the next week, about both of you."
    }
  },
  {
    id: "all_the_leaflets",
    title: "Balloons",
    tags: ["east", "press"],
    speaker: "narrator",
    slots: { west: { pool: "west" } },
    background: "bg.park",
    text: "Balloons from the East drop [[leaflets|photographs|letters]] over {west}, naming [[officers|a station|addresses]] of the Service, yours among them. Answering in print makes it news. Ignoring it lets the names stand.",
    left: {
      label: "Ignore the balloons.",
      meters: { suspicion: "+s", reputation: "-m" },
      result: "Children collect them for weeks. Your landlord has one framed in the hallway, as a joke, he says."
    },
    right: {
      label: "Answer them in print.",
      add: { style_quiet: 1 },
      meters: { suspicion: "-s", reputation: "+m", trust: "-m" },
      result: "The papers run your denial next to the balloon drop. More people read the drop."
    }
  },
  {
    id: "all_the_bank_error",
    title: "A Deposit",
    tags: ["registry", "money"],
    speaker: "narrator",
    slots: { sum: { pool: "sum" } },
    background: "bg.office",
    text: "Your bank statement shows a deposit of {sum} from [[a company you've never heard of|an aunt you don't have|a shipping firm]], [[last week|in March|twice]]. Reporting it brings questions. Keeping quiet brings worse ones later.",
    left: {
      label: "Leave it and say nothing.",
      meters: { trust: "-m", suspicion: "+s", assets: "+s" },
      result: "Nothing happens for a year. Then a second deposit arrives, larger, with a reference number you recognize."
    },
    right: {
      label: "Report the deposit.",
      meters: { trust: "+m", reputation: "-m" },
      result: "Security freezes the account and asks you about your aunts for an afternoon. The money came from the East, as a test."
    }
  },
  {
    id: "all_the_tailor",
    title: "The Tailor",
    tags: ["recruiting", "city"],
    speaker: "narrator",
    slots: { west: { pool: "west" } },
    background: "bg.street",
    text: "The tailor on {west} who makes half the Service's suits knows [[every measurement|every pocket|who's put on weight]] and [[who's going where|who's been promoted|who's leaving]]. Leaving him costs you sources, and the Directorate may get him. Recruiting him costs the Service's trust: he gossips.",
    left: {
      label: "Leave the tailor be.",
      meters: { suspicion: "+m", assets: "-m" },
      result: "He goes on measuring. In the autumn you notice a Directorate attaché wearing a suit with a very familiar lapel."
    },
    right: {
      label: "Recruit the tailor.",
      add: { style_greedy: 1 },
      meters: { assets: "+m", trust: "-m" },
      result: "He tells you who is getting a new suit for a trip, and where. He tells his wife, too. She tells her sister."
    }
  },
  {
    id: "all_the_poison_pen",
    title: "Anonymous",
    tags: ["service", "registry"],
    speaker: "vos",
    slots: { east: { pool: "east" } },
    background: "bg.office",
    text: "{vos} has an anonymous letter saying you meet someone on {east} [[every Tuesday|twice a month|at night]]. It's [[typed|in pencil|unsigned]] and very well informed. Explaining costs a source. Refusing costs her trust.",
    left: {
      label: "Tell {vos} who it is.",
      meters: { trust: "+m", assets: "-m" },
      result: "{vos} nods and burns the letter. Three weeks later the source you named stops coming, and nobody can say why."
    },
    right: {
      label: "Refuse to explain.",
      meters: { trust: "-m", assets: "+s" },
      cast: { vos: { bond: -1 } },
      result: "{vos} files the letter. She doesn't mention it again, which is how you know she reads it often."
    }
  },
  {
    id: "all_the_doorstep",
    title: "On the Doorstep",
    tags: ["defectors", "home"],
    speaker: "narrator",
    slots: { east: { pool: "east" } },
    background: "bg.home",
    text: "A [[boy|young man|soldier]] from {east} is on your doorstep at [[midnight|dawn|ten]], soaked from the river, asking for you by name. Taking him in means questions. Calling the duty officer means he's processed, not helped.",
    left: {
      label: "Call the duty officer.",
      meters: { trust: "+m", reputation: "-m" },
      result: "Two officers take him to a reception center. He looks back at your door the whole way to the car."
    },
    right: {
      label: "Take him in for the night.",
      add: { style_hardball: 1 },
      meters: { reputation: "+m", suspicion: "+s" },
      result: "He sleeps on your sofa and eats everything. In the morning he tells you who gave him your address, and it's alarming."
    }
  },
  {
    id: "all_the_census",
    title: "The Census",
    tags: ["registry", "home"],
    speaker: "narrator",
    slots: { cover: { pool: "cover" } },
    background: "bg.home",
    text: "The census form asks your occupation. Your cover says {cover}, but [[your tax file|your doctor|your bank]] says [[civil servant|government|ministry]]. Writing the cover puts a lie on file. Asking Personnel to fix it puts a note on yours.",
    left: {
      label: "Write the cover job.",
      meters: { suspicion: "+s", trust: "+s" },
      result: "The census office checks nothing. A clerk with a hobby notices the mismatch twenty years later, and writes a letter."
    },
    right: {
      label: "Ask Personnel to fix it.",
      meters: { suspicion: "-m", trust: "-m" },
      result: "Personnel fixes it with a phone call and a note in your file: “needs managing.”"
    }
  }
]);
