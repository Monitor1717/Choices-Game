// The Velden pack manifest (DESIGN.md 14.23 and 24): meters, ranks, roles, the name
// denylist, and the art table. Data only. Every proper name in this pack is a working
// name and can be changed here and in the other content files without touching the engine.
Game.pack("velden").define({
  title: "Velden",
  words: { pitch: "A city cut in half by a wall, and one career to spend finding out who is lying.",
    turn: "season", run: "career", chooseOrigin: "Choose another career", chooseTitle: "Whose file is next", drawn: "Drawn",
    assistHint: "Too fast, or too much to read? Assists in the menu slow the results and flag the risky moves.",
    assists: "Assists", assistAdvance: "Results move on by themselves", assistDanger: "Mark dangerous moves",
    installHint: "Add the game to your home screen. It opens full screen and plays with no connection.",
    turnPhone: "Turn your phone upright. A file only reads one way.",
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
    importUnreadable: "That file can't be read. It may be damaged, or not a save. Nothing was changed." },

  // Succession (DESIGN.md 14.9): only characters with these memories carry a grudge
  // or a debt into the next career (cast.js).
  succession: { carry: [
    { when: { bond: { max: -2 } }, bond: -1, remember: "the_last_one" },
    { when: { bond: { min: 2 } }, bond: 1, remember: "for_the_last_one" }
  ] },

  // DESIGN.md 24.2.
  meters: [
    { id: "suspicion", name: "Suspicion", wants: "down", art: "meter.suspicion",
      bands: ["Invisible", "Noticed", "Watched", "Followed", "Burned"],
      ends: { min: "desk_job", max: "blown" } },
    { id: "assets", name: "Assets", wants: "up", art: "meter.assets",
      bands: ["Alone", "Thin", "Running", "Networked", "Sprawling"],
      ends: { min: "went_across", max: "too_many_friends" } },
    { id: "reputation", name: "Reputation", wants: "up", art: "meter.reputation",
      bands: ["Forgotten", "Doubted", "Solid", "Admired", "Untouchable"],
      ends: { min: "the_canal", max: "legend" } },
    { id: "trust", name: "Trust", wants: "up", art: "meter.trust",
      bands: ["Suspect", "Checked", "Cleared", "Trusted", "Beyond Question"],
      ends: { min: "the_interview", max: "the_sacrifice" } }
  ],
  endingPriority: ["suspicion", "trust", "reputation", "assets"],

  // DESIGN.md 24.3. Each offer sits on the rank it leads to; the cards are in
  // cards/promotions.js. Each seat past Case Officer needs a vacancy; a
  // scheduled fallback opens it if no story has.
  ranks: [
    { id: "clerk", title: "Clerk", stakes: 1.05, legacy: 1 },
    { id: "case_officer", title: "Case Officer", stakes: 1.2, legacy: 2,
      demote: { when: { any: [{ meters: { trust: { max: 20 } } }, { meters: { reputation: { max: 20 } } }] }, seasons: 6, card: "demote_case_officer" },
      offer: { card: "promo_the_walk_in", seasons: 8,
               when: { meters: { reputation: { min: 55 }, trust: { min: 55 } } } } },
    { id: "head_of_section", title: "Head of Section", stakes: 1.6, legacy: 3,
      demote: { when: { any: [{ meters: { trust: { max: 20 } } }, { meters: { reputation: { max: 20 } } }] }, seasons: 6, card: "demote_head_of_section" },
      offer: { card: "promo_the_section", seasons: 12,
               when: { meters: { reputation: { min: 60 }, trust: { min: 60 } }, flags: { has: ["section_open"] } },
               fallback: { card: "seat_the_section_opens", seasons: 12 } } },
    { id: "station_chief", title: "Station Chief", stakes: 2.1, legacy: 5,
      demote: { when: { any: [{ meters: { trust: { max: 20 } } }, { meters: { reputation: { max: 20 } } }] }, seasons: 6, card: "demote_station_chief" },
      offer: { card: "promo_the_station", seasons: 10,
               when: { meters: { reputation: { min: 62 }, trust: { min: 62 } }, flags: { has: ["station_open"] } },
               fallback: { card: "seat_vos_goes_home", seasons: 14 } } },
    { id: "chief", title: "Chief", stakes: 2.5, legacy: 8,
      demote: { when: { any: [{ meters: { trust: { max: 20 } } }, { meters: { reputation: { max: 20 } } }] }, seasons: 6, card: "demote_chief" },
      offer: { card: "promo_the_chair", seasons: 20,
               when: { meters: { reputation: { min: 70 }, trust: { min: 65 } }, flags: { has: ["chair_open"] } },
               fallback: { card: "seat_haldane_retires", seasons: 20 } } }
  ],

  // The cryptonym the Directorate gives you when you make Case Officer (DESIGN.md 8.5).
  // Each must read well alone and as Max “X” Arden.
  nicknames: {
    at: "case_officer",
    styles: {
      style_hardball: ["Granite", "the Blade", "Winter", "Iron Gate", "Night Train", "Checkmate"],
      style_greedy: ["Paymaster", "Gold Tooth", "Overdraft", "the Bursar", "Dividend", "Small Change"],
      style_generous: ["Shepherd", "the Lifeboat", "Lantern", "the Ferryman", "Harbor", "Godmother"],
      style_quiet: ["Fog", "the Gray Man", "Whisper", "Tuesday", "Wallpaper", "Dust"]
    },
    plain: ["Heron", "Badger", "Magpie", "Otter", "Kestrel", "Marten"]
  },

  // The Ledger panel's headings and kind words (DESIGN.md 14.8).
  ledger: { owed: "Open accounts", settled: "Closed", people: "Who remembers", grudge: "A grudge", favor: "A debt", looseEnds: "Loose ends" },

  roles: {
    superior: [
      { when: { rank: { max: "head_of_section" } }, cast: "vos" },
      { when: { rank: "station_chief" }, cast: "haldane" },
      { cast: "committee" }
    ]
  },

  // Frieda, while she likes you, mentions one queued card that has a warning (DESIGN.md 11.3).
  warner: { cast: "frieda", when: { cast: { frieda: { bond: { min: 2 } } } }, every: 8, lead: "{frieda} says " },

  // Read only by the card generator (DESIGN.md 21.3). The game ignores it.
  generator: {
    voice: [
      "Second person, present tense. One to three sentences of card text.",
      "Dry and grounded. The humor comes from understatement. The narrator never winks.",
      "Mature, not family friendly. Nothing is softened for the reader.",
      "Sources, secrets, and trust. Typewriters, dead drops, microfilm, numbers stations, and telephones that click. Violence is rare, quiet, and final.",
      "The people you run are full people with their own reasons. Neither the Service nor the Directorate is the villain.",
      "No real country, city, intelligence service, spy, or defection is named.",
      "No names from famous spy fiction.",
      "Dialogue uses curly quotes, “like this”. No em dashes anywhere.",
      "Limits: card text 240 characters, a choice label 32, a result line 160, after the slots are filled.",
      "Every choice costs something, and the card text says what. A choice moves 2 or 3 meters.",
      "The setting is Velden, a city split by a river and a wall, in the long middle of the Cold War."
    ],
    flags: ["style_greedy", "style_hardball", "style_quiet", "style_generous"]
  },

  // DESIGN.md 14.23.
  tuning: { oldAge: 76, lateStart: 38 },
  defaultBackground: "bg.quay",

  // Names the validator rejects in pools, cast, and card text, matched as whole words,
  // ignoring case: real intelligence services, real spies and defectors, and famous
  // fictional ones. Common words (powers, wolf, control) are listed as full names.
  denylist: [
    // Real services and places
    "KGB", "CIA", "MI6", "MI5", "SIS", "BND", "GRU", "NKVD", "Stasi", "Mossad", "Securitate", "SDECE", "DGSE",
    "Checkpoint Charlie", "Berlin", "Glienicke", "Langley", "Lubyanka", "Vauxhall Cross",
    // Real spies and defectors
    "Philby", "Kim Philby", "Burgess", "Maclean", "Anthony Blunt", "Cairncross", "Ames", "Aldrich Ames",
    "Hanssen", "Penkovsky", "Gordievsky", "Guillaume", "Mata Hari", "Klaus Fuchs", "Rosenberg",
    "Rudolf Abel", "Gary Powers", "Markus Wolf", "Mielke", "Andropov", "Dulles", "Hoover", "Angleton",
    "Sorge", "Blake", "George Blake", "Pollard", "Walker", "Vetrov", "Oleg", "Mitrokhin",
    // Real statesmen tied to spy affairs
    "Willy Brandt", "Profumo", "Keeler",
    // Famous fictional spies and their makers
    "Smiley", "George Smiley", "Karla", "Bond", "James Bond", "Moneypenny", "Blofeld", "Leiter",
    "Harry Palmer", "Palmer", "Leamas", "Guillam", "Bernard Samson", "Bourne", "Jack Ryan",
    "Le Carré", "Le Carre", "Fleming", "Deighton", "Ludlum", "Clancy", "Graham Greene", "Wormold",
    "Jennings", "Bauer", "Jason Bourne", "Ethan Hunt", "Napoleon Solo", "Illya Kuryakin", "Maxwell Smart",
    "Spy vs. Spy", "Callan", "Quiller", "Modesty Blaise", "Gerald Westerby", "Toby Esterhase", "Bill Haydon"
  ],

  // Every piece of art is a key. Shapes until the pixel art slice.
  art: {
    // Meter icons
    "meter.suspicion": { shape: "icon-eye",  tint: "#a8473c", src: null, parts: ["icon.suspicion"] },
    "meter.assets": { shape: "icon-coin", tint: "#b89a48", src: null, parts: ["icon.assets"] },
    "meter.reputation": { shape: "icon-fist", tint: "#5a7fa8", src: null, parts: ["icon.reputation"] },
    "meter.trust": { shape: "icon-knot", tint: "#5a8a74", src: null, parts: ["icon.trust"] },

    // Recurring characters
    "cast.haldane": { shape: "figure-slim",  tint: "#4a4a52", src: null,
      parts: ["head.long", "brow.raised", "mouth.set", "collar.tie", "jacket.pinstripe", "hair.receding", "extra.pocket_square"],
      palette: { s: "#f0d2b6", S: "#c49a7c", h: "#c4c0b8", H: "#e2ded6", c: "#4a4a52", C: "#2d2d32", L: "#929297", t: "#2c3650" } },
    "cast.vos": { shape: "figure-hair",  tint: "#5a5068", src: null,
      parts: ["head.narrow", "brow.flat", "mouth.set", "collar.blouse", "jacket.suit", "hair.bun", "extra.pearls"],
      palette: { s: "#e0b28e", S: "#b07a58", h: "#5a5650", H: "#8a8680", c: "#5a5068", C: "#373140", L: "#9c96a4", t: "#7a2e2e" } },
    "cast.ashgrove": { shape: "figure-slim",  tint: "#6a5a40", src: null,
      parts: ["head.long", "brow.heavy", "mouth.smirk", "collar.tie", "jacket.suit", "hair.side_part", "extra.glasses", "extra.pocket_square"],
      palette: { s: "#f0d2b6", S: "#c49a7c", h: "#a88a4a", H: "#d0b47a", c: "#6a5a40", C: "#413727", L: "#a59c8c", t: "#7a2e2e" } },
    "cast.reinholt": { shape: "figure-badge", tint: "#4a5a48", src: null,
      parts: ["head.square", "brow.frown", "mouth.flat", "collar.tie", "jacket.uniform", "hair.crop", "extra.badge", "hat.police"],
      palette: { s: "#e0b28e", S: "#b07a58", h: "#c4c0b8", H: "#e2ded6", c: "#4a5a48", C: "#2d372c", L: "#929c91", t: "#3a3a42" } },
    "cast.miriam": { shape: "figure-hair",  tint: "#6a4a50", src: null,
      parts: ["head.oval", "brow.raised", "mouth.flat", "collar.blouse", "jacket.soft", "hair.wavy", "extra.glasses"],
      palette: { s: "#f0d2b6", S: "#c49a7c", h: "#2c2622", H: "#5c504a", c: "#6a4a50", C: "#412d31", L: "#a59296", t: "#7a2e2e" } },
    "cast.frieda": { shape: "figure-round", tint: "#7a6050", src: null,
      parts: ["head.round", "brow.raised", "mouth.smile", "collar.blouse", "jacket.soft", "hair.curly", "extra.apron", "extra.earrings"],
      palette: { s: "#e0b28e", S: "#b07a58", h: "#7a3a20", H: "#a05634", c: "#7a6050", C: "#4b3b31", L: "#af9f96", t: "#7a2e2e" } },
    "cast.kovac": { shape: "figure-hat",   tint: "#3a4250", src: null,
      parts: ["head.square", "extra.stubble", "brow.heavy", "mouth.set", "collar.tie", "jacket.coat", "hair.short", "extra.mustache", "hat.fedora"],
      palette: { s: "#c99a6c", S: "#946640", h: "#2c2622", H: "#5c504a", c: "#3a4250", C: "#232831", L: "#888d96", t: "#2c3650" } },
    "cast.lotte": { shape: "figure-hair",  tint: "#7a5a6a", src: null,
      parts: ["head.oval", "brow.raised", "mouth.smirk", "collar.turtleneck", "jacket.coat", "hair.long"],
      palette: { s: "#e0b28e", S: "#b07a58", h: "#a88a4a", H: "#d0b47a", c: "#7a5a6a", C: "#4b3741", L: "#af9ca5", t: "#7a2e2e" } },
    "cast.home": { shape: "figure-hair",  tint: "#8a6a5a", src: null,
      parts: ["head.oval", "brow.flat", "mouth.smile", "collar.blouse", "jacket.soft", "hair.wavy", "extra.earrings"],
      palette: { s: "#f0d2b6", S: "#c49a7c", h: "#4a3020", H: "#6e4a30", c: "#8a6a5a", C: "#554137", L: "#b8a59c", t: "#7a2e2e" } },
    "cast.committee": { shape: "figure-hat",   tint: "#2e2e36", src: null,
      parts: ["head.round", "brow.heavy", "mouth.frown", "collar.tie", "jacket.suit", "hair.receding", "extra.glasses", "hat.homburg"],
      palette: { s: "#f0d2b6", S: "#c49a7c", h: "#c4c0b8", H: "#e2ded6", c: "#2e2e36", C: "#1c1c21", L: "#818186", t: "#3a2a2a" } },

    // Generated extras
    "sil.source.a": { shape: "figure-round", tint: "#5e5a52", src: null,
      parts: ["head.round", "brow.flat", "mouth.frown", "collar.open", "jacket.soft", "hair.short", "hat.cap"],
      palette: { s: "#b07848", S: "#7e5030", h: "#4a3020", H: "#6e4a30", c: "#5e5a52", C: "#3a3732", L: "#9e9c97", t: "#7a2e2e" } },
    "sil.source.b": { shape: "figure-hair",  tint: "#66586a", src: null,
      parts: ["head.oval", "brow.raised", "mouth.flat", "collar.blouse", "jacket.coat", "hair.long", "extra.earrings"],
      palette: { s: "#f0d2b6", S: "#c49a7c", h: "#7a3a20", H: "#a05634", c: "#66586a", C: "#3f3641", L: "#a39aa5", t: "#7a2e2e" } },
    "sil.source.c": { shape: "figure-slim",  tint: "#56625c", src: null,
      parts: ["head.narrow", "brow.flat", "mouth.flat", "collar.turtleneck", "jacket.coat", "hair.crop", "extra.glasses"],
      palette: { s: "#e0b28e", S: "#b07a58", h: "#5a5650", H: "#8a8680", c: "#56625c", C: "#353c39", L: "#99a09d", t: "#7a2e2e" } },
    "sil.officer.a": { shape: "figure-slim",  tint: "#4a5466", src: null,
      parts: ["head.narrow", "brow.raised", "mouth.set", "collar.tie", "jacket.suit", "hair.side_part"],
      palette: { s: "#f0d2b6", S: "#c49a7c", h: "#4a3020", H: "#6e4a30", c: "#4a5466", C: "#2d343f", L: "#9298a3", t: "#2c3650" } },
    "sil.officer.b": { shape: "figure-hair",  tint: "#585268", src: null,
      parts: ["head.oval", "brow.flat", "mouth.set", "collar.blouse", "jacket.suit", "hair.bun"],
      palette: { s: "#c99a6c", S: "#946640", h: "#2c2622", H: "#5c504a", c: "#585268", C: "#363240", L: "#9a97a4", t: "#7a2e2e" } },
    "sil.east.a": { shape: "figure-badge", tint: "#4e5a4a", src: null,
      parts: ["head.square", "brow.frown", "mouth.set", "collar.tie", "jacket.uniform", "hair.crop", "extra.badge", "hat.police"],
      palette: { s: "#e0b28e", S: "#b07a58", h: "#5a5650", H: "#8a8680", c: "#4e5a4a", C: "#30372d", L: "#949c92", t: "#3a3a42" } },
    "sil.east.b": { shape: "figure-hat",   tint: "#44484a", src: null,
      parts: ["head.long", "brow.heavy", "mouth.flat", "collar.tie", "jacket.coat", "hair.short", "hat.homburg"],
      palette: { s: "#f0d2b6", S: "#c49a7c", h: "#2c2622", H: "#5c504a", c: "#44484a", C: "#2a2c2d", L: "#8e9192", t: "#3a3a42" } },
    "sil.cop.a": { shape: "figure-badge", tint: "#3e4a60", src: null,
      parts: ["head.round", "brow.flat", "mouth.set", "collar.tie", "jacket.uniform", "hair.crop", "extra.badge", "hat.police"],
      palette: { s: "#c99a6c", S: "#946640", h: "#2c2622", H: "#5c504a", c: "#3e4a60", C: "#262d3b", L: "#8b929f", t: "#2c3650" } },
    "sil.kid.a": { shape: "figure-slim",  tint: "#5e584a", src: null,
      parts: ["head.narrow", "brow.flat", "mouth.smirk", "collar.turtleneck", "jacket.leather", "hair.curly"],
      palette: { s: "#b07848", S: "#7e5030", h: "#2c2622", H: "#5c504a", c: "#5e584a", C: "#3a362d", L: "#9e9a92", t: "#7a2e2e" } },

    // Backgrounds
    "bg.default": { shape: "scene-office",   tint: "#26262a", src: null, parts: ["scene.default"] },
    "bg.quay": { shape: "scene-office",   tint: "#2a2c30", src: null, parts: ["scene.quay"] },
    "bg.office": { shape: "scene-office",   tint: "#2a2a28", src: null, parts: ["scene.office"] },
    "bg.cafe": { shape: "scene-booth",    tint: "#30261e", src: null, parts: ["scene.cafe"] },
    "bg.wall": { shape: "scene-street",   tint: "#2e2e32", src: null, parts: ["scene.wall"] },
    "bg.street": { shape: "scene-street",   tint: "#34302a", src: null, parts: ["scene.street"] },
    "bg.night": { shape: "scene-street",   tint: "#14161c", src: null, parts: ["scene.night"] },
    "bg.bridge": { shape: "scene-docks",    tint: "#1c2630", src: null, parts: ["scene.bridge"] },
    "bg.park": { shape: "scene-yard",     tint: "#24302a", src: null, parts: ["scene.park"] },
    "bg.flat": { shape: "scene-home",     tint: "#2e2824", src: null, parts: ["scene.flat"] },
    "bg.home": { shape: "scene-home",     tint: "#302824", src: null, parts: ["scene.home"] },
    "bg.station": { shape: "scene-precinct", tint: "#24282e", src: null, parts: ["scene.station"] },
    "bg.church": { shape: "scene-church",   tint: "#28242e", src: null, parts: ["scene.church"] },
    "bg.ministry": { shape: "scene-church",   tint: "#2a2a30", src: null, parts: ["scene.ministry"] },

    // Origins
    "origin.clerk": { shape: "figure-slim",  tint: "#5a6270", src: null,
      parts: ["head.narrow", "brow.raised", "mouth.flat", "collar.tie", "jacket.suit", "hair.side_part", "extra.glasses"],
      palette: { s: "#f0d2b6", S: "#c49a7c", h: "#4a3020", H: "#6e4a30", c: "#5a6270", C: "#373c45", L: "#9ca0a9", t: "#2c3650" } },
    "origin.soldier": { shape: "figure-broad", tint: "#4e5a48", src: null,
      parts: ["head.square", "brow.heavy", "mouth.set", "collar.tie", "jacket.coat", "hair.crop"],
      palette: { s: "#e0b28e", S: "#b07a58", h: "#2c2622", H: "#5c504a", c: "#4e5a48", C: "#30372c", L: "#949c91", t: "#3a3a42" } },
    "origin.professor": { shape: "figure-round", tint: "#6a5a48", src: null,
      parts: ["head.round", "brow.raised", "mouth.smile", "collar.turtleneck", "jacket.soft", "hair.receding", "extra.glasses"],
      palette: { s: "#c99a6c", S: "#946640", h: "#c4c0b8", H: "#e2ded6", c: "#6a5a48", C: "#41372c", L: "#a59c91", t: "#7a2e2e" } },
    "origin.defector": { shape: "figure-hat",   tint: "#4a4a5a", src: null,
      parts: ["head.long", "brow.frown", "mouth.flat", "collar.tie", "jacket.coat", "hair.short", "hat.homburg"],
      palette: { s: "#f0d2b6", S: "#c49a7c", h: "#5a5650", H: "#8a8680", c: "#4a4a5a", C: "#2d2d37", L: "#92929c", t: "#7a2e2e" } },
    "origin.illegal": { shape: "figure-slim",  tint: "#3e4e48", src: null,
      parts: ["head.oval", "brow.flat", "mouth.set", "collar.open", "jacket.leather", "hair.short", "hat.cap"],
      palette: { s: "#b07848", S: "#7e5030", h: "#4a3020", H: "#6e4a30", c: "#3e4e48", C: "#26302c", L: "#8b9491", t: "#7a2e2e" } },
    "origin.correspondent": { shape: "figure-hat", tint: "#6e6250", src: null,
      parts: ["head.oval", "brow.raised", "mouth.smirk", "collar.open", "jacket.coat", "hair.wavy", "hat.fedora", "extra.cigar"],
      palette: { s: "#e0b28e", S: "#b07a58", h: "#7a3a20", H: "#a05634", c: "#6e6250", C: "#443c31", L: "#a8a096", t: "#7a2e2e" } },

    // Endings
    "end.desk_job": { shape: "end-betrayal", tint: "#7a7068", src: null, parts: ["emblem.ledger"], palette: { c: "#7a7068", C: "#4b4540", L: "#afa9a4" } },
    "end.blown": { shape: "end-arrest",   tint: "#a8473c", src: null, parts: ["emblem.arrest"], palette: { c: "#a8473c", C: "#682c25", L: "#ca908a" } },
    "end.went_across": { shape: "end-death",    tint: "#2e3e50", src: null, parts: ["emblem.bridge"], palette: { c: "#2e3e50", C: "#1c2631", L: "#818b96" } },
    "end.too_many_friends": { shape: "end-arrest",   tint: "#b89a48", src: null, parts: ["emblem.two_glasses"], palette: { c: "#b89a48", C: "#725f2c", L: "#d4c291" } },
    "end.the_canal": { shape: "end-death",    tint: "#2a4048", src: null, parts: ["emblem.water"], palette: { c: "#2a4048", C: "#1a272c", L: "#7f8c91" } },
    "end.legend": { shape: "end-betrayal", tint: "#5a7fa8", src: null, parts: ["emblem.paper"], palette: { c: "#5a7fa8", C: "#374e68", L: "#9cb2ca" } },
    "end.the_interview": { shape: "end-betrayal", tint: "#5d5a6e", src: null, parts: ["emblem.envelope"], palette: { c: "#5d5a6e", C: "#393744", L: "#9d9ca8" } },
    "end.the_sacrifice": { shape: "end-death",    tint: "#5a8a74", src: null, parts: ["emblem.death"], palette: { c: "#5a8a74", C: "#375547", L: "#9cb8ab" } },
    "end.retired_to_the_coast": { shape: "end-death", tint: "#b8a070", src: null, parts: ["emblem.bed"], palette: { c: "#b8a070", C: "#726345", L: "#d4c6a9" } },
    "end.the_vault": { shape: "end-betrayal", tint: "#5a6270", src: null, parts: ["emblem.key"], palette: { c: "#5a6270", C: "#373c45", L: "#9ca0a9" } },
    "end.the_carbon_copies": { shape: "end-arrest",  tint: "#6a6258", src: null, parts: ["emblem.ledger"], palette: { c: "#6a6258", C: "#413c36", L: "#a5a09a" } },
    "end.back_to_the_regiment": { shape: "end-betrayal", tint: "#4e5a48", src: null, parts: ["emblem.badge"], palette: { c: "#4e5a48", C: "#30372c", L: "#949c91" } },
    "end.blue_on_blue": { shape: "end-death",    tint: "#3e4a60", src: null, parts: ["emblem.fire"], palette: { c: "#3e4a60", C: "#262d3b", L: "#8b929f" } },
    "end.the_last_lecture": { shape: "end-betrayal", tint: "#6a5a48", src: null, parts: ["emblem.dome"], palette: { c: "#6a5a48", C: "#41372c", L: "#a59c91" } },
    "end.the_best_student": { shape: "end-arrest",   tint: "#7a6a58", src: null, parts: ["emblem.arrest"], palette: { c: "#7a6a58", C: "#4b4136", L: "#afa59a" } },
    "end.sent_back": { shape: "end-betrayal", tint: "#4a4a5a", src: null, parts: ["emblem.bridge"], palette: { c: "#4a4a5a", C: "#2d2d37", L: "#92929c" } },
    "end.both_sides": { shape: "end-death",    tint: "#5a4a5a", src: null, parts: ["emblem.betrayal"], palette: { c: "#5a4a5a", C: "#372d37", L: "#9c929c" } },
    "end.no_such_person": { shape: "end-betrayal", tint: "#3e4e48", src: null, parts: ["emblem.betrayal"], palette: { c: "#3e4e48", C: "#26302c", L: "#8b9491" } },
    "end.gone_back_under": { shape: "end-death",    tint: "#2e3a40", src: null, parts: ["emblem.wall"], palette: { c: "#2e3a40", C: "#1c2327", L: "#81888c" } },
    "end.expelled": { shape: "end-arrest",   tint: "#8a5a40", src: null, parts: ["emblem.plane"], palette: { c: "#8a5a40", C: "#553727", L: "#b89c8c" } },
    "end.the_byline": { shape: "end-betrayal", tint: "#6e6250", src: null, parts: ["emblem.paper"], palette: { c: "#6e6250", C: "#443c31", L: "#a8a096" } },
    "end.the_man_who_was_right": { shape: "end-betrayal", tint: "#5a6a7a", src: null, parts: ["emblem.two_glasses"], palette: { c: "#5a6a7a", C: "#37414b", L: "#9ca5af" } },
    "end.the_open_door": { shape: "end-arrest", tint: "#7a5a48", src: null, parts: ["emblem.key"], palette: { c: "#7a5a48", C: "#4b372c", L: "#af9c91" } },
    "end.your_own_side": { shape: "end-arrest", tint: "#4e4a5a", src: null, parts: ["emblem.arrest"], palette: { c: "#4e4a5a", C: "#302d37", L: "#94929c" } },
    "end.the_wrong_man": { shape: "end-betrayal", tint: "#5e5852", src: null, parts: ["emblem.envelope"], palette: { c: "#5e5852", C: "#3a3632", L: "#9e9a97" } },
    "end.the_crossing": { shape: "end-death", tint: "#2e4250", src: null, parts: ["emblem.wall"], palette: { c: "#2e4250", C: "#1c2831", L: "#818d96" } },
    "end.the_night_you_did_not_come": { shape: "end-betrayal", tint: "#4a4e5e", src: null, parts: ["emblem.water"], palette: { c: "#4a4e5e", C: "#2d303a", L: "#92949e" } },
    "end.the_brother": { shape: "end-arrest", tint: "#5a4e44", src: null, parts: ["emblem.wall"], palette: { c: "#5a4e44", C: "#37302a", L: "#9c948e" } },
    "end.safe_across": { shape: "end-betrayal", tint: "#5a7a6a", src: null, parts: ["emblem.boat"], palette: { c: "#5a7a6a", C: "#374b41", L: "#9cafa5" } },
    "end.the_colonel": { shape: "end-betrayal", tint: "#4a5a48", src: null, parts: ["emblem.betrayal"], palette: { c: "#4a5a48", C: "#2d372c", L: "#929c91" } },
    "end.the_bridge_at_dawn": { shape: "end-betrayal", tint: "#6a6a5a", src: null, parts: ["emblem.bridge"], palette: { c: "#6a6a5a", C: "#414137", L: "#a5a59c" } },
    "end.the_last_card": { shape: "end-death", tint: "#3a3e48", src: null, parts: ["emblem.death"], palette: { c: "#3a3e48", C: "#23262c", L: "#888b91" } },
    "end.endgame": { shape: "end-betrayal", tint: "#5a5a6e", src: null, parts: ["emblem.envelope"], palette: { c: "#5a5a6e", C: "#373744", L: "#9c9ca8" } },

    // Title screen
    "scene.title": { shape: "scene-street", tint: "#2a2440", src: null, parts: ["scene.title"] }
  }
});
