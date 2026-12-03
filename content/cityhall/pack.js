// The City Hall pack manifest (DESIGN.md 14.21 and 23): meters, ranks, roles, the name
// denylist, and the art table. Data only. Every proper name in this pack is a working
// name and can be changed here and in the other content files without touching the engine.
Game.pack("cityhall").define({
  title: "City Hall",
  words: { pitch: "Fifty wards, a club above a bakery, and one career to spend at City Hall.",
    turn: "season", run: "career", chooseOrigin: "Choose another career", chooseTitle: "Whose career is next", drawn: "Drawn",
    // DESIGN.md 14.21: most careers here end at the ballot box, so death reads as Downfall.
    endingTypes: {
      death:    { one: "Downfall", many: "downfalls" },
      arrest:   { one: "Arrest", many: "arrests" },
      betrayal: { one: "Betrayal", many: "betrayals" }
    },
    assistHint: "Too fast, or too much to read? Assists in the menu slow the results and flag the risky moves.",
    assists: "Assists", assistAdvance: "Results move on by themselves", assistDanger: "Mark dangerous moves",
    installHint: "Add the game to your home screen. It opens full screen and plays with no connection.",
    turnPhone: "Turn your phone upright. Nobody reads a ballot sideways.",
    moveProgress: "Move progress",
    moveProgressHint: "Save your records, endings, and settings to a file, then load it on another device. The career in progress stays here.",
    exportProgress: "Save to a file",
    importProgress: "Load from a file",
    importConfirm: "Replace the records on this device with the ones in the file? What is here now will be gone.",
    importYes: "Replace them",
    importNo: "Keep these",
    importDone: "Records loaded. Every career in the file is on this device now.",
    importWrongPack: "That file is from a different game. Nothing was changed.",
    importNewer: "That file was saved by a newer version of the game. Update this one, then try again.",
    importUnreadable: "That file cannot be read. It may be damaged, or not a save. Nothing was changed." },

  // Succession (DESIGN.md 14.9): only characters with these memories carry a grudge
  // or a favor into the next career (cast.js).
  succession: { carry: [
    { when: { bond: { max: -2 } }, bond: -1, remember: "the_last_one" },
    { when: { bond: { min: 2 } }, bond: 1, remember: "for_the_last_one" }
  ] },

  // DESIGN.md 23.2.
  meters: [
    { id: "scandal", name: "Scandal", wants: "down", art: "meter.scandal",
      bands: ["Unknown", "Mentioned", "Quoted", "Headline", "Front Page"],
      ends: { min: "forgettable", max: "perp_walk" } },
    { id: "chest", name: "War Chest", wants: "up", art: "meter.chest",
      bands: ["Broke", "Lean", "Funded", "Flush", "Awash"],
      ends: { min: "outspent", max: "follow_the_money" } },
    { id: "approval", name: "Approval", wants: "up", art: "meter.approval",
      bands: ["Loathed", "Doubted", "Liked", "Popular", "Beloved"],
      ends: { min: "voted_out", max: "bigger_than_the_club" } },
    { id: "party", name: "Party", wants: "up", art: "meter.party",
      bands: ["Outsider", "Doubted", "Trusted", "Club Man", "Owned"],
      ends: { min: "off_the_slate", max: "the_fall_guy" } }
  ],
  endingPriority: ["scandal", "party", "approval", "chest"],

  // DESIGN.md 23.3. Each offer sits on the rank it leads to; the cards are in
  // cards/promotions.js. Each seat past Precinct Captain needs a vacancy; a
  // scheduled fallback opens it if no story has.
  ranks: [
    { id: "volunteer", title: "Volunteer", stakes: 1.05, legacy: 1 },
    { id: "captain", title: "Precinct Captain", stakes: 1.2, legacy: 2,
      demote: { when: { any: [{ meters: { party: { max: 20 } } }, { meters: { approval: { max: 20 } } }] }, seasons: 4, card: "demote_captain" },
      offer: { card: "promo_election_day", seasons: 8,
               when: { meters: { approval: { min: 55 }, party: { min: 55 } } } } },
    { id: "alderman", title: "Alderman", stakes: 1.7, legacy: 3,
      demote: { when: { any: [{ meters: { party: { max: 20 } } }, { meters: { approval: { max: 20 } } }] }, seasons: 4, card: "demote_alderman" },
      offer: { card: "promo_the_ward", seasons: 12,
               when: { meters: { approval: { min: 60 }, party: { min: 60 } }, flags: { has: ["ward_open"] } },
               fallback: { card: "seat_the_alderman_retires", seasons: 12 } } },
    { id: "council_president", title: "Council President", stakes: 2.3, legacy: 5,
      demote: { when: { any: [{ meters: { party: { max: 20 } } }, { meters: { approval: { max: 20 } } }] }, seasons: 4, card: "demote_council_president" },
      offer: { card: "promo_the_gavel", seasons: 10,
               when: { meters: { approval: { min: 62 }, party: { min: 62 } }, flags: { has: ["gavel_open"] } },
               fallback: { card: "seat_the_gavel_opens", seasons: 14 } } },
    { id: "mayor", title: "Mayor", stakes: 2.7, legacy: 8,
      demote: { when: { any: [{ meters: { party: { max: 20 } } }, { meters: { approval: { max: 20 } } }] }, seasons: 4, card: "demote_mayor" },
      offer: { card: "promo_the_chair", seasons: 20,
               when: { meters: { approval: { min: 70 }, party: { min: 65 } }, flags: { has: ["chair_empty"] } },
               fallback: { card: "seat_dorrance_steps_down", seasons: 20 } } }
  ],

  // The nickname the papers give you when you make Precinct Captain (DESIGN.md 8.5).
  // Each must read well alone and as Eddie “X” Novak.
  nicknames: {
    at: "captain",
    styles: {
      style_hardball: ["the Hammer", "Steamroller", "Six Votes", "the Recount", "Knuckles", "the Gavel"],
      style_greedy: ["Ten Percent", "Envelopes", "the Meter", "Change Order", "No-Bid", "Overtime"],
      style_generous: ["Potholes", "Turkeys", "Uncle", "Snowplow", "the Christmas List", "Streetlight"],
      style_quiet: ["the Footnote", "Recess", "No Comment", "the Clerk", "Abstain", "Off the Record"]
    },
    plain: ["Red", "Sully", "Doc", "Sport", "Skip", "Specs"]
  },

  // The Ledger panel's headings and kind words (DESIGN.md 14.8).
  ledger: { owed: "Still owed", settled: "Paid up", people: "Who remembers", grudge: "A grudge", favor: "A favor", looseEnds: "Loose ends" },

  roles: {
    superior: [
      { when: { rank: { max: "captain" } }, cast: "teddy" },
      { when: { rank: { min: "alderman", max: "council_president" } }, cast: "dorrance" },
      { cast: "kubiak" }
    ]
  },

  // Teddy, while he likes you, mentions one queued card that has a warning (DESIGN.md 11.3).
  warner: { cast: "teddy", when: { cast: { teddy: { bond: { min: 2 } } } }, every: 8, lead: "{teddy} says " },

  // Read only by the card generator (DESIGN.md 21.3). The game ignores it.
  generator: {
    voice: [
      "Second person, present tense. One to three sentences of card text.",
      "Dry. The humor comes from understatement. The narrator never winks.",
      "Mature, not family friendly. Nothing is softened for the reader.",
      "Votes, jobs, contracts, and favors. The crimes are kickbacks, ghost payrolls, rigged bids, and bought ballots. Violence is rare and never the point.",
      "Voters, clerks, and reporters are full people with their own reasons. Neither the Club nor the reformers are villains.",
      "No real political party is named and no current issue is argued.",
      "No real politicians, parties, scandals, brands, or names from famous political fiction.",
      "Dialogue uses curly quotes, “like this”. No em dashes anywhere.",
      "Limits: card text 240 characters, a choice label 32, a result line 160, after the slots are filled.",
      "Every choice costs something. A choice moves 2 or 3 meters.",
      "The setting is Port Calder around the year 2000: City Hall, fifty wards, a council that meets on Tuesdays, and the Fifth Street Club above a bakery."
    ],
    flags: ["style_greedy", "style_hardball", "style_quiet", "style_generous"]
  },

  // DESIGN.md 14.21: politicians keep working longer than gangsters.
  tuning: { oldAge: 76, lateStart: 40 },
  defaultBackground: "bg.hall",

  // Names the validator rejects in pools, cast, and card text, matched as whole words,
  // ignoring case: real mayors and party bosses, the political machines named after
  // them, and famous fictional politicians.
  denylist: [
    // Real party bosses and machines
    "Tammany", "Tweed", "Boss Tweed", "Plunkitt", "Croker", "Pendergast", "Prendergast", "Crump",
    "Frank Hague", "Cermak", "Daley", "Curley", "Kelly-Nash", "Vrdolyak", "Rostenkowski",
    // Real mayors
    "La Guardia", "LaGuardia", "Dinkins", "Giuliani", "Bloomberg", "de Blasio", "Cianci",
    "Kilpatrick", "Marion Barry", "Rizzo", "Yorty", "Moscone", "Harvey Milk", "Menino",
    "Bilandic", "Jane Byrne", "Harold Washington", "Coleman Young", "Riordan", "Villaraigosa",
    "Nagin", "Landrieu", "Rendell", "Schaefer", "Ed Koch", "Lindsay", "Wagner", "Hizzoner",
    // Real politicians too famous to echo
    "Blagojevich", "Moynihan", "Tip O'Neill", "Huey Long", "Kingfish",
    // Famous fictional politicians
    "Underwood", "Frank Underwood", "Claire Underwood", "Knope", "Leslie Knope", "Swanson",
    "Carcetti", "Clay Davis", "Royce", "Bartlet", "Jed Bartlet", "Selina Meyer", "Willie Stark",
    "Skeffington", "Gettys", "Quimby", "Nucky", "Kane", "Tom Kane", "Jamm", "Gunderson",
    "Bulworth", "Mr. Smith", "Jefferson Smith", "Boss Hogg"
  ],

  // Every piece of art is a key. Shapes until the pixel art slice.
  art: {
    // Meter icons
    "meter.scandal": { shape: "icon-eye",  tint: "#b5483a", src: null, parts: ["icon.scandal"] },
    "meter.chest": { shape: "icon-coin", tint: "#c2a03c", src: null, parts: ["icon.chest"] },
    "meter.approval": { shape: "icon-fist", tint: "#4f7fb0", src: null, parts: ["icon.approval"] },
    "meter.party": { shape: "icon-knot", tint: "#4f8f7e", src: null, parts: ["icon.party"] },

    // Recurring characters
    "cast.dorrance": { shape: "figure-round", tint: "#5a4a3e", src: null,
      parts: ["head.round", "brow.raised", "mouth.smile", "collar.tie", "jacket.suit", "hair.receding", "extra.pin"],
      palette: { s: "#e0b28e", S: "#b07a58", h: "#c4c0b8", H: "#e2ded6", c: "#5a4a3e", C: "#382e26", L: "#948982", t: "#7a2e2e" } },
    "cast.kubiak": { shape: "figure-hat",   tint: "#3a3a44", src: null,
      parts: ["head.square", "brow.heavy", "mouth.set", "collar.tie", "jacket.coat", "hair.short", "extra.glasses", "hat.homburg"],
      palette: { s: "#f0d2b6", S: "#c49a7c", h: "#5a5650", H: "#8a8680", c: "#3a3a44", C: "#24242a", L: "#7f7f85", t: "#2c3650" } },
    "cast.teddy": { shape: "figure-broad", tint: "#6e4a3a", src: null,
      parts: ["head.square", "extra.stubble", "brow.frown", "mouth.smirk", "collar.tie", "jacket.suit", "hair.slick", "extra.cigar"],
      palette: { s: "#f0d2b6", S: "#c49a7c", h: "#7a3a20", H: "#a05634", c: "#6e4a3a", C: "#442e24", L: "#a1897f", t: "#2e5a3e" } },
    "cast.ada": { shape: "figure-hair",  tint: "#4f6a5a", src: null,
      parts: ["head.narrow", "brow.flat", "mouth.set", "collar.blouse", "jacket.suit", "hair.bun", "extra.glasses", "extra.pearls"],
      palette: { s: "#8a5636", S: "#5e3620", h: "#5a5650", H: "#8a8680", c: "#4f6a5a", C: "#314238", L: "#8d9e94", t: "#7a2e2e" } },
    "cast.delia": { shape: "figure-hair",  tint: "#8f5a6a", src: null,
      parts: ["head.oval", "brow.raised", "mouth.smirk", "collar.blouse", "jacket.coat", "hair.wavy", "extra.earrings"],
      palette: { s: "#e0b28e", S: "#b07a58", h: "#2c2622", H: "#5c504a", c: "#8f5a6a", C: "#593842", L: "#b6949e", t: "#7a2e2e" } },
    "cast.halvorsen": { shape: "figure-hair",  tint: "#3f6a8a", src: null,
      parts: ["head.narrow", "brow.flat", "mouth.flat", "collar.blouse", "jacket.suit", "hair.side_part", "extra.pin"],
      palette: { s: "#f0d2b6", S: "#c49a7c", h: "#a88a4a", H: "#d0b47a", c: "#3f6a8a", C: "#274256", L: "#829eb3", t: "#2c3650" } },
    "cast.gloria": { shape: "figure-hair",  tint: "#6a7f5a", src: null,
      parts: ["head.oval", "brow.raised", "mouth.smile", "collar.blouse", "jacket.suit", "hair.curly", "extra.earrings", "extra.pin"],
      palette: { s: "#8a5636", S: "#5e3620", h: "#2c2622", H: "#5c504a", c: "#6a7f5a", C: "#424f38", L: "#9eac94", t: "#7a2e2e" } },
    "cast.benedetto": { shape: "figure-slim",  tint: "#7a6040", src: null,
      parts: ["head.long", "brow.flat", "mouth.smile", "collar.open", "jacket.pinstripe", "hair.slick", "extra.pocket_square", "extra.ring"],
      palette: { s: "#c99a6c", S: "#946640", h: "#2c2622", H: "#5c504a", c: "#7a6040", C: "#4c3c28", L: "#a99883", t: "#a8862e" } },
    "cast.kowal": { shape: "figure-hair",  tint: "#7a7068", src: null,
      parts: ["head.round", "brow.raised", "mouth.flat", "collar.blouse", "jacket.soft", "hair.curly", "extra.glasses", "extra.cross"],
      palette: { s: "#f0d2b6", S: "#c49a7c", h: "#c4c0b8", H: "#e2ded6", c: "#7a7068", C: "#4c4540", L: "#a9a29d", t: "#7a2e2e" } },
    "cast.june": { shape: "figure-hair",  tint: "#a0667a", src: null,
      parts: ["head.oval", "brow.flat", "mouth.smile", "collar.blouse", "jacket.soft", "hair.wavy", "extra.earrings"],
      palette: { s: "#e0b28e", S: "#b07a58", h: "#4a3020", H: "#6e4a30", c: "#a0667a", C: "#633f4c", L: "#c19ca9", t: "#7a2e2e" } },
    "cast.club": { shape: "figure-hat",   tint: "#2e2a30", src: null,
      parts: ["head.oval", "brow.heavy", "mouth.set", "collar.tie", "jacket.coat", "hair.short", "extra.shades", "hat.fedora"],
      palette: { s: "#4a4048", S: "#2e282e", h: "#2c2622", H: "#5c504a", c: "#2e2a30", C: "#1d1a1e", L: "#777578", t: "#3a2a2a" } },
    "cast.lindqvist": { shape: "figure-slim",  tint: "#4a4a52", src: null, parts: ["head.long", "brow.raised", "mouth.smile", "collar.tie", "jacket.pinstripe", "hair.side_part", "extra.glasses", "extra.pocket_square"], palette: { s: "#f0d2b6", S: "#c49a7c", h: "#a88a4a", H: "#d0b47a", c: "#8f8f9a", C: "#58585f", L: "#b6b6bd", t: "#2c3650" } },

    // Generated extras
    "sil.voter.a": { shape: "figure-round", tint: "#666058", src: null,
      parts: ["head.round", "brow.flat", "mouth.frown", "collar.open", "jacket.soft", "hair.short", "hat.cap"],
      palette: { s: "#b07848", S: "#7e5030", h: "#4a3020", H: "#6e4a30", c: "#666058", C: "#3f3c37", L: "#9c9892", t: "#7a2e2e" } },
    "sil.voter.b": { shape: "figure-hair",  tint: "#685860", src: null,
      parts: ["head.oval", "brow.raised", "mouth.flat", "collar.blouse", "jacket.soft", "hair.long", "extra.earrings"],
      palette: { s: "#e0b28e", S: "#b07a58", h: "#7a3a20", H: "#a05634", c: "#685860", C: "#40373c", L: "#9d9298", t: "#7a2e2e" } },
    "sil.voter.c": { shape: "figure-slim",  tint: "#5a6660", src: null,
      parts: ["head.narrow", "brow.flat", "mouth.flat", "collar.turtleneck", "jacket.coat", "hair.crop", "extra.glasses"],
      palette: { s: "#5e3a24", S: "#3c2416", h: "#5a5650", H: "#8a8680", c: "#5a6660", C: "#383f3c", L: "#949c98", t: "#7a2e2e" } },
    "sil.staff.a": { shape: "figure-slim",  tint: "#4e5a70", src: null,
      parts: ["head.narrow", "brow.raised", "mouth.smile", "collar.tie", "jacket.suit", "hair.side_part", "extra.glasses"],
      palette: { s: "#f0d2b6", S: "#c49a7c", h: "#4a3020", H: "#6e4a30", c: "#4e5a70", C: "#303845", L: "#8c94a2", t: "#2c3650" } },
    "sil.staff.b": { shape: "figure-hair",  tint: "#5c5670", src: null,
      parts: ["head.oval", "brow.flat", "mouth.set", "collar.blouse", "jacket.suit", "hair.bun"],
      palette: { s: "#c99a6c", S: "#946640", h: "#2c2622", H: "#5c504a", c: "#5c5670", C: "#393545", L: "#9591a2", t: "#7a2e2e" } },
    "sil.pol.a": { shape: "figure-broad", tint: "#4f4a45", src: null,
      parts: ["head.square", "brow.frown", "mouth.smirk", "collar.tie", "jacket.suit", "hair.slick", "extra.pin"],
      palette: { s: "#e0b28e", S: "#b07a58", h: "#5a5650", H: "#8a8680", c: "#4f4a45", C: "#312e2b", L: "#8d8986", t: "#7a2e2e" } },
    "sil.pol.b": { shape: "figure-round", tint: "#544c42", src: null,
      parts: ["head.round", "brow.heavy", "mouth.smile", "collar.tie", "jacket.pinstripe", "hair.receding", "extra.mustache"],
      palette: { s: "#c99a6c", S: "#946640", h: "#2c2622", H: "#5c504a", c: "#544c42", C: "#342f29", L: "#908b84", t: "#a8862e" } },
    "sil.cop.a": { shape: "figure-badge", tint: "#4a5a78", src: null,
      parts: ["head.round", "brow.flat", "mouth.set", "collar.tie", "jacket.uniform", "hair.crop", "extra.badge", "hat.police"],
      palette: { s: "#8a5636", S: "#5e3620", h: "#2c2622", H: "#5c504a", c: "#4a5a78", C: "#2e384a", L: "#8994a7", t: "#2c3650" } },
    "sil.press.a": { shape: "figure-slim",  tint: "#6a5f4a", src: null,
      parts: ["head.oval", "brow.raised", "mouth.smirk", "collar.open", "jacket.coat", "hair.wavy", "hat.fedora"],
      palette: { s: "#e0b28e", S: "#b07a58", h: "#4a3020", H: "#6e4a30", c: "#6a5f4a", C: "#423b2e", L: "#9e9789", t: "#7a2e2e" } },
    "sil.builder.a": { shape: "figure-hat",   tint: "#7a6a4a", src: null,
      parts: ["head.square", "extra.stubble", "brow.heavy", "mouth.flat", "collar.open", "jacket.leather", "hair.short", "hat.cap"],
      palette: { s: "#e0b28e", S: "#b07a58", h: "#4a3020", H: "#6e4a30", c: "#7a6a4a", C: "#4c422e", L: "#a99e89", t: "#7a2e2e" } },
    "sil.kid.a": { shape: "figure-slim",  tint: "#6a5f4a", src: null,
      parts: ["head.narrow", "brow.flat", "mouth.smirk", "collar.turtleneck", "jacket.leather", "hair.curly"],
      palette: { s: "#b07848", S: "#7e5030", h: "#2c2622", H: "#5c504a", c: "#6a5f4a", C: "#423b2e", L: "#9e9789", t: "#7a2e2e" } },

    // Backgrounds
    "bg.default": { shape: "scene-office",   tint: "#2b2420", src: null, parts: ["scene.default"] },
    "bg.hall": { shape: "scene-office",   tint: "#2e2a26", src: null, parts: ["scene.hall"] },
    "bg.chamber": { shape: "scene-church",   tint: "#2a2630", src: null, parts: ["scene.chamber"] },
    "bg.club": { shape: "scene-booth",    tint: "#2e2218", src: null, parts: ["scene.club"] },
    "bg.street": { shape: "scene-street",   tint: "#3a2e22", src: null, parts: ["scene.street"] },
    "bg.night": { shape: "scene-street",   tint: "#16181f", src: null, parts: ["scene.night"] },
    "bg.precinct": { shape: "scene-precinct", tint: "#222a2e", src: null, parts: ["scene.precinct"] },
    "bg.office": { shape: "scene-office",   tint: "#2a2a26", src: null, parts: ["scene.office"] },
    "bg.newsroom": { shape: "scene-office",   tint: "#2a2430", src: null, parts: ["scene.newsroom"] },
    "bg.home": { shape: "scene-home",     tint: "#2e2622", src: null, parts: ["scene.home"] },
    "bg.church": { shape: "scene-church",   tint: "#2a2230", src: null, parts: ["scene.church"] },
    "bg.waterfront": { shape: "scene-docks",   tint: "#1c2a30", src: null, parts: ["scene.waterfront"] },
    "bg.diner": { shape: "scene-booth",    tint: "#30261c", src: null, parts: ["scene.diner"] },
    "bg.court": { shape: "scene-precinct", tint: "#262630", src: null, parts: ["scene.court"] },
    // The title screen's scene (the shell draws it in place of its skyline when a pack has one).
    "scene.title": { shape: "scene-street", tint: "#4a2e30", src: null, parts: ["scene.title"] },

    // Origins
    "origin.volunteer": { shape: "figure-slim", tint: "#5a6a7a", src: null,
      parts: ["head.oval", "brow.raised", "mouth.smile", "collar.open", "jacket.soft", "hair.crop", "extra.pin"],
      palette: { s: "#e0b28e", S: "#b07a58", h: "#4a3020", H: "#6e4a30", c: "#5a6a7a", C: "#38424c", L: "#949ea9", t: "#7a2e2e" } },
    "origin.steward": { shape: "figure-broad", tint: "#4e5a70", src: null,
      parts: ["head.square", "brow.heavy", "mouth.set", "collar.open", "jacket.coat", "hair.short", "hat.cap"],
      palette: { s: "#8a5636", S: "#5e3620", h: "#2c2622", H: "#5c504a", c: "#4e5a70", C: "#303845", L: "#8c94a2", t: "#7a2e2e" } },
    "origin.lawyer": { shape: "figure-slim",  tint: "#3a3a44", src: null,
      parts: ["head.narrow", "brow.flat", "mouth.set", "collar.tie", "jacket.pinstripe", "hair.side_part", "extra.glasses"],
      palette: { s: "#f0d2b6", S: "#c49a7c", h: "#2c2622", H: "#5c504a", c: "#3a3a44", C: "#24242a", L: "#7f7f85", t: "#2c3650" } },
    "origin.reporter": { shape: "figure-hair",  tint: "#6a5f4a", src: null,
      parts: ["head.oval", "brow.raised", "mouth.smirk", "collar.open", "jacket.coat", "hair.wavy", "hat.fedora"],
      palette: { s: "#c99a6c", S: "#946640", h: "#4a3020", H: "#6e4a30", c: "#6a5f4a", C: "#423b2e", L: "#9e9789", t: "#7a2e2e" } },
    "origin.reformer": { shape: "figure-slim",  tint: "#4f7fb0", src: null,
      parts: ["head.long", "brow.flat", "mouth.smile", "collar.tie", "jacket.suit", "hair.crop", "extra.pin"],
      palette: { s: "#5e3a24", S: "#3c2416", h: "#5a5650", H: "#8a8680", c: "#4f7fb0", C: "#314f6d", L: "#8daccc", t: "#2c3650" } },
    "origin.pastor": { shape: "figure-broad", tint: "#2e2e3a", src: null,
      parts: ["head.round", "brow.raised", "mouth.flat", "collar.clerical", "jacket.soft", "hair.receding", "extra.glasses", "extra.cross"],
      palette: { s: "#e0b28e", S: "#b07a58", h: "#5a5650", H: "#8a8680", c: "#2e2e3a", C: "#1d1d24", L: "#77777f", t: "#7a2e2e" } },

    // Endings
    "end.forgettable": { shape: "end-death",    tint: "#7a7068", src: null, parts: ["emblem.paper"], palette: { c: "#7a7068", C: "#4c4540", L: "#a9a29d" } },
    "end.perp_walk": { shape: "end-arrest",   tint: "#b5483a", src: null, parts: ["emblem.arrest"], palette: { c: "#b5483a", C: "#702d24", L: "#cf887f" } },
    "end.outspent": { shape: "end-death",    tint: "#2e4e5e", src: null, parts: ["emblem.envelope"], palette: { c: "#2e4e5e", C: "#1d303a", L: "#778c96" } },
    "end.follow_the_money": { shape: "end-arrest",   tint: "#c2a03c", src: null, parts: ["emblem.ledger"], palette: { c: "#c2a03c", C: "#786325", L: "#d7c180" } },
    "end.voted_out": { shape: "end-death",    tint: "#4f7fb0", src: null, parts: ["emblem.ballot"], palette: { c: "#4f7fb0", C: "#314f6d", L: "#8daccc" } },
    "end.bigger_than_the_club": { shape: "end-betrayal", tint: "#8a6fb0", src: null, parts: ["emblem.dome"], palette: { c: "#8a6fb0", C: "#56456d", L: "#b3a1cc" } },
    "end.off_the_slate": { shape: "end-betrayal", tint: "#5d5a6e", src: null, parts: ["emblem.betrayal"], palette: { c: "#5d5a6e", C: "#3a3844", L: "#9694a1" } },
    "end.the_fall_guy": { shape: "end-arrest",   tint: "#4f8f7e", src: null, parts: ["emblem.arrest"], palette: { c: "#4f8f7e", C: "#31594e", L: "#8db6ab" } },
    "end.emeritus": { shape: "end-death",    tint: "#b8a070", src: null, parts: ["emblem.bed"], palette: { c: "#b8a070", C: "#726345", L: "#d1c1a2" } },
    "end.back_to_school": { shape: "end-death",    tint: "#5a6a7a", src: null, parts: ["emblem.paper"], palette: { c: "#5a6a7a", C: "#38424c", L: "#949ea9" } },
    "end.the_whistle": { shape: "end-betrayal", tint: "#8f5a6a", src: null, parts: ["emblem.betrayal"], palette: { c: "#8f5a6a", C: "#593842", L: "#b6949e" } },
    "end.the_hall_turns": { shape: "end-death",    tint: "#4e5a70", src: null, parts: ["emblem.betrayal"], palette: { c: "#4e5a70", C: "#303845", L: "#8c94a2" } },
    "end.the_pension_fund": { shape: "end-arrest",   tint: "#7a6040", src: null, parts: ["emblem.ledger"], palette: { c: "#7a6040", C: "#4c3c28", L: "#a99883" } },
    "end.disbarred": { shape: "end-arrest",   tint: "#3a3a44", src: null, parts: ["emblem.gavel"], palette: { c: "#3a3a44", C: "#24242a", L: "#7f7f85" } },
    "end.senior_partner": { shape: "end-betrayal", tint: "#c2a03c", src: null, parts: ["emblem.envelope"], palette: { c: "#c2a03c", C: "#786325", L: "#d7c180" } },
    "end.back_on_the_beat": { shape: "end-death",    tint: "#6a5f4a", src: null, parts: ["emblem.paper"], palette: { c: "#6a5f4a", C: "#423b2e", L: "#9e9789" } },
    "end.the_memoir": { shape: "end-betrayal", tint: "#8f5a6a", src: null, parts: ["emblem.paper"], palette: { c: "#8f5a6a", C: "#593842", L: "#b6949e" } },
    "end.one_of_them": { shape: "end-betrayal", tint: "#5d5a6e", src: null, parts: ["emblem.betrayal"], palette: { c: "#5d5a6e", C: "#3a3844", L: "#9694a1" } },
    "end.the_reform_slate": { shape: "end-death",    tint: "#4f7fb0", src: null, parts: ["emblem.ballot"], palette: { c: "#4f7fb0", C: "#314f6d", L: "#8daccc" } },
    "end.the_collection_plate": { shape: "end-arrest",   tint: "#b8a070", src: null, parts: ["emblem.envelope"], palette: { c: "#b8a070", C: "#726345", L: "#d1c1a2" } },
    "end.the_sermon": { shape: "end-betrayal", tint: "#2e2e3a", src: null, parts: ["emblem.death"], palette: { c: "#2e2e3a", C: "#1d1d24", L: "#77777f" } },
    "end.found_out": { shape: "end-death",    tint: "#3a3a44", src: null, parts: ["emblem.badge"], palette: { c: "#3a3a44", C: "#24242a", L: "#7f7f85" } },
    "end.government_witness": { shape: "end-betrayal", tint: "#4f7fb0", src: null, parts: ["emblem.betrayal"], palette: { c: "#4f7fb0", C: "#314f6d", L: "#8daccc" } },
    "end.indicted_anyway": { shape: "end-arrest",   tint: "#b5483a", src: null, parts: ["emblem.gavel"], palette: { c: "#b5483a", C: "#702d24", L: "#cf887f" } },
    "end.contempt_of_court": { shape: "end-arrest",   tint: "#5d5a6e", src: null, parts: ["emblem.gavel"], palette: { c: "#5d5a6e", C: "#3a3844", L: "#9694a1" } },
    "end.the_pier": { shape: "end-death",    tint: "#2e4e5e", src: null, parts: ["emblem.water"], palette: { c: "#2e4e5e", C: "#1d303a", L: "#778c96" } },
    "end.waterfront_property": { shape: "end-betrayal", tint: "#c2a03c", src: null, parts: ["emblem.envelope"], palette: { c: "#c2a03c", C: "#786325", L: "#d7c180" } },
    "end.count_seven": { shape: "end-arrest",   tint: "#7a6040", src: null, parts: ["emblem.gavel"], palette: { c: "#7a6040", C: "#4c3c28", L: "#a99883" } },
    "end.the_reform_ticket": { shape: "end-betrayal", tint: "#4f8f7e", src: null, parts: ["emblem.ballot"], palette: { c: "#4f8f7e", C: "#31594e", L: "#8db6ab" } },
    "end.the_dirty_trick": { shape: "end-arrest",   tint: "#8f5a6a", src: null, parts: ["emblem.paper"], palette: { c: "#8f5a6a", C: "#593842", L: "#b6949e" } },
    "end.clean_hands": { shape: "end-death",    tint: "#b8a070", src: null, parts: ["emblem.dome"], palette: { c: "#b8a070", C: "#726345", L: "#d1c1a2" } },
    "end.the_statehouse": { shape: "end-betrayal", tint: "#4f7fb0", src: null, parts: ["emblem.dome"], palette: { c: "#4f7fb0", C: "#314f6d", L: "#8daccc" } },
    "end.the_chairman": { shape: "end-betrayal", tint: "#3a3a44", src: null, parts: ["emblem.death"], palette: { c: "#3a3a44", C: "#24242a", L: "#7f7f85" } }
  }
});
