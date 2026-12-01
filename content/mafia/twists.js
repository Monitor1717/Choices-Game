// Twists: one sentence and one extra meter move that the engine can attach to a card
// that allows them (DESIGN.md 20.3). On those cards the restrained choice is on the
// left and the forceful choice is on the right, so a twist can raise the price of
// either without knowing the card. Lines are 80 characters at most.
Game.pack("mafia").twists([

  // ---- Watched ----
  {
    id: "tw_patrol_car",
    fits: ["collections", "scores", "disputes", "rivals"],
    when: { meters: { heat: { min: 40 } } },
    weight: 10,
    text: "A patrol car has been parked on the corner since noon.",
    right: { heat: "+s" }
  },
  {
    id: "tw_new_detective",
    fits: ["law", "scores", "vice"],
    when: { meters: { heat: { min: 50 } } },
    weight: 8,
    text: "There's a new detective at the Fourth, and he's ambitious.",
    right: { heat: "+s" }
  },
  {
    id: "tw_camera",
    fits: ["scores", "collections"],
    weight: 6,
    text: "The bank across the street has just put in a camera.",
    right: { heat: "+s" }
  },
  {
    id: "tw_the_van",
    fits: ["law", "money", "vice"],
    when: { meters: { heat: { min: 55 } } },
    weight: 8,
    text: "A plumber's van has been parked outside for a week. No plumber.",
    left: { heat: "-s" },
    right: { heat: "+s" }
  },

  // ---- Watching you ----
  {
    id: "tw_crumbs_watching",
    fits: ["crew", "orders", "collections"],
    weight: 10,
    text: "{crumbs} is watching from the bakery window.",
    left: { loyalty: "+s" },
    right: { respect: "+s" }
  },
  {
    id: "tw_kids_watching",
    fits: ["collections", "disputes", "rivals"],
    weight: 8,
    text: "Three kids from the corner are watching to see what you do.",
    left: { respect: "-s" },
    right: { respect: "+s" }
  },
  {
    id: "tw_the_old_women",
    fits: ["home", "rituals", "favors"],
    weight: 8,
    text: "The old women on the stoop have stopped talking to listen.",
    left: { respect: "+s" },
    right: { heat: "+s" }
  },
  {
    id: "tw_reporter",
    fits: ["law", "rituals", "rivals"],
    when: { meters: { respect: { min: 50 } } },
    weight: 5,
    text: "A newspaper reporter has been asking around about you.",
    right: { heat: "+s" }
  },

  // ---- Money ----
  {
    id: "tw_short_week",
    fits: ["collections", "money", "crew"],
    when: { meters: { cash: { max: 40 } } },
    weight: 10,
    text: "You're short this week, and everybody can tell.",
    left: { cash: "-s" },
    right: { cash: "+s" }
  },
  {
    id: "tw_flush",
    fits: ["money", "vice", "favors"],
    when: { meters: { cash: { min: 60 } } },
    weight: 8,
    text: "You're flush, and you've been dressing like it.",
    left: { respect: "-s" },
    right: { heat: "+s" }
  },
  {
    id: "tw_tax_season",
    fits: ["money", "law"],
    when: { season: "spring" },
    weight: 10,
    text: "It's April, and the government is counting.",
    right: { heat: "+s" }
  },
  {
    id: "tw_christmas",
    fits: ["collections", "favors", "home", "crew"],
    when: { season: "winter" },
    weight: 10,
    text: "It's the week before Christmas. Everybody is broke and generous.",
    left: { loyalty: "+s" },
    right: { respect: "-s" }
  },

  // ---- Weather and the city ----
  {
    id: "tw_heat_wave",
    fits: ["disputes", "collections", "scores"],
    when: { season: "summer" },
    weight: 10,
    text: "It's ninety-six degrees, and tempers are short.",
    right: { heat: "+s" }
  },
  {
    id: "tw_snow",
    fits: ["scores", "orders"],
    when: { season: "winter" },
    weight: 8,
    text: "It's snowing hard. Every footprint will still be there tomorrow.",
    right: { heat: "+s" }
  },
  {
    id: "tw_election",
    fits: ["law", "vice", "money"],
    when: { season: "autumn" },
    weight: 8,
    text: "It's an election year. The district attorney needs a headline.",
    left: { heat: "-s" },
    right: { heat: "+s" }
  },
  {
    id: "tw_feast_week",
    fits: ["rituals", "crew", "home"],
    when: { season: "summer" },
    weight: 8,
    text: "It's feast week. The whole neighborhood is outside, and sober.",
    right: { respect: "+s" }
  },

  // ---- People ----
  {
    id: "tw_renzo_along",
    fits: ["scores", "collections", "disputes"],
    when: { cast: { renzo: { status: "active", bond: { min: 1 } } } },
    weight: 8,
    text: "{renzo} came along to keep you company.",
    left: { respect: "-s" },
    right: { loyalty: "+s" }
  },
  {
    id: "tw_renzo_owes",
    fits: ["money", "favors"],
    when: { cast: { renzo: { status: "active", bond: { max: -1 } } } },
    weight: 6,
    text: "{renzo} heard about this before you did, and has opinions.",
    right: { loyalty: "-s" }
  },
  {
    id: "tw_bernie_waiting",
    fits: ["orders", "crew", "scores"],
    when: { cast: { bernie: { status: "active" } } },
    weight: 8,
    text: "{bernie} is waiting at home with dinner, again.",
    left: { loyalty: "-s" },
    right: { cash: "+s" }
  },
  {
    id: "tw_deacon_asked",
    fits: ["orders", "favors", "disputes"],
    weight: 6,
    text: "Word is that {deacon} asked about this personally.",
    left: { loyalty: "-s" },
    right: { loyalty: "+s" }
  },
  {
    id: "tw_okoro_nearby",
    fits: ["law", "scores", "money"],
    when: { meters: { heat: { min: 45 } } },
    weight: 5,
    text: "{okoro} was seen having lunch two doors down.",
    left: { heat: "-s" },
    right: { heat: "+s" }
  },
  {
    id: "tw_prokop_on_shift",
    fits: ["law", "vice", "collections"],
    when: { flags: { has: ["owes_prokop"] } },
    weight: 8,
    text: "{prokop} is on shift tonight, and you're paid up.",
    right: { heat: "-s" }
  },
  {
    id: "tw_decimal_owed",
    fits: ["money", "vice"],
    when: { flags: { has: ["owes_decimal"] } },
    weight: 8,
    text: "You still owe {decimal}, and he knows to the dollar.",
    left: { cash: "-s" },
    right: { cash: "-s" }
  },
  {
    id: "tw_handshakes_crew",
    fits: ["rivals", "disputes", "scores"],
    weight: 6,
    text: "Some of {tramontana}'s people are drinking across the street.",
    right: { heat: "+s", respect: "+s" }
  },

  // ---- Your reputation ----
  {
    id: "tw_known_violent",
    fits: ["collections", "disputes", "rivals"],
    when: { count: { style_violent: { min: 3 } } },
    weight: 10,
    text: "People here have heard what you do to people.",
    left: { respect: "+s" },
    right: { heat: "+s" }
  },
  {
    id: "tw_known_greedy",
    fits: ["money", "collections", "crew"],
    when: { count: { style_greedy: { min: 3 } } },
    weight: 10,
    text: "Everybody here has heard you count twice.",
    left: { loyalty: "+s" },
    right: { loyalty: "-s" }
  },
  {
    id: "tw_known_generous",
    fits: ["favors", "home", "crew"],
    when: { count: { style_generous: { min: 3 } } },
    weight: 10,
    text: "Everybody here has heard you're a soft touch.",
    left: { cash: "-s" },
    right: { respect: "+s" }
  },
  {
    id: "tw_known_quiet",
    fits: ["law", "orders", "crew"],
    when: { count: { style_quiet: { min: 3 } } },
    weight: 10,
    text: "You have a name for keeping your mouth shut.",
    left: { loyalty: "+s" },
    right: { respect: "-s" }
  },
  {
    id: "tw_rising",
    fits: ["crew", "rivals", "orders"],
    when: { meters: { respect: { min: 65 } } },
    weight: 8,
    text: "People have started saying your name like it means something.",
    left: { loyalty: "+s" },
    right: { respect: "+s" }
  },
  {
    id: "tw_slipping",
    fits: ["crew", "collections", "disputes"],
    when: { meters: { respect: { max: 35 } } },
    weight: 8,
    text: "Lately people finish your sentences for you.",
    left: { respect: "-s" },
    right: { respect: "+s" }
  },

  // ---- Wave 2: seasons, ranks, cast, and state ----
  {
    id: "tw_rain",
    fits: ["scores", "collections"],
    when: { season: "autumn" },
    weight: 6,
    text: "It has rained for three days. Nobody is out, including witnesses.",
    right: { heat: "-s" }
  },
  {
    id: "tw_payday",
    fits: ["collections", "money"],
    weight: 8,
    text: "It's Friday. Everybody on the block just got paid.",
    right: { cash: "+s" }
  },
  {
    id: "tw_monday",
    fits: ["collections", "money"],
    weight: 6,
    text: "It's Monday morning. Nobody has money on a Monday.",
    left: { cash: "-s" },
    right: { heat: "+s" }
  },
  {
    id: "tw_june_weddings",
    fits: ["rituals", "favors", "home"],
    when: { season: "summer" },
    weight: 6,
    text: "It's June, and you have three weddings this month.",
    left: { cash: "-s" }
  },
  {
    id: "tw_funeral_today",
    fits: ["rituals", "crew", "disputes"],
    weight: 6,
    text: "There was a funeral this morning. Everyone is still in black.",
    left: { loyalty: "+s" },
    right: { respect: "-s" }
  },
  {
    id: "tw_kid_along",
    fits: ["collections", "scores"],
    when: { rank: { max: "soldier" } },
    weight: 6,
    text: "Your cousin's kid is tagging along to learn the trade.",
    left: { loyalty: "+s" },
    right: { heat: "+s" }
  },
  {
    id: "tw_soldiers_listening",
    fits: ["crew", "disputes", "orders"],
    when: { rank: { min: "capo" } },
    weight: 8,
    text: "Two of your own soldiers are listening at the door.",
    left: { respect: "-s" },
    right: { respect: "+s" }
  },
  {
    id: "tw_table_hears",
    fits: ["rivals", "orders", "money"],
    when: { rank: "boss" },
    weight: 8,
    text: "The Table will hear about this by Sunday.",
    left: { respect: "-s" },
    right: { heat: "+s" }
  },
  {
    id: "tw_grand_jury",
    fits: ["law", "money", "orders"],
    when: { meters: { heat: { min: 60 } } },
    weight: 8,
    text: "A grand jury is sitting downtown this month.",
    left: { heat: "-s" },
    right: { heat: "+s" }
  },
  {
    id: "tw_too_old_to_run",
    fits: ["scores", "collections", "disputes"],
    when: { age: { min: 60 } },
    weight: 6,
    text: "You're too old to run from anybody anymore.",
    right: { heat: "+s" }
  },
  {
    id: "tw_youngest_here",
    fits: ["crew", "rivals", "disputes"],
    when: { age: { max: 25 } },
    weight: 6,
    text: "Everyone in the room is older than you, and acts like it.",
    left: { respect: "-s" },
    right: { respect: "+s" }
  },
  {
    id: "tw_dunleavy_friendly",
    fits: ["money", "scores"],
    when: { cast: { dunleavy: { status: "active", bond: { min: 1 } } } },
    weight: 6,
    text: "{dunleavy} has the pier six crew looking the other way.",
    right: { heat: "-s" }
  },
  {
    id: "tw_dunleavy_hostile",
    fits: ["money", "scores", "rivals"],
    when: { cast: { dunleavy: { status: "active", bond: { max: -1 } } } },
    weight: 6,
    text: "Somebody from the union is writing down license plates.",
    right: { heat: "+s" }
  },
  {
    id: "tw_photographer",
    fits: ["rituals", "crew", "home"],
    when: { meters: { heat: { min: 65 } } },
    weight: 8,
    text: "A man across the street is photographing everyone who comes in.",
    left: { heat: "-s" },
    right: { heat: "+s" }
  },
  {
    id: "tw_crumbs_doubts",
    fits: ["crew", "orders", "collections"],
    when: { cast: { crumbs: { status: "active", bond: { max: -1 } } } },
    weight: 6,
    text: "{crumbs} has made it clear he expects you to fail.",
    left: { loyalty: "-s" },
    right: { respect: "+s" }
  },
  {
    id: "tw_crumbs_vouches",
    fits: ["crew", "orders", "collections"],
    when: { cast: { crumbs: { status: "active", bond: { min: 2 } } } },
    weight: 6,
    text: "{crumbs} told the whole bakery he trusts you with this.",
    left: { loyalty: "+s" }
  },
  {
    id: "tw_counting_chairs",
    fits: ["orders", "crew", "rivals"],
    when: { flags: { has: ["arc_deacon_health"], lacks: ["chair_empty"] } },
    weight: 8,
    text: "With {deacon} slowing down, everyone is counting chairs.",
    left: { loyalty: "+s" },
    right: { respect: "+s" }
  },
  {
    id: "tw_dock_war_on",
    fits: ["money", "scores", "rivals"],
    when: { flags: { has: ["dock_war"] } },
    weight: 8,
    text: "The dock war has every pier crawling with union men.",
    right: { heat: "+s" }
  },
  {
    id: "tw_auditions",
    fits: ["orders", "rivals", "crew"],
    when: { flags: { has: ["chair_empty"] }, rank: { min: "underboss" } },
    weight: 8,
    text: "The chair is empty, and every captain is auditioning.",
    left: { respect: "-s" },
    right: { respect: "+s" }
  },
  {
    id: "tw_loud_money",
    fits: ["money", "vice"],
    when: { meters: { cash: { min: 75 } } },
    weight: 6,
    text: "Your name has been on a lot of envelopes lately.",
    right: { heat: "+s" }
  },
  {
    id: "tw_bus_token",
    fits: ["money", "favors", "collections"],
    when: { meters: { cash: { max: 20 } } },
    weight: 8,
    text: "You have eleven dollars and a bus token.",
    left: { cash: "-s" },
    right: { cash: "+s" }
  },
  {
    id: "tw_crew_devoted",
    fits: ["crew", "orders"],
    when: { meters: { loyalty: { min: 70 } } },
    weight: 6,
    text: "The crew would walk into the harbor if you asked.",
    left: { loyalty: "+s" },
    right: { respect: "+s" }
  },
  {
    id: "tw_crew_cold",
    fits: ["crew", "orders", "collections"],
    when: { meters: { loyalty: { max: 30 } } },
    weight: 8,
    text: "Nobody on the crew has returned your calls this week.",
    left: { respect: "-s" },
    right: { loyalty: "-s" }
  },
  {
    id: "tw_saint_joseph",
    fits: ["rituals", "home", "favors"],
    when: { season: "spring" },
    weight: 6,
    text: "The Saint Joseph's Day tables are set up on every block.",
    left: { cash: "-s" },
    right: { respect: "-s" }
  },
  {
    id: "tw_fireworks",
    fits: ["scores", "collections", "disputes"],
    when: { season: "summer" },
    weight: 6,
    text: "It's the Fourth of July. Fireworks cover a lot of noise.",
    right: { heat: "-s" }
  },
  {
    id: "tw_big_game",
    fits: ["vice", "money"],
    when: { season: "winter" },
    weight: 6,
    text: "It's the week of the big game. Every bookie in town is nervous.",
    right: { cash: "+s" }
  },
  {
    id: "tw_cleanup",
    fits: ["law", "favors", "vice"],
    when: { season: "autumn" },
    weight: 6,
    text: "The new mayor promised a cleanup, and needs to show one.",
    left: { heat: "-s" },
    right: { heat: "+s" }
  },
  {
    id: "tw_garbage_strike",
    fits: ["scores", "money"],
    weight: 4,
    text: "The garbage strike is in its second week. Nobody looks at anything.",
    right: { heat: "-s" }
  },
  {
    id: "tw_mother_window",
    fits: ["home", "favors", "rituals"],
    weight: 6,
    text: "Your mother is watching from the window across the street.",
    left: { loyalty: "+s" },
    right: { respect: "-s" }
  },
  {
    id: "tw_priest_passing",
    fits: ["rituals", "disputes", "collections"],
    weight: 6,
    text: "Father Mulcahy is walking by, and he waves.",
    left: { respect: "+s" },
    right: { respect: "-s" }
  },
  {
    id: "tw_lawyer_paid",
    fits: ["law", "orders"],
    when: { flags: { has: ["did_pay_retainer"] } },
    weight: 8,
    text: "Your lawyer is on retainer, and bored.",
    right: { heat: "-s" }
  },
  {
    id: "tw_full_moon",
    fits: ["disputes", "vice"],
    weight: 4,
    text: "It's a full moon. The bartenders say it brings out the worst.",
    right: { heat: "+s" }
  },

  // ---- Wave 3: new origins, late years, ranks, seasons, meters, and cast ----
  {
    id: "tw_front_dinner_rush",
    fits: ["money", "collections"],
    when: { origin: "front" },
    weight: 6,
    text: "It's the dinner rush, and your own restaurant is watching.",
    left: { cash: "+s" },
    right: { respect: "-s" }
  },
  {
    id: "tw_front_regulars",
    fits: ["home", "disputes"],
    when: { origin: "front" },
    weight: 5,
    text: "Your Friday regulars are at the next table, pretending not to listen.",
    right: { respect: "-s" }
  },
  {
    id: "tw_front_books_open",
    fits: ["law", "money"],
    when: { origin: "front", flags: { has: ["front_family_books"] } },
    weight: 8,
    text: "The second drawer is fat tonight, and the bank closes at five.",
    right: { heat: "+s" }
  },
  {
    id: "tw_ci_shoe",
    fits: ["law", "crew"],
    when: { origin: "ci", flags: { has: ["fed_contact"] } },
    weight: 7,
    text: "Okoro's number is in your shoe, and your shoe is pinching.",
    left: { heat: "-s" },
    right: { loyalty: "+s" }
  },
  {
    id: "tw_ci_tuesday",
    fits: ["law", "favors"],
    when: { origin: "ci", flags: { has: ["fed_contact"] } },
    weight: 6,
    text: "It's Tuesday. Okoro will ask what you have.",
    right: { heat: "-s" }
  },
  {
    id: "tw_ci_wired",
    fits: ["crew", "rituals", "orders"],
    when: { flags: { has: ["fed_contact"] }, count: { wire_risk: { min: 2 } } },
    weight: 8,
    text: "You're wearing the wire under your shirt, and it itches.",
    left: { loyalty: "-s" },
    right: { heat: "-s" }
  },
  {
    id: "tw_orphan_ring",
    fits: ["rituals", "rivals"],
    when: { origin: "orphan" },
    weight: 6,
    text: "You're wearing the old Corvaia ring today.",
    left: { loyalty: "+s" },
    right: { respect: "+s" }
  },
  {
    id: "tw_orphan_watched",
    fits: ["orders", "crew"],
    when: { origin: "orphan", cast: { deacon: { status: "active" } } },
    weight: 6,
    text: "One of the Deacon's men is at the bar, watching you in the mirror.",
    left: { loyalty: "+s" },
    right: { loyalty: "-s" }
  },
  {
    id: "tw_orphan_survivor",
    fits: ["rivals", "disputes"],
    when: { flags: { has: ["arc_orphan_heard"] } },
    weight: 7,
    text: "A Corvaia survivor is in town, and he knows where you drink.",
    right: { heat: "+s" }
  },
  {
    id: "tw_late_knees",
    fits: ["collections", "crew", "scores"],
    when: { age: { min: 58 } },
    weight: 6,
    text: "Your knees are bad today, and the stairs are long.",
    left: { respect: "-s" },
    right: { loyalty: "-s" }
  },
  {
    id: "tw_late_pills",
    fits: ["home", "orders"],
    when: { age: { min: 60 } },
    weight: 6,
    text: "You forgot your heart pills this morning.",
    right: { cash: "-s" }
  },
  {
    id: "tw_late_young_watch",
    fits: ["crew", "rivals"],
    when: { age: { min: 56 } },
    weight: 7,
    text: "The young guys are watching how you handle this.",
    left: { respect: "-s" },
    right: { respect: "+s" }
  },
  {
    id: "tw_late_grandkid",
    fits: ["home", "rituals"],
    when: { age: { min: 55 } },
    weight: 6,
    text: "Your grandchild is in the back seat, asking questions.",
    left: { loyalty: "+s" },
    right: { heat: "+s" }
  },
  {
    id: "tw_capo_envelope_due",
    fits: ["collections", "money"],
    when: { rank: "capo" },
    weight: 6,
    text: "Your envelope goes upstairs on Friday. It's light.",
    right: { loyalty: "-s" }
  },
  {
    id: "tw_boss_table",
    fits: ["orders", "rivals"],
    when: { rank: "boss" },
    weight: 6,
    text: "Two captains at the Table are waiting to see what you do.",
    left: { respect: "-s" },
    right: { loyalty: "-s" }
  },
  {
    id: "tw_ub_photo",
    fits: ["law", "orders"],
    when: { rank: "underboss" },
    weight: 6,
    text: "Your photograph moved up the FBI's wall last week.",
    right: { heat: "+s" }
  },
  {
    id: "tw_summer_heat",
    fits: ["disputes", "crew"],
    when: { season: "summer" },
    weight: 5,
    text: "It's ninety-five degrees and nobody's temper is holding.",
    right: { heat: "+s" }
  },
  {
    id: "tw_winter_storm",
    fits: ["scores", "collections"],
    when: { season: "winter" },
    weight: 5,
    text: "Snow is coming down hard. The plows aren't out yet.",
    left: { cash: "-s" },
    right: { heat: "-s" }
  },
  {
    id: "tw_spring_feast",
    fits: ["rituals", "home"],
    when: { season: "spring" },
    weight: 5,
    text: "The feast is this weekend, and the whole street will be out.",
    left: { respect: "+s" },
    right: { heat: "+s" }
  },
  {
    id: "tw_autumn_election",
    fits: ["law", "favors"],
    when: { season: "autumn" },
    weight: 5,
    text: "It's election season. Every councilman wants a favor.",
    right: { heat: "-s" }
  },
  {
    id: "tw_heat_high_van",
    fits: ["law", "scores", "vice"],
    when: { meters: { heat: { min: 70 } } },
    weight: 8,
    text: "The van with no plumber in it's parked across the street again.",
    left: { heat: "-s" },
    right: { heat: "+s" }
  },
  {
    id: "tw_cash_low_rent",
    fits: ["money", "home"],
    when: { meters: { cash: { max: 30 } } },
    weight: 7,
    text: "The rent is late, and the landlord has started calling.",
    right: { cash: "-s" }
  },
  {
    id: "tw_respect_low_laugh",
    fits: ["disputes", "rivals"],
    when: { meters: { respect: { max: 30 } } },
    weight: 7,
    text: "Somebody at the bar laughed when you came in.",
    left: { respect: "-s" },
    right: { respect: "+s" }
  },
  {
    id: "tw_loyalty_low_cold",
    fits: ["orders", "crew"],
    when: { meters: { loyalty: { max: 30 } } },
    weight: 7,
    text: "Upstairs has stopped returning your calls.",
    left: { loyalty: "+s" }
  },
  {
    id: "tw_renzo_drunk",
    fits: ["crew", "disputes"],
    when: { cast: { renzo: { status: "active", bond: { min: 1 } } } },
    weight: 5,
    text: "Renzo is with you, and Renzo has had three drinks.",
    left: { loyalty: "+s" },
    right: { heat: "+s" }
  },
  {
    id: "tw_crumbs_counting",
    fits: ["collections", "money"],
    when: { cast: { crumbs: { status: "active" } } },
    weight: 5,
    text: "Crumbs is counting the take at the next table, very slowly.",
    right: { loyalty: "-s" }
  },
  {
    id: "tw_okoro_gray_car",
    fits: ["law", "vice"],
    when: { cast: { okoro: { status: "active", bond: { max: -1 } } } },
    weight: 6,
    text: "Okoro's gray car went past twice in the last hour.",
    left: { heat: "-s" },
    right: { heat: "+s" }
  },
  {
    id: "tw_bernie_porch_light",
    fits: ["home", "vice"],
    when: { cast: { bernie: { status: "active" } } },
    weight: 5,
    text: "Bernie is waiting up, with the porch light on.",
    left: { loyalty: "+s" },
    right: { respect: "-s" }
  },
  {
    id: "tw_prokop_shift",
    fits: ["law", "scores"],
    when: { cast: { prokop: { status: "active", bond: { min: 1 } } } },
    weight: 6,
    text: "Prokop is on shift tonight, and owes you.",
    right: { heat: "-s" }
  },
  {
    id: "tw_dock_ally",
    fits: ["scores", "money"],
    when: { flags: { has: ["dock_ally"] } },
    weight: 6,
    text: "The Local is with you on this. The cranes will be slow.",
    right: { cash: "+s" }
  },
  {
    id: "tw_dock_war",
    fits: ["rivals", "scores"],
    when: { flags: { has: ["dock_war"] } },
    weight: 7,
    text: "The waterfront war is on. Every longshoreman is watching.",
    right: { heat: "+s" }
  },
  {
    id: "tw_gun_closet",
    fits: ["law", "home"],
    when: { flags: { has: ["did_keep_gun"] } },
    weight: 6,
    text: "The shoebox is still in your closet.",
    right: { heat: "+s" }
  },
  {
    id: "tw_vic_books",
    fits: ["money", "law"],
    when: { flags: { has: ["did_keep_vic_books"] } },
    weight: 6,
    text: "Vic's books are in your handwriting now.",
    right: { heat: "+s" }
  },
  {
    id: "tw_kid_watching",
    fits: ["crew", "collections"],
    when: { flags: { has: ["did_sponsor_kid"] } },
    weight: 6,
    text: "The kid you took off the corner is watching how you do it.",
    left: { respect: "+s" },
    right: { loyalty: "+s" }
  },
  {
    id: "tw_rain_funeral",
    fits: ["rituals", "home"],
    weight: 4,
    text: "It's raining, the way it always rains at the important ones.",
    left: { respect: "+s" }
  },
  {
    id: "tw_ballgame",
    fits: ["scores", "vice"],
    weight: 4,
    text: "The ballgame is in extra innings. Half the city is at a radio.",
    right: { heat: "-s" }
  },
  {
    id: "tw_newspaper_strike",
    fits: ["law", "disputes"],
    weight: 4,
    text: "The newspapers are on strike. Nothing gets printed this week.",
    right: { heat: "-s" }
  },
  {
    id: "tw_pier_payday",
    fits: ["money", "collections"],
    weight: 4,
    text: "It's payday on the piers. Everybody has cash in their pocket.",
    right: { cash: "+s" }
  },
  {
    id: "tw_front_critic",
    fits: ["home", "money"],
    when: { origin: "front" },
    weight: 4,
    text: "The Ledger's food critic is at table six, alone, taking notes.",
    left: { respect: "+s" },
    right: { heat: "+s" }
  },
  {
    id: "tw_late_doctor",
    fits: ["orders", "disputes"],
    when: { age: { min: 62 } },
    weight: 6,
    text: "Your doctor told you, twice, to avoid exactly this kind of thing.",
    right: { loyalty: "-s" }
  },
  {
    id: "tw_ci_handler_away",
    fits: ["vice", "scores"],
    when: { origin: "ci", flags: { has: ["fed_contact"] } },
    weight: 5,
    text: "Okoro is in Washington this week. Nobody is covering for you.",
    right: { heat: "+s" }
  }
]);
