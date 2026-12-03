// More core cards (DESIGN.md 20 and 23): the ward, the council, the city, at every rank.
// Each reads many ways: a person or a place from the pools, and two or three
// alternations, so the same card does not read the same twice.
Game.pack("cityhall").cards([

  // ---- Volunteer and Precinct Captain ----
  {
    id: "c3_the_door",
    title: "The Door",
    tags: ["precinct"],
    when: { rank: { max: "captain" } },
    speaker: "narrator",
    slots: { voter: { person: "voter" }, street: { pool: "street" } },
    background: "bg.street",
    text: "{voter} on {street} answers in [[a bathrobe|work boots|a wedding dress, oddly]]: never voted, never will, they're all [[crooks|the same|liars]]. Forty doors left, and {teddy} counts. Moving on [[costs votes|costs you votes|costs some votes]]. Coffee [[costs Club favor|costs you Club favor|costs Club goodwill]].",
    left: {
      label: "Leave a flyer and move on.",
      meters: { approval: "-m", chest: "+s" },
      result: "The flyer goes in the recycling while you are still on the steps. You hit forty more doors before dark."
    },
    right: {
      label: "Stay for coffee and listen.",
      meters: { approval: "+m", party: "-s" },
      result: "You agree with every word, yourself included. {voter.he|cap} laughs, makes coffee, and votes for the first time in thirty years."
    }
  },
  {
    id: "c3_the_list",
    title: "The Walking List",
    tags: ["precinct", "club"],
    when: { rank: { max: "captain" } },
    speaker: "teddy",
    slots: { ward: { pool: "ward" } },
    background: "bg.club",
    text: "{teddy}'s walking list for {ward} marks [[a third|half|a quarter]] of the names for a [[ham|turkey|ride to the polls]]; the rest get flyers. Following the marks [[costs votes|costs you votes|costs some votes]]. Treating everyone alike [[costs Club favor|costs you Club favor|costs Club goodwill]].",
    left: {
      label: "Follow the marks.",
      meters: { party: "+m", approval: "-m" },
      result: "The marked doors get their hams. The precinct comes in exactly as the marks said it would, to within six votes."
    },
    right: {
      label: "Treat every door the same.",
      meters: { approval: "+m", party: "-m" },
      result: "Everybody gets a flyer and a handshake. The marked ones notice they did not get theirs. {teddy} notices they noticed."
    }
  },
  {
    id: "c3_the_poll_book",
    title: "The Poll Book",
    tags: ["precinct", "law"],
    when: { rank: { max: "captain" } },
    speaker: "narrator",
    slots: { voter: { person: "voter" } },
    background: "bg.precinct",
    text: "At [[ten|four|six fifty-five]] on election day the poll book says {voter} already voted. {voter} stands before you, alive and angry. Calling the board [[costs Club favor|costs you Club favor|costs Club goodwill]]. A new ballot [[risks scandal|invites scandal|risks a scandal]].",
    left: {
      label: "Call the elections board.",
      meters: { approval: "+s", party: "-m" },
      result: "The board sends a man with a clipboard. {voter} votes on a paper ballot. Someone at the Club asks why you called."
    },
    right: {
      label: "Find {voter.him} a new ballot.",
      meters: { approval: "+s", scandal: "+s" },
      result: "{voter} votes. The poll book says {voter.he} voted twice, now. Nobody looks at the poll book until the recount."
    }
  },
  {
    id: "c3_the_coffee_fund",
    title: "The Coffee Fund",
    tags: ["money", "precinct"],
    when: { rank: { max: "captain" } },
    speaker: "narrator",
    slots: { staffer: { person: "staffer" }, sum: { pool: "sum", tags: ["small"] } },
    background: "bg.precinct",
    text: "{staffer} keeps the coffee fund in a [[coffee can|cigar box|tackle box]], and it is short {sum}. {staffer.he|cap} has [[a sick mother|three kids|a dying car]] and is crying in the lot. Reporting it [[costs votes|costs you votes|costs some votes]]. Covering it [[costs money|costs cash|costs you money]].",
    left: {
      label: "Report it to Teddy.",
      meters: { party: "+s", approval: "-m", chest: "+s" },
      result: "{teddy} takes the can and gives it to someone else. {staffer} is not at the next meeting, or any meeting after that."
    },
    right: {
      label: "Cover it yourself.",
      meters: { chest: "-s", approval: "+s" },
      result: "You put {sum} in the can and never mention it. {staffer} works every election for you for the next twenty years."
    }
  },
  {
    id: "c3_the_bake_sale",
    title: "The Bake Sale",
    tags: ["rituals", "money"],
    when: { rank: { max: "captain" } },
    speaker: "narrator",
    slots: { voter: { person: "voter" } },
    background: "bg.church",
    text: "The [[parish|school|block club]] bake sale is for [[new uniforms|a field trip|the boiler]]. {voter} made [[nine pies|a City Hall cake|forty cupcakes]] and wants you to buy, in public. One pie [[costs votes|costs you votes|costs some votes]]. The whole table [[costs money|costs cash|costs you money]].",
    left: {
      label: "Buy one pie.",
      meters: { chest: "-s", party: "+s" },
      result: "You buy a single cupcake and eat it on the spot. {voter} watches you finish it, and seems satisfied."
    },
    right: {
      label: "Buy the whole table.",
      meters: { chest: "-s", approval: "+s" },
      result: "You buy everything. The sale ends in nine minutes. You hand out pie at the bus stop for the rest of the afternoon."
    }
  },
  {
    id: "c3_the_rumor",
    title: "A Rumor About You",
    tags: ["rivals", "press"],
    when: { rank: { max: "captain" } },
    speaker: "narrator",
    slots: { street: { pool: "street" } },
    background: "bg.street",
    text: "{street} says you [[don't live in the ward|are getting a city job|once voted for the other side]], from [[the barbershop|a church supper|the laundromat]]. Mostly untrue. Ignoring it [[costs votes|costs you votes|costs some votes]]. Every door [[costs money|costs cash|costs you money]].",
    left: {
      label: "Ignore it.",
      meters: { approval: "-m", scandal: "-s", chest: "+s" },
      result: "The rumor runs out of air in a month. A new one about somebody else replaces it. You are grateful to the somebody else."
    },
    right: {
      label: "Knock on every door.",
      meters: { approval: "+m", chest: "-s" },
      result: "You knock on every door on {street} to deny it. Now everyone has heard it, from you, and most of them believe your side."
    }
  },
  {
    id: "c3_the_block_party",
    title: "The Block Party",
    tags: ["rituals", "precinct"],
    when: { rank: { max: "alderman" } },
    speaker: "narrator",
    slots: { street: { pool: "street" } },
    background: "bg.street",
    text: "{street} wants a block party with [[a band|a grill|a bouncy castle]] and [[a keg|a pig roast|a dunk tank]] on Saturday. The permit takes six weeks. Rushing it [[costs Club favor|costs you Club favor|costs Club goodwill]]. The truth [[costs votes|costs you votes|costs some votes]].",
    left: {
      label: "Get the permit by Friday.",
      meters: { approval: "+m", party: "-s" },
      result: "You hand them the permit at the party, and they make you judge the chili. You pick wrong, but very publicly."
    },
    right: {
      label: "Tell them about the six weeks.",
      meters: { approval: "-m", scandal: "-s" },
      result: "They hold the party anyway, on the sidewalks. A squad car drives by twice and waves."
    }
  },

  // ---- Alderman ----
  {
    id: "c3_the_zoning_variance",
    title: "A Variance",
    tags: ["favors", "money"],
    when: { rank: { min: "alderman", max: "council_president" } },
    speaker: "narrator",
    slots: { builder: { person: "builder" }, street: { pool: "street" } },
    background: "bg.office",
    text: "{builder} wants a [[six-flat|gas station|car wash]] on {street}, zoned for houses. The block club says no; {builder} says [[it's four people|jobs|progress]]. Siding with the block [[costs money|costs cash|costs you money]]. The variance [[costs votes|costs you votes|costs some votes]].",
    left: {
      label: "Side with the block club.",
      meters: { approval: "+m", chest: "-s" },
      result: "The variance dies. The block club gives you a plaque. {builder} gives your opponent a check."
    },
    right: {
      label: "Grant the variance.",
      meters: { chest: "+m", approval: "-m" },
      result: "The variance passes. The block club holds a vigil on the empty lot. {builder} breaks ground the next morning anyway."
    }
  },
  {
    id: "c3_the_aldermanic_menu",
    title: "Menu Money",
    tags: ["money", "precinct"],
    when: { rank: { min: "alderman", max: "council_president" } },
    speaker: "narrator",
    slots: { ward: { pool: "ward" }, fix: { pool: "fix" } },
    background: "bg.office",
    text: "{ward}'s [[block clubs|precinct captains|loudest voters]] want {fix} fixed with your ward money. A donor wants a [[flowerbed|statue|bench]] by his store. The flowers cost votes. The fix [[costs money|costs cash|costs you money]].",
    left: {
      label: "Plant the donor's flowers.",
      meters: { chest: "+m", approval: "-m" },
      result: "The flowers are lovely. Across the street, {fix} is still waiting, and the ward walks past the flowers to look at it."
    },
    right: {
      label: "Fix what the ward wants.",
      meters: { approval: "+m", chest: "-s" },
      result: "{fix|cap} gets fixed by June. The donor's store gets nothing, and the donor finds another alderman to love."
    }
  },
  {
    id: "c3_the_council_dinner",
    title: "Steak House",
    tags: ["club", "rituals"],
    when: { rank: { min: "alderman" } },
    speaker: "narrator",
    slots: { pol: { person: "pol" } },
    background: "bg.club",
    text: "{pol} takes three aldermen to [[the steak house on Gantry Street|the club atop the bank|the harbor's best table]] each Thursday, on the Club. This week, you. Letting the Club pay [[risks scandal|invites scandal|risks a scandal]]. Paying [[costs Club favor|costs you Club favor|costs Club goodwill]].",
    left: {
      label: "Let the Club pay.",
      meters: { party: "+m", scandal: "+s" },
      result: "It is a very good steak. {pol} tells you which way the council is leaning on everything, before dessert."
    },
    right: {
      label: "Pay for your own steak.",
      meters: { party: "-s", chest: "-s" },
      result: "You pay your share in cash at the table. The others look at the money as if it were rude. It was."
    }
  },
  {
    id: "c3_the_school",
    title: "The School Board",
    tags: ["orders", "precinct"],
    when: { rank: { min: "alderman" } },
    speaker: "narrator",
    slots: { ward: { pool: "ward" } },
    background: "bg.chamber",
    text: "The schools want to close the [[grade school|middle school|vocational school]] in {ward} and bus kids [[across town|to the next ward|forty minutes each way]]. Both buildings are falling down. Closing [[costs votes|costs you votes|costs some votes]]. Fighting [[costs Club favor|costs you Club favor|costs Club goodwill]].",
    left: {
      label: "Let it close.",
      meters: { party: "+s", approval: "-m" },
      result: "The school closes in June. The building sits empty, and every time you drive past it someone is standing outside, looking."
    },
    right: {
      label: "Fight the closing.",
      meters: { approval: "+m", party: "-m" },
      result: "The school stays open another year. The roof leaks on the science fair. Every parent in the ward knows your name."
    }
  },
  {
    id: "c3_the_tow",
    title: "Towed",
    tags: ["favors", "law"],
    when: { rank: { min: "alderman" } },
    speaker: "narrator",
    slots: { voter: { person: "voter" } },
    background: "bg.street",
    text: "{voter}'s car was towed from {voter.his} own curb [[during a funeral|on a Sunday|with groceries in hand]], by a company that gives to every alderman. Going after it [[costs money|costs cash|costs you money]]. Paying the fee [[costs money|costs cash|costs you money]] too, but less.",
    left: {
      label: "Go after the towing company.",
      meters: { approval: "+m", chest: "-s" },
      result: "You hold a hearing. The towing company stops towing on Sundays. Its owner stops giving to you, on all the other days."
    },
    right: {
      label: "Pay the fee for {voter.him}.",
      meters: { chest: "-s", approval: "+s" },
      result: "You pay the fee and drive {voter} to the lot yourself. {voter.he|cap} tells you it is the least you could do. It was."
    }
  },
  {
    id: "c3_the_church_parking",
    title: "Parking on Sunday",
    tags: ["rituals", "law"],
    when: { rank: { min: "alderman" } },
    speaker: "narrator",
    background: "bg.church",
    text: "On Sundays the parish double-parks along [[the whole block|both sides of Mercy Avenue|the bus route]], and the new neighbors want tickets written. Tickets cost you the parish's votes. Leaving it alone risks a grievance, and a newsletter.",
    left: {
      label: "Ask for the tickets.",
      meters: { approval: "-m", party: "-s" },
      result: "Forty tickets on the first Sunday. The pastor reads your name from the pulpit, which is not the way you hoped he would."
    },
    right: {
      label: "Leave the habit alone.",
      meters: { approval: "+s", scandal: "+s" },
      result: "The double parking continues. The new neighbors start a newsletter. The newsletter has a column about you."
    }
  },
  {
    id: "c3_the_newcomers",
    title: "The New Neighbors",
    tags: ["precinct", "rivals"],
    when: { rank: { min: "alderman", max: "council_president" } },
    speaker: "narrator",
    slots: { street: { pool: "street" } },
    background: "bg.street",
    text: "Young couples on {street} have [[strollers|bicycles|strong opinions]] and no idea who the Club is. Their block club meets about [[bike lanes|the tavern|rail yard noise]]. Going [[costs Club favor|costs you Club favor|costs Club goodwill]]. A captain [[costs votes|costs you votes|costs some votes]].",
    left: {
      label: "Go and listen.",
      meters: { approval: "+m", party: "-s" },
      result: "You listen for two hours. They are astonished that an alderman came. They vote for you, and ask for more every week."
    },
    right: {
      label: "Send a precinct captain.",
      meters: { party: "+s", approval: "-m" },
      result: "Your captain explains how things work here. They take notes, and in two years they run one of their own against you."
    }
  },

  // ---- Council President ----
  {
    id: "c3_the_committee_chairs",
    title: "Committee Chairs",
    tags: ["club", "orders"],
    when: { rank: { min: "council_president" } },
    speaker: "kubiak",
    background: "bg.club",
    text: "You hand out committee chairs. {kubiak|cap}'s list gives [[Finance|Zoning|Licensing]] to a man who once [[sold a garage to himself|lost a ballot box|slept through a vote]]. His list [[risks scandal|invites scandal|risks a scandal]]. Yours [[costs Club favor|costs you Club favor|costs Club goodwill]].",
    left: {
      label: "Use his list.",
      meters: { party: "+m", scandal: "+s" },
      result: "The chairs go as the Chairman wished. The committee meets on Thursdays and does exactly what it is told."
    },
    right: {
      label: "Use your own list.",
      meters: { party: "-m", approval: "+s" },
      result: "You give the chair to someone competent. The council runs better. The Chairman's coffee with you gets shorter."
    }
  },
  {
    id: "c3_the_filibuster",
    title: "The Long Speech",
    tags: ["rivals", "orders"],
    when: { rank: { min: "council_president" } },
    speaker: "gloria",
    background: "bg.chamber",
    text: "{gloria} has spoken against the [[budget|sewer bond|stadium deal]] for [[three|five|seven]] hours, page by page. You may cut her off; the gallery says no. Letting her finish [[costs Club favor|costs you Club favor|costs Club goodwill]]. The gavel [[costs votes|costs you votes|costs some votes]].",
    left: {
      label: "Let her finish.",
      meters: { approval: "+s", party: "-m" },
      result: "She finishes at four in the morning. The vote passes at four-fifteen. She thanks you for your patience, sincerely."
    },
    right: {
      label: "Gavel her down.",
      meters: { party: "+m", approval: "-m" },
      result: "You gavel her down. The gallery boos. The picture of you holding the gavel runs everywhere, and looks worse than it was."
    }
  },
  {
    id: "c3_the_hearing",
    title: "Public Comment",
    tags: ["precinct", "orders"],
    when: { rank: { min: "council_president" } },
    speaker: "narrator",
    slots: { voter: { person: "voter" } },
    background: "bg.chamber",
    text: "Comment is three minutes. {voter} is at [[eleven|nine|fourteen]], on [[a sinkhole|the buses|a neighbor's chickens]], cameras rolling. Cutting the mic [[costs votes|costs you votes|costs some votes]]. More time [[costs Club favor|costs you Club favor|costs Club goodwill]].",
    left: {
      label: "Cut the microphone.",
      meters: { party: "+s", approval: "-m" },
      result: "The microphone goes dead. {voter} keeps talking anyway, louder, without it. It is the best-attended meeting of the year."
    },
    right: {
      label: "Give {voter.him} more time.",
      meters: { approval: "+m", party: "-s" },
      result: "{voter} speaks for twenty more minutes. It turns out the sinkhole is real, and very large. You fix it by Friday."
    }
  },
  {
    id: "c3_the_pay_raise",
    title: "A Raise",
    tags: ["money", "club"],
    when: { rank: { min: "council_president" } },
    speaker: "narrator",
    background: "bg.chamber",
    text: "The council wants a [[ten|twelve|fifteen]] percent raise, quietly, before the holidays. Nobody wants to be seen wanting it. Daylight [[costs Club favor|costs you Club favor|costs Club goodwill]]. A midnight vote [[costs votes|costs you votes|costs some votes]].",
    left: {
      label: "Bring it up in daylight.",
      meters: { approval: "+m", party: "-m" },
      result: "You call the vote in the middle of a Tuesday. It fails by two. Twenty-four aldermen send you holiday cards with no message."
    },
    right: {
      label: "Call it at midnight.",
      meters: { party: "+m", chest: "+s", approval: "-m" },
      result: "It passes at 11:58 on a voice vote. By morning {delia} has the names of everyone who said aye, including yours."
    }
  },
  {
    id: "c3_the_audit_report",
    title: "The Auditor's Report",
    tags: ["law", "orders"],
    when: { rank: { min: "council_president" } },
    speaker: "ada",
    slots: { ward: { pool: "ward" } },
    background: "bg.office",
    text: "{ada}'s audit of the [[parks|sanitation|water]] department runs [[eighty|a hundred twelve|sixty]] pages, worst on {ward}. Committee [[risks scandal|invites scandal|risks a scandal]]. Reading it into the record [[costs Club favor|costs you Club favor|costs Club goodwill]].",
    left: {
      label: "Send it to committee.",
      meters: { party: "+m", scandal: "+s" },
      cast: { ada: { bond: -1 } },
      result: "It goes to committee, which is where reports go to rest. {ada} keeps her own copy, as she always does."
    },
    right: {
      label: "Read it into the record.",
      meters: { approval: "+m", party: "-m", scandal: "-s" },
      cast: { ada: { bond: 1 } },
      result: "You read the summary aloud. It takes forty minutes. The department head resigns before you finish."
    }
  },

  // ---- Mayor ----
  {
    id: "c3_the_stadium",
    title: "The Stadium",
    tags: ["money", "orders"],
    when: { rank: "mayor" },
    speaker: "narrator",
    slots: { street: { pool: "street" } },
    background: "bg.office",
    text: "The [[football|baseball|hockey]] team will move to [[the suburbs|another state|a city with a better offer]] unless Port Calder pays for a stadium off {street}: [[three|four|five]] hundred million dollars. Letting them go costs votes. Building it costs money.",
    left: {
      label: "Let them go.",
      meters: { chest: "+m", approval: "-m" },
      result: "They go. Sunday afternoons are very quiet in Port Calder for a decade. The schools get new roofs."
    },
    right: {
      label: "Build the stadium.",
      meters: { approval: "+m", chest: "-s", party: "+s" },
      result: "The stadium opens with your name on a plaque near the gate. The team loses its first eleven games there."
    }
  },
  {
    id: "c3_the_visit",
    title: "A Visit from the President",
    tags: ["rituals", "press"],
    when: { rank: "mayor" },
    speaker: "narrator",
    background: "bg.hall",
    text: "The President comes to Port Calder for [[a shipyard speech|a factory opening|a fundraiser]]. The party wants you on stage; the Club, in the front row. The row [[costs votes|costs you votes|costs some votes]]. The stage [[costs Club favor|costs you Club favor|costs Club goodwill]].",
    left: {
      label: "Sit in the front row.",
      meters: { party: "+s", approval: "-m" },
      result: "You sit where the Club can see you. The President thanks the Mayor of Port Calder, and mispronounces your name."
    },
    right: {
      label: "Stand on the stage.",
      meters: { approval: "+m", party: "-m" },
      result: "You stand behind the President for forty minutes, nodding. The picture is on every front page. The Club frames it, coldly."
    }
  },
  {
    id: "c3_the_budget_cut",
    title: "The Cut",
    tags: ["orders", "money"],
    when: { rank: "mayor" },
    speaker: "ada",
    slots: { ward: { pool: "ward" } },
    background: "bg.office",
    text: "{ada} says the city is [[thirty|forty|fifty-five]] million short. Cut the [[libraries|parks|bus routes]] in {ward}, or the payroll of your election workers. Services cost votes. Payroll [[costs Club favor|costs you Club favor|costs Club goodwill]].",
    left: {
      label: "Cut the services.",
      meters: { approval: "-m", chest: "+m" },
      result: "The cuts close doors on Mondays and Tuesdays. Children study at the laundromat. The payroll stays exactly where it was."
    },
    right: {
      label: "Cut the payroll.",
      meters: { party: "-m", chest: "+m" },
      result: "Four hundred city jobs disappear. The Club counts every one of them, and every family, and every vote."
    }
  },
  {
    id: "c3_the_police_union",
    title: "The Contract",
    tags: ["orders", "law"],
    when: { rank: "mayor" },
    speaker: "narrator",
    slots: { cop: { person: "cop" } },
    background: "bg.office",
    text: "{cop} of the police union wants [[a raise|more overtime|a new pension]] before the election, endorsing whoever signs. The city can't quite afford it. Signing [[costs money|costs cash|costs you money]]. Waiting [[costs Club favor|costs you Club favor|costs Club goodwill]].",
    left: {
      label: "Sign it.",
      meters: { party: "+m", chest: "-m" },
      result: "You sign at a press conference with {cop} beside you. The budget office lights a candle and starts counting."
    },
    right: {
      label: "Make them wait.",
      meters: { chest: "+s", approval: "-s", party: "-s" },
      result: "{cop} endorses no one, loudly. Squad cars write more tickets in your best wards that month, by coincidence."
    }
  },
  {
    id: "c3_the_heat_wave",
    title: "The Heat Wave",
    tags: ["orders", "home"],
    when: { rank: "mayor" },
    speaker: "narrator",
    background: "bg.street",
    text: "Over a hundred degrees for [[four|six|five]] days, and the east side's old people aren't answering phones. A press conference [[costs votes|costs you votes|costs some votes]], and maybe lives. Door to door [[costs money|costs cash|costs you money]].",
    left: {
      label: "Hold a press conference.",
      meters: { approval: "-m", chest: "+s" },
      result: "You announce the cooling centers on every channel. The people who needed to hear it did not have television."
    },
    right: {
      label: "Send city workers door to door.",
      meters: { approval: "+m", chest: "-s" },
      result: "Every city worker in Port Calder knocks on doors for three days. They find a lot of people in time."
    }
  },

  // ---- Any rank ----
  {
    id: "c3_the_old_friend",
    title: "An Old Friend",
    tags: ["home", "favors"],
    speaker: "narrator",
    slots: { voterman: { person: "voterman" } },
    background: "bg.diner",
    text: "{voterman}, your oldest friend, [[lost his plant job|lost his license|got out of prison]] and needs [[work|a place to stay|a reference]]. A city job [[risks scandal|invites scandal|risks a scandal]]. A written reference [[costs money|costs cash|costs you money]].",
    left: {
      label: "Get him a city job.",
      meters: { party: "+m", scandal: "+m" },
      result: "He starts in Streets and Sanitation on Monday. He tells everyone who got him the job, which is the problem."
    },
    right: {
      label: "Vouch for him in writing.",
      meters: { approval: "+s", chest: "-m" },
      result: "You write the reference and mean every word. He gets the job. He calls every Christmas to say so."
    }
  },
  {
    id: "c3_the_anonymous_letter",
    title: "An Anonymous Letter",
    tags: ["law", "press"],
    speaker: "narrator",
    slots: { street: { pool: "street" } },
    background: "bg.office",
    text: "An anonymous letter on [[an old typewriter|city stationery|a menu]] from {street} says someone in your office takes money from [[contractors|the towing company|a nightclub]]. Tossing it [[risks scandal|invites scandal|risks a scandal]]. Digging [[costs money|costs cash|costs you money]].",
    left: {
      label: "Throw it away.",
      meters: { scandal: "+m", party: "+s", chest: "+s" },
      result: "The letter goes in the trash. A copy of it goes to {delia}, from the same typewriter, the next week."
    },
    right: {
      label: "Investigate quietly.",
      meters: { scandal: "-s", chest: "-s" },
      result: "You find the someone. It is your newest staffer. You let them resign, quietly, and keep the letter in a safe."
    }
  },
  {
    id: "c3_the_portrait",
    title: "Your Portrait",
    tags: ["rituals", "money"],
    when: { rank: { min: "alderman" } },
    speaker: "narrator",
    background: "bg.hall",
    text: "Every [[alderman|council officer|ward boss]] gets a hallway portrait. The Club's painter charges [[ten|eight|twelve]] thousand and makes everyone look like the Chairman. A photo [[costs Club favor|costs you Club favor|costs Club goodwill]]. The painter [[costs money|costs cash|costs you money]].",
    left: {
      label: "Hang a photograph.",
      meters: { chest: "+s", party: "-s" },
      result: "Your photograph hangs between two oil paintings. It looks like a mistake. Tour groups stop and point at it."
    },
    right: {
      label: "Sit for the painter.",
      meters: { chest: "-m", party: "+m" },
      result: "You sit for six afternoons. The portrait has your nose and the Chairman's chin. Everyone at the Club calls it a fine likeness."
    }
  },
  {
    id: "c3_the_birthday",
    title: "Happy Birthday",
    tags: ["rituals", "club"],
    speaker: "narrator",
    slots: { pol: { person: "pol" } },
    background: "bg.club",
    text: "It's {pol}'s [[sixtieth|seventieth|fiftieth]] at the Club. Everyone gives an envelope, and the sizes are discussed [[at length|by name|in the kitchen]]. A card [[costs Club favor|costs you Club favor|costs Club goodwill]]. A thick envelope [[costs money|costs cash|costs you money]].",
    left: {
      label: "A card and a handshake.",
      meters: { party: "-s", chest: "+s" },
      result: "You give a card with a nice note. {pol} reads it, smiles, and puts it with the other cards, at the bottom."
    },
    right: {
      label: "A thick envelope.",
      meters: { party: "+m", chest: "-m" },
      result: "{pol} weighs the envelope in {pol.his} hand without opening it. That is how you know it was the right size."
    }
  },
  {
    id: "c3_the_reunion",
    title: "The Reunion",
    tags: ["home", "rituals"],
    speaker: "narrator",
    slots: { street: { pool: "street" } },
    background: "bg.home",
    text: "Your [[high school|college|old neighborhood]] reunion is Saturday on {street}, and everyone wants favors for [[their kids|their parking|a cousin's permit]]. Going [[costs money|costs cash|costs you money]]. Staying home [[costs votes|costs you votes|costs some votes]].",
    left: {
      label: "Go and work the room.",
      meters: { approval: "+m", chest: "-s" },
      result: "You remember every name. You leave with forty requests and a promise to fix a parking ticket in another city."
    },
    right: {
      label: "Stay home.",
      meters: { approval: "-m", scandal: "-s", chest: "+s" },
      result: "You stay home. The reunion talks about you anyway, for most of the evening, mostly inaccurately."
    }
  },
  {
    id: "c3_the_church_bulletin",
    title: "The Bulletin",
    tags: ["rituals", "press"],
    speaker: "narrator",
    background: "bg.church",
    text: "The [[parish|synagogue|Baptist church]] bulletin wants a holiday ad. Last year, a half page; your opponent bought [[a full page|the back cover|two pages]]. Half again [[costs votes|costs you votes|costs some votes]]. Bigger [[costs money|costs cash|costs you money]].",
    left: {
      label: "Buy the half page again.",
      meters: { chest: "-s", approval: "-m" },
      result: "Your half page faces your opponent's full one. Readers compare them during the sermon."
    },
    right: {
      label: "Buy the bigger ad.",
      meters: { chest: "-s", approval: "+m" },
      result: "Your face is on the back of every bulletin for a month. The ushers fold it face-in. The congregation turns it over."
    }
  },
  {
    id: "c3_the_cousin",
    title: "A Cousin",
    tags: ["home", "favors"],
    speaker: "narrator",
    slots: { job: { pool: "job" } },
    background: "bg.home",
    text: "Your cousin wants the opening for {job}, and your [[mother|aunt|grandmother]] has called [[three times|twice before lunch|every night]]. Saying no [[costs votes|costs you votes|costs some votes]] at home. A call [[risks scandal|invites scandal|risks a scandal]].",
    left: {
      label: "Say you can't.",
      meters: { scandal: "-m", approval: "-m" },
      result: "You say no. The family says nothing at Sunday dinner, which takes a great deal of effort, and they want you to see it."
    },
    right: {
      label: "Make a call.",
      meters: { scandal: "+m", party: "+m" },
      result: "Your cousin starts Monday. The family tells everyone at church. Everyone at church starts calling your office."
    }
  },
  {
    id: "c3_the_flood",
    title: "The Flood",
    tags: ["orders", "precinct"],
    speaker: "narrator",
    slots: { ward: { pool: "ward" } },
    background: "bg.street",
    text: "The river rose overnight: [[two hundred|four hundred|ninety]] basements in {ward} flooded. Sandbags sit in a warehouse opening at [[nine|eight|ten]]. It's six. Breaking the lock [[risks scandal|invites scandal|risks a scandal]]. Waiting [[costs votes|costs you votes|costs some votes]].",
    left: {
      label: "Break the lock.",
      meters: { approval: "+m", scandal: "+s" },
      result: "You break the lock with a crowbar from your own trunk. A TV crew films you doing it. The clip makes you famous for a week."
    },
    right: {
      label: "Wait for the warehouse.",
      meters: { approval: "-m", scandal: "-s" },
      result: "The sandbags come out when the warehouse opens. By then the basements are lakes. The ward remembers the time on the clock."
    }
  },
  {
    id: "c3_the_tip",
    title: "A Tip",
    tags: ["press", "rivals"],
    speaker: "narrator",
    slots: { pol: { person: "pol" } },
    background: "bg.diner",
    text: "You know something about {pol}: [[a second family|a second set of books|a summer house the city paid for]]. {delia} would love to have it. Telling her costs Club favor. Keeping it costs a story voters would cheer.",
    left: {
      label: "Keep it to yourself.",
      meters: { party: "+s", approval: "-s" },
      result: "You keep it. {pol} goes on having no idea what you know. That is the whole favor, and {pol.he} will never thank you for it."
    },
    right: {
      label: "Tell {delia}.",
      meters: { party: "-m", approval: "+s" },
      cast: { delia: { bond: 1 } },
      result: "It runs Sunday. {pol} resigns Wednesday. On Thursday the Club starts asking who {delia}'s friends are."
    }
  },
  {
    id: "c3_the_lunch_bill",
    title: "The Lunch Bill",
    tags: ["money", "favors"],
    speaker: "narrator",
    slots: { builder: { person: "builder" } },
    background: "bg.diner",
    text: "{builder} picks up lunch [[for the third time|for the fourth time|before you can reach]]. It's only lunch, until it's [[a ham|a weekend|a car]]. Letting him pay [[risks scandal|invites scandal|risks a scandal]]. Paying [[costs money|costs cash|costs you money]].",
    left: {
      label: "Let him pay.",
      meters: { chest: "+m", scandal: "+m" },
      result: "Lunch is on {builder}, again. You will be asked about lunch someday, under oath, and you know it."
    },
    right: {
      label: "Pay next time.",
      meters: { chest: "-m", scandal: "-m" },
      result: "You pay the next four lunches yourself. {builder} looks hurt each time, as if you had refused a hug."
    }
  },
  {
    id: "c3_the_doctor",
    title: "The Doctor",
    tags: ["home"],
    when: { age: { min: 50 } },
    speaker: "narrator",
    slots: { street: { pool: "street" } },
    background: "bg.home",
    text: "Your doctor on {street} looks at your [[blood pressure|cholesterol|heart tracing]] for a long time. [[Less coffee|Fewer dinners|More sleep]], she says, or else. A month off costs votes and Club favor. Ignoring her costs money in dinners, and maybe more.",
    left: {
      label: "Take a month off.",
      meters: { approval: "-m", party: "-m", chest: "+m" },
      result: "You take a month at a lake. The ward runs fine without you, which is the worst part of the vacation."
    },
    right: {
      label: "Ignore her.",
      meters: { approval: "+m", party: "+m", chest: "-m" },
      result: "You go to four dinners that week. At the fourth one, the room tilts for a second, and then it doesn't."
    }
  },
  {
    id: "c3_the_bribe_test",
    title: "A Very Nice Man",
    tags: ["law", "money"],
    when: { rank: { min: "captain" } },
    speaker: "narrator",
    slots: { sum: { pool: "sum", tags: ["small"] } },
    background: "bg.diner",
    text: "A nice man [[you've never met|from out of town|in a new hat]] wants help with a [[liquor license|zoning question|parking lot]] for {sum}. He has [[a new mustache|very clean shoes|a humming briefcase]]. Taking it [[risks scandal|invites scandal|risks a scandal]]. No [[costs money|costs cash|costs you money]].",
    left: {
      label: "Say no, politely.",
      meters: { chest: "-s", scandal: "-s" },
      result: "He thanks you and leaves. Six months later you see him on the news, testifying against two aldermen who said yes."
    },
    right: {
      label: "Take the envelope.",
      meters: { chest: "+m", scandal: "+m" },
      result: "You take it. He thanks you, and the briefcase stops humming. You think about the briefcase for a long time."
    }
  },
  {
    id: "c3_the_swearing_in",
    title: "The Oath",
    tags: ["rituals", "club"],
    when: { rank: { min: "captain" } },
    speaker: "narrator",
    background: "bg.hall",
    text: "The [[new judges|new aldermen|new captains]] are sworn in, one your opponent's [[campaign manager|brother|biggest donor]]. The Club wants you holding the Bible. Holding it [[costs votes|costs you votes|costs some votes]]. Regrets cost Club favor.",
    left: {
      label: "Hold the Bible.",
      meters: { party: "+m", approval: "-s" },
      result: "You hold the Bible and smile for the camera. Your opponent's man squeezes your hand during the oath, quite hard."
    },
    right: {
      label: "Send your regrets.",
      meters: { party: "-s", approval: "+s" },
      result: "You send flowers and a note. The new officeholder keeps the note and frames it. It is very gracious, and a little cold."
    }
  },
  {
    id: "c3_the_storefront",
    title: "The Storefront",
    tags: ["precinct", "money"],
    when: { rank: { min: "captain" } },
    speaker: "narrator",
    slots: { street: { pool: "street" } },
    background: "bg.street",
    text: "There is an empty storefront on {street} that would make a good ward office. The landlord would give you [[a year free|a very good rate|the space for a handshake]], and he has a [[building permit|liquor license|zoning variance]] pending.",
    left: {
      label: "Take the handshake.",
      meters: { chest: "+s", scandal: "+s" },
      result: "The ward office opens with balloons. The landlord's permit is approved the same week, by somebody, somehow."
    },
    right: {
      label: "Pay the full rent.",
      meters: { chest: "-m", scandal: "-s" },
      result: "You pay full rent. The landlord's permit waits in line like everyone else's. He sends a letter about the radiator."
    }
  },
  {
    id: "c3_the_volunteer",
    title: "The Eager One",
    tags: ["precinct", "home"],
    when: { rank: { min: "captain" } },
    speaker: "narrator",
    slots: { voter: { person: "voter" } },
    background: "bg.precinct",
    text: "{voter}, [[nineteen|twenty-two|seventeen]], has read about [[civics|the Constitution|reform]] and asks what the Club believes in. A clipboard [[costs votes|costs you votes|costs some votes]], later. The truth [[costs Club favor|costs you Club favor|costs Club goodwill]].",
    left: {
      label: "Give {voter.him} a clipboard.",
      meters: { party: "+m", approval: "-m" },
      result: "{voter.he|cap} knocks on two hundred doors and stops asking questions. You remember being that age."
    },
    right: {
      label: "Tell {voter.him} the truth.",
      meters: { approval: "+m", party: "-m" },
      result: "You tell {voter.him} it believes in winning, and in turkeys, and in itself. {voter.he|cap} keeps volunteering anyway, and takes notes."
    }
  },
  {
    id: "c3_the_handshake_line",
    title: "The Receiving Line",
    tags: ["rituals", "rivals"],
    when: { rank: { min: "alderman" } },
    speaker: "narrator",
    slots: { pol: { person: "pol" } },
    background: "bg.hall",
    text: "In the receiving line at [[the St. Casimir's festival|the harbor dinner|the police memorial]] you stand by {pol}, who called you [[a crook|a puppet|a disgrace]] on TV. Turning away [[costs votes|costs you votes|costs some votes]]. A handshake [[costs Club favor|costs you Club favor|costs Club goodwill]].",
    left: {
      label: "Turn your back.",
      meters: { party: "+m", approval: "-m" },
      result: "You turn and talk to the bishop. The photographers get your back and {pol}'s outstretched hand. It ages badly."
    },
    right: {
      label: "Shake hands warmly.",
      meters: { approval: "+m", party: "-m" },
      result: "You shake hands and say something about the weather. The photograph runs with the caption Old Rivals. It ages well."
    }
  },
  {
    id: "c3_the_garage_sale",
    title: "Selling the Signs",
    tags: ["money", "home"],
    speaker: "narrator",
    slots: { street: { pool: "street" } },
    background: "bg.home",
    text: "Your garage holds [[four hundred|six hundred|a thousand]] old yard signs, and the [[campaign|household|car]] needs money. A sign collector on {street} wants them. Keeping them [[costs money|costs cash|costs you money]]. Selling [[costs votes|costs you votes|costs some votes]].",
    left: {
      label: "Keep them for next time.",
      meters: { chest: "-s", approval: "+s" },
      result: "You keep them. Every election you put the old ones back up. People like that you never change."
    },
    right: {
      label: "Sell them.",
      meters: { chest: "+m", approval: "-s" },
      result: "Your old signs end up in a bar in another city, framed. People take pictures with them. It is a strange kind of fame."
    }
  },
  {
    id: "c3_the_courtesy_call",
    title: "A Courtesy Call",
    tags: ["club", "rivals"],
    when: { rank: { min: "alderman" } },
    speaker: "narrator",
    slots: { pol: { person: "pol" } },
    background: "bg.office",
    text: "{pol} from the suburbs wants your help with a [[highway ramp|commuter rail stop|shopping mall]] at the city line. It would take [[jobs|shoppers|a park]] from your ward. Saying no costs a donor. Helping pays well, and costs your ward's votes.",
    left: {
      label: "Say no, nicely.",
      meters: { approval: "+s", chest: "-s" },
      result: "You say no, nicely. {pol} builds it anyway, a mile farther out, and holds a ribbon-cutting with your name in the speech."
    },
    right: {
      label: "Help, for a price.",
      meters: { chest: "+m", approval: "-m" },
      result: "{pol} gets the ramp. Your campaign gets a check from a suburb you have never visited. Your ward gets the traffic."
    }
  }
]);
