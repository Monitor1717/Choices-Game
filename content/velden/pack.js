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
      offer: { card: "promo_the_walk_in", seasons: 8,
               when: { meters: { reputation: { min: 55 }, trust: { min: 55 } } } } },
    { id: "head_of_section", title: "Head of Section", stakes: 1.6, legacy: 3,
      offer: { card: "promo_the_section", seasons: 12,
               when: { meters: { reputation: { min: 60 }, trust: { min: 60 } }, flags: { has: ["section_open"] } },
               fallback: { card: "seat_the_section_opens", seasons: 12 } } },
    { id: "station_chief", title: "Station Chief", stakes: 2.1, legacy: 5,
      offer: { card: "promo_the_station", seasons: 10,
               when: { meters: { reputation: { min: 62 }, trust: { min: 62 } }, flags: { has: ["station_open"] } },
               fallback: { card: "seat_vos_goes_home", seasons: 14 } } },
    { id: "chief", title: "Chief", stakes: 2.5, legacy: 8,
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
  tuning: { oldAge: 70, lateStart: 38 },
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
    "meter.suspicion":  { shape: "icon-eye",  tint: "#a8473c", src: null },
    "meter.assets":     { shape: "icon-coin", tint: "#b89a48", src: null },
    "meter.reputation": { shape: "icon-fist", tint: "#5a7fa8", src: null },
    "meter.trust":      { shape: "icon-knot", tint: "#5a8a74", src: null },

    // Recurring characters
    "cast.haldane":   { shape: "figure-slim",  tint: "#4a4a52", src: null },
    "cast.vos":       { shape: "figure-hair",  tint: "#5a5068", src: null },
    "cast.ashgrove":  { shape: "figure-slim",  tint: "#6a5a40", src: null },
    "cast.reinholt":  { shape: "figure-badge", tint: "#4a5a48", src: null },
    "cast.miriam":    { shape: "figure-hair",  tint: "#6a4a50", src: null },
    "cast.frieda":    { shape: "figure-round", tint: "#7a6050", src: null },
    "cast.kovac":     { shape: "figure-hat",   tint: "#3a4250", src: null },
    "cast.lotte":     { shape: "figure-hair",  tint: "#7a5a6a", src: null },
    "cast.home":      { shape: "figure-hair",  tint: "#8a6a5a", src: null },
    "cast.committee": { shape: "figure-hat",   tint: "#2e2e36", src: null },

    // Generated extras
    "sil.source.a":  { shape: "figure-round", tint: "#5e5a52", src: null },
    "sil.source.b":  { shape: "figure-hair",  tint: "#66586a", src: null },
    "sil.source.c":  { shape: "figure-slim",  tint: "#56625c", src: null },
    "sil.officer.a": { shape: "figure-slim",  tint: "#4a5466", src: null },
    "sil.officer.b": { shape: "figure-hair",  tint: "#585268", src: null },
    "sil.east.a":    { shape: "figure-badge", tint: "#4e5a4a", src: null },
    "sil.east.b":    { shape: "figure-hat",   tint: "#44484a", src: null },
    "sil.cop.a":     { shape: "figure-badge", tint: "#3e4a60", src: null },
    "sil.kid.a":     { shape: "figure-slim",  tint: "#5e584a", src: null },

    // Backgrounds
    "bg.default": { shape: "scene-office",   tint: "#26262a", src: null },
    "bg.quay":    { shape: "scene-office",   tint: "#2a2c30", src: null },
    "bg.office":  { shape: "scene-office",   tint: "#2a2a28", src: null },
    "bg.cafe":    { shape: "scene-booth",    tint: "#30261e", src: null },
    "bg.wall":    { shape: "scene-street",   tint: "#2e2e32", src: null },
    "bg.street":  { shape: "scene-street",   tint: "#34302a", src: null },
    "bg.night":   { shape: "scene-street",   tint: "#14161c", src: null },
    "bg.bridge":  { shape: "scene-docks",    tint: "#1c2630", src: null },
    "bg.park":    { shape: "scene-yard",     tint: "#24302a", src: null },
    "bg.flat":    { shape: "scene-home",     tint: "#2e2824", src: null },
    "bg.home":    { shape: "scene-home",     tint: "#302824", src: null },
    "bg.station": { shape: "scene-precinct", tint: "#24282e", src: null },
    "bg.church":  { shape: "scene-church",   tint: "#28242e", src: null },
    "bg.ministry":{ shape: "scene-church",   tint: "#2a2a30", src: null },

    // Origins
    "origin.clerk":     { shape: "figure-slim",  tint: "#5a6270", src: null },
    "origin.soldier":   { shape: "figure-broad", tint: "#4e5a48", src: null },
    "origin.professor": { shape: "figure-round", tint: "#6a5a48", src: null },
    "origin.defector":  { shape: "figure-hat",   tint: "#4a4a5a", src: null },

    // Endings
    "end.desk_job":         { shape: "end-betrayal", tint: "#7a7068", src: null },
    "end.blown":            { shape: "end-arrest",   tint: "#a8473c", src: null },
    "end.went_across":      { shape: "end-death",    tint: "#2e3e50", src: null },
    "end.too_many_friends": { shape: "end-arrest",   tint: "#b89a48", src: null },
    "end.the_canal":        { shape: "end-death",    tint: "#2a4048", src: null },
    "end.legend":           { shape: "end-betrayal", tint: "#5a7fa8", src: null },
    "end.the_interview":    { shape: "end-betrayal", tint: "#5d5a6e", src: null },
    "end.the_sacrifice":    { shape: "end-death",    tint: "#5a8a74", src: null },
    "end.retired_to_the_coast": { shape: "end-death", tint: "#b8a070", src: null },
    "end.the_vault":        { shape: "end-betrayal", tint: "#5a6270", src: null },
    "end.the_carbon_copies": { shape: "end-arrest",  tint: "#6a6258", src: null },
    "end.back_to_the_regiment": { shape: "end-betrayal", tint: "#4e5a48", src: null },
    "end.blue_on_blue":     { shape: "end-death",    tint: "#3e4a60", src: null },
    "end.the_last_lecture": { shape: "end-betrayal", tint: "#6a5a48", src: null },
    "end.the_best_student": { shape: "end-arrest",   tint: "#7a6a58", src: null },
    "end.sent_back":        { shape: "end-betrayal", tint: "#4a4a5a", src: null },
    "end.both_sides":       { shape: "end-death",    tint: "#5a4a5a", src: null }
  }
});
