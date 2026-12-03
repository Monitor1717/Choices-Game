// The Court pack manifest (DESIGN.md 14.28 and 25): meters, ranks, roles, the name
// denylist, and the art table. Data only. Every proper name in this pack is a working
// name and can be changed here and in the other content files without touching the engine.
Game.pack("court").define({
  title: "The Lantern Court",
  words: { pitch: "A gilded palace, a tired queen, and one career to spend at her elbow.",
    turn: "season", run: "career", chooseOrigin: "Choose another career", chooseTitle: "Who comes to court next", drawn: "Summoned",
    assistHint: "Too fast, or too much to read? Assists in the menu slow the results and flag the risky moves.",
    assists: "Assists", assistAdvance: "Results move on by themselves", assistDanger: "Mark dangerous moves",
    installHint: "Add the game to your home screen. It opens full screen and plays with no connection.",
    turnPhone: "Turn your phone upright. A letter only reads one way.",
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

  // DESIGN.md 25.2.
  meters: [
    { id: "grace", name: "Favor", wants: "up", art: "meter.favor",
      bands: ["Forgotten", "Tolerated", "Received", "Favored", "Adored"],
      ends: { min: "banished", max: "the_favorite" } },
    { id: "purse", name: "Purse", wants: "up", art: "meter.purse",
      bands: ["Pawned", "Pinched", "Comfortable", "Rich", "Too Rich"],
      ends: { min: "the_debtors_tower", max: "attainted" } },
    { id: "allies", name: "Allies", wants: "up", art: "meter.allies",
      bands: ["Friendless", "Few", "Connected", "Followed", "A Faction"],
      ends: { min: "pistols_at_dawn", max: "the_plot" } },
    { id: "repute", name: "Name", wants: "up", art: "meter.name",
      bands: ["Mocked", "Whispered", "Spoken Of", "Admired", "Cheered"],
      ends: { min: "the_song", max: "the_peoples_darling" } }
  ],
  endingPriority: ["grace", "allies", "repute", "purse"],

  // DESIGN.md 25.3. Each offer sits on the rank it leads to; the cards are in
  // cards/promotions.js. Each seat past Courtier needs a vacancy; a scheduled
  // fallback opens it if no story has.
  ranks: [
    { id: "attendant", title: "Page", stakes: 1.05, legacy: 1 },
    { id: "courtier", title: "Courtier", stakes: 1.2, legacy: 2,
      demote: { when: { any: [{ meters: { grace: { max: 25 } } }, { meters: { allies: { max: 25 } } }] }, seasons: 5, card: "demote_courtier" },
      offer: { card: "promo_the_long_table", seasons: 8,
               when: { meters: { grace: { min: 55 }, allies: { min: 50 } } } } },
    { id: "steward", title: "Steward of the Household", stakes: 1.6, legacy: 3,
      demote: { when: { any: [{ meters: { grace: { max: 25 } } }, { meters: { allies: { max: 25 } } }] }, seasons: 5, card: "demote_steward" },
      offer: { card: "promo_the_household", seasons: 12,
               when: { meters: { grace: { min: 60 }, allies: { min: 58 } }, flags: { has: ["household_open"] } },
               fallback: { card: "seat_the_old_steward", seasons: 12 } } },
    { id: "privy_councillor", title: "Privy Councillor", stakes: 2.1, legacy: 5,
      demote: { when: { any: [{ meters: { grace: { max: 25 } } }, { meters: { allies: { max: 25 } } }] }, seasons: 5, card: "demote_privy_councillor" },
      offer: { card: "promo_the_council", seasons: 10,
               when: { meters: { grace: { min: 60 }, allies: { min: 58 } }, flags: { has: ["council_open"] } },
               fallback: { card: "seat_the_empty_chair", seasons: 14 } } },
    { id: "chancellor", title: "Lord Chancellor", stakes: 2.5, legacy: 8,
      demote: { when: { any: [{ meters: { grace: { max: 25 } } }, { meters: { allies: { max: 25 } } }] }, seasons: 5, card: "demote_chancellor" },
      offer: { card: "promo_the_seals", seasons: 20,
               when: { meters: { grace: { min: 64 }, allies: { min: 60 } }, flags: { has: ["seals_open"] } },
               fallback: { card: "seat_vell_steps_down", seasons: 22 } } }
  ],

  // The name the court gives you when you make Courtier (DESIGN.md 8.5).
  // Each must read well alone and as Kit “X” Ashcombe.
  nicknames: {
    at: "courtier",
    styles: {
      style_hardball: ["the Knife", "Flint", "the Frost", "Iron Glove", "the Hatchet", "Checkmate"],
      style_greedy: ["Goldfinch", "the Magpie", "Ten Percent", "the Tithe", "Velvet Purse", "Small Change"],
      style_generous: ["the Almoner", "Open Hand", "Candle", "the Ferry", "Sweet Wine", "Godmother"],
      style_quiet: ["the Curtain", "Velvet", "Whisper", "the Echo", "Wallpaper", "Dust"]
    },
    plain: ["Heron", "Wren", "the Lark", "Otter", "Kestrel", "Marten"]
  },

  // The Ledger panel's headings and kind words (DESIGN.md 14.8).
  ledger: { owed: "Debts of honor", settled: "Settled", people: "Who remembers", grudge: "A grudge", favor: "A favor owed", looseEnds: "Loose ends" },

  roles: {
    superior: [
      { when: { rank: { max: "steward" } }, cast: "vell" },
      { when: { rank: "privy_councillor" }, cast: "queen" },
      { cast: "assembly" }
    ]
  },

  // Pell the fool, while he likes you, mentions one queued card that has a warning (DESIGN.md 11.3).
  warner: { cast: "pell", when: { cast: { pell: { bond: { min: 2 } } } }, every: 8, lead: "{pell} sings that " },

  // Read only by the card generator (DESIGN.md 21.3). The game ignores it.
  generator: {
    voice: [
      "Second person, present tense. One to three sentences of card text.",
      "Dry and grounded. The humor comes from understatement. The narrator never winks.",
      "Mature, not family friendly. Nothing is softened for the reader.",
      "Favor, money, friends, and your good name. Candles, sealed letters, carriages, rapiers, ink, and the first newspapers. Cruelty is polite and mostly paperwork. Death is rare, quiet, and blamed on the fish.",
      "Courtiers are clever people in a small, gilded room, with their own reasons. Neither Ardell nor Morrow is the villain.",
      "No real monarch, dynasty, country, church, court, or historical event is named. No magic and no prophecy.",
      "No names from famous court fiction.",
      "Dialogue uses curly quotes, “like this”. No em dashes anywhere.",
      "Limits: card text 240 characters, a choice label 32, a result line 160, after the slots are filled.",
      "Every choice costs something, and the card text says what. A choice moves 2 or 3 meters.",
      "The setting is the Lantern Court, the palace of Ardell, an invented kingdom, with richer Morrow across the river."
    ],
    flags: ["style_greedy", "style_hardball", "style_quiet", "style_generous"]
  },

  // DESIGN.md 14.28.
  tuning: { oldAge: 70, lateStart: 34 },
  defaultBackground: "bg.gallery",

  // Names the validator rejects in pools, cast, and card text, matched as whole words,
  // ignoring case: real monarchs, dynasties, courts, palaces, and courtiers, and famous
  // fictional ones. Common words (york, stark, essex) are listed as full names.
  denylist: [
    // Real dynasties and houses
    "Tudor", "Tudors", "Plantagenet", "Valois", "Bourbon", "Habsburg", "Hapsburg", "Romanov", "Hohenzollern",
    "Wittelsbach", "Capet", "Capetian", "Medici", "Borgia", "Sforza", "Bonaparte", "House of Windsor",
    "House of York", "House of Lancaster", "House of Stuart", "House of Hanover", "Trastámara", "Trastamara",
    "Jagiellon", "Vasa", "Oldenburg", "Savoy", "Braganza", "Ming", "Tokugawa",
    // Real courts and palaces
    "Versailles", "Hampton Court", "Whitehall", "Buckingham Palace", "Fontainebleau", "Schönbrunn", "Schonbrunn",
    "Escorial", "Hofburg", "Kremlin", "Westminster", "Holyrood", "Topkapi", "Forbidden City", "Sanssouci",
    // Real monarchs and consorts
    "Henry VIII", "Elizabeth I", "Queen Elizabeth", "Queen Victoria", "Mary Tudor", "Bloody Mary", "Mary Stuart",
    "Mary Queen of Scots", "Anne Boleyn", "Boleyn", "Jane Seymour", "Catherine of Aragon", "Louis XIV", "Louis XVI",
    "Sun King", "Marie Antoinette", "Catherine the Great", "Peter the Great", "Ivan the Terrible", "Charlemagne",
    "Charles I", "Charles II", "James I", "Richard III", "Eleanor of Aquitaine", "Isabella of Castile",
    "Ferdinand of Aragon", "Philip II", "Frederick the Great", "Maria Theresa", "Christina of Sweden", "Napoleon",
    // Real courtiers, ministers, and favorites
    "Cromwell", "Thomas Cromwell", "Wolsey", "Richelieu", "Mazarin", "Colbert", "Walsingham", "William Cecil",
    "Robert Dudley", "Earl of Essex", "Raleigh", "Machiavelli", "Castiglione", "Pepys", "Pompadour", "Du Barry",
    "Rasputin", "Potemkin", "Buckingham", "Thomas More", "Talleyrand", "Metternich",
    // Famous fictional courts and courtiers
    "Lannister", "Targaryen", "Baratheon", "Westeros", "King's Landing", "Cersei", "Tyrion", "Joffrey",
    "Littlefinger", "Varys", "Ned Stark", "House Stark", "Gondor", "Aragorn", "Denethor", "Camelot",
    "King Arthur", "Guinevere", "Lancelot", "Merlin", "Mordred", "Elsinore", "Hamlet", "Polonius", "Osric",
    "Ophelia", "Claudius", "King Lear", "Macbeth", "Prospero", "Malvolio", "Ruritania", "Zenda", "Rassendyll",
    "Narnia", "Genovia", "Humperdinck", "Florin", "d'Artagnan", "Athos", "Porthos", "Aramis", "Milady de Winter",
    "Blackadder", "Baldrick", "Wolf Hall", "Valmont", "Merteuil", "Dangerous Liaisons", "Inigo Montoya",
    "Fezzik", "Vizzini", "Rumpelstiltskin", "Lord Farquaad", "Tywin", "Sansa", "Arya", "Daenerys"
  ],

  // Every piece of art is a key, drawn from the parts in art.js.
  art: {
    // Meter icons
    "meter.favor": { shape: "icon-eye", tint: "#c9a24a", src: null, parts: ["icon.favor"] },
    "meter.purse": { shape: "icon-coin", tint: "#b89a48", src: null, parts: ["icon.purse"] },
    "meter.allies": { shape: "icon-knot", tint: "#5a7fa8", src: null, parts: ["icon.allies"] },
    "meter.name": { shape: "icon-fist", tint: "#8a4a5a", src: null, parts: ["icon.name"] },

    // Recurring characters
    "cast.queen": { shape: "figure-hair", tint: "#6a3a5a", src: null,
      parts: ["head.oval", "brow.raised", "mouth.set", "collar.ruff", "jacket.soft", "hair.long", "extra.pearls", "hat.crown"],
      palette: { s: "#f0d2b6", S: "#c49a7c", h: "#7a3a20", H: "#a05634", c: "#6a3a5a", C: "#402336", L: "#a5889c", t: "#c8a24e" } },
    "cast.vell": { shape: "figure-slim", tint: "#3a3a48", src: null,
      parts: ["head.long", "brow.raised", "mouth.smirk", "collar.ruff", "jacket.coat", "hair.receding", "extra.chain"],
      palette: { s: "#f0d2b6", S: "#c49a7c", h: "#c4c0b8", H: "#e2ded6", c: "#3a3a48", C: "#23232b", L: "#888891", t: "#c8a24e" } },
    "cast.corrow": { shape: "figure-hair", tint: "#5a6a5a", src: null,
      parts: ["head.narrow", "brow.flat", "mouth.set", "collar.blouse", "jacket.soft", "hair.bun", "extra.earrings"],
      palette: { s: "#e0b28e", S: "#b07a58", h: "#2c2622", H: "#5c504a", c: "#5a6a5a", C: "#364036", L: "#9ca59c", t: "#7a2e2e" } },
    "cast.ansel": { shape: "figure-broad", tint: "#7a4a3a", src: null,
      parts: ["head.square", "brow.frown", "mouth.smirk", "collar.ruff", "jacket.coat", "hair.wavy", "hat.feathered", "extra.ring"],
      palette: { s: "#f0d2b6", S: "#c49a7c", h: "#a88a4a", H: "#d0b47a", c: "#7a4a3a", C: "#4a2d23", L: "#af9288", t: "#7a2e2e" } },
    "cast.hale": { shape: "figure-round", tint: "#5a4a6a", src: null,
      parts: ["head.round", "brow.heavy", "mouth.smile", "collar.clerical", "jacket.soft", "hair.receding", "hat.skullcap", "extra.cross"],
      palette: { s: "#c99a6c", S: "#946640", h: "#5a5650", H: "#8a8680", c: "#5a4a6a", C: "#362d40", L: "#9c92a5", t: "#8a2a2a" } },
    "cast.fenn": { shape: "figure-hat", tint: "#4a4a3a", src: null,
      parts: ["head.round", "brow.raised", "mouth.smile", "collar.tie", "jacket.coat", "hair.short", "extra.chain", "extra.ring"],
      palette: { s: "#b07848", S: "#7e5030", h: "#2c2622", H: "#5c504a", c: "#4a4a3a", C: "#2d2d23", L: "#929288", t: "#c8a24e" } },
    "cast.varga": { shape: "figure-badge", tint: "#6a2e2e", src: null,
      parts: ["head.square", "brow.frown", "mouth.set", "collar.tie", "jacket.uniform", "hair.crop", "extra.scar", "extra.badge"],
      palette: { s: "#e0b28e", S: "#b07a58", h: "#4a3020", H: "#6e4a30", c: "#6a2e2e", C: "#401c1c", L: "#a58181", t: "#3a3a42" } },
    "cast.ambassador": { shape: "figure-slim", tint: "#2e4a6a", src: null,
      parts: ["head.long", "brow.flat", "mouth.smile", "collar.ruff", "jacket.suit", "hair.slick", "extra.pin"],
      palette: { s: "#8a5636", S: "#5e3620", h: "#2c2622", H: "#5c504a", c: "#2e4a6a", C: "#1c2d40", L: "#8192a5", t: "#2c3650" } },
    "cast.pell": { shape: "figure-round", tint: "#8a6a2e", src: null,
      parts: ["head.round", "brow.raised", "mouth.smirk", "collar.ruff", "jacket.soft", "hair.curly", "hat.jester"],
      palette: { s: "#e0b28e", S: "#b07a58", h: "#7a3a20", H: "#a05634", c: "#8a6a2e", C: "#54401c", L: "#b8a581", t: "#c8a24e" } },
    "cast.home": { shape: "figure-hair", tint: "#8a6a5a", src: null,
      parts: ["head.oval", "brow.flat", "mouth.smile", "collar.blouse", "jacket.soft", "hair.wavy", "extra.apron"],
      palette: { s: "#e0b28e", S: "#b07a58", h: "#4a3020", H: "#6e4a30", c: "#8a6a5a", C: "#544036", L: "#b8a59c", t: "#7a2e2e" } },
    "cast.assembly": { shape: "figure-hat", tint: "#2e2e36", src: null,
      parts: ["head.round", "brow.heavy", "mouth.frown", "collar.ruff", "jacket.coat", "hair.receding", "extra.chain", "hat.feathered"],
      palette: { s: "#f0d2b6", S: "#c49a7c", h: "#c4c0b8", H: "#e2ded6", c: "#2e2e36", C: "#1c1c20", L: "#818186", t: "#c8a24e" } },

    // Generated extras
    "sil.courtier.a": { shape: "figure-slim", tint: "#5a4a6a", src: null,
      parts: ["head.narrow", "brow.raised", "mouth.smirk", "collar.ruff", "jacket.coat", "hair.side_part"],
      palette: { s: "#f0d2b6", S: "#c49a7c", h: "#4a3020", H: "#6e4a30", c: "#5a4a6a", C: "#362d40", L: "#9c92a5", t: "#7a2e2e" } },
    "sil.courtier.b": { shape: "figure-hair", tint: "#6a4a5a", src: null,
      parts: ["head.oval", "brow.flat", "mouth.smile", "collar.ruff", "jacket.soft", "hair.long", "extra.pearls"],
      palette: { s: "#c99a6c", S: "#946640", h: "#2c2622", H: "#5c504a", c: "#6a4a5a", C: "#402d36", L: "#a5929c", t: "#7a2e2e" } },
    "sil.courtier.c": { shape: "figure-hat", tint: "#4a5a6a", src: null,
      parts: ["head.long", "brow.flat", "mouth.set", "collar.ruff", "jacket.suit", "hair.short", "hat.feathered"],
      palette: { s: "#b07848", S: "#7e5030", h: "#4a3020", H: "#6e4a30", c: "#4a5a6a", C: "#2d3640", L: "#929ca5", t: "#2c3650" } },
    "sil.servant.a": { shape: "figure-round", tint: "#6a5a48", src: null,
      parts: ["head.round", "brow.flat", "mouth.flat", "collar.open", "jacket.soft", "hair.short", "extra.apron", "hat.cap"],
      palette: { s: "#b07848", S: "#7e5030", h: "#4a3020", H: "#6e4a30", c: "#6a5a48", C: "#40362b", L: "#a59c91", t: "#7a2e2e" } },
    "sil.servant.b": { shape: "figure-hair", tint: "#5e584a", src: null,
      parts: ["head.oval", "brow.raised", "mouth.flat", "collar.blouse", "jacket.soft", "hair.bun", "extra.apron"],
      palette: { s: "#e0b28e", S: "#b07a58", h: "#7a3a20", H: "#a05634", c: "#5e584a", C: "#39352d", L: "#9e9a92", t: "#7a2e2e" } },
    "sil.merchant.a": { shape: "figure-hat", tint: "#5a5a3a", src: null,
      parts: ["head.round", "brow.raised", "mouth.smile", "collar.tie", "jacket.coat", "hair.receding", "extra.ring"],
      palette: { s: "#c99a6c", S: "#946640", h: "#5a5650", H: "#8a8680", c: "#5a5a3a", C: "#363623", L: "#9c9c88", t: "#c8a24e" } },
    "sil.guard.a": { shape: "figure-badge", tint: "#5a2e2e", src: null,
      parts: ["head.square", "brow.frown", "mouth.set", "collar.tie", "jacket.uniform", "hair.crop", "extra.badge", "hat.police"],
      palette: { s: "#8a5636", S: "#5e3620", h: "#2c2622", H: "#5c504a", c: "#5a2e2e", C: "#361c1c", L: "#9c8181", t: "#3a3a42" } },
    "sil.morrow.a": { shape: "figure-slim", tint: "#2e4a5a", src: null,
      parts: ["head.narrow", "brow.flat", "mouth.set", "collar.tie", "jacket.suit", "hair.slick", "extra.pin"],
      palette: { s: "#5e3a24", S: "#3c2416", h: "#2c2622", H: "#5c504a", c: "#2e4a5a", C: "#1c2d36", L: "#81929c", t: "#2c3650" } },
    "sil.morrow.b": { shape: "figure-hair", tint: "#3a4a6a", src: null,
      parts: ["head.oval", "brow.raised", "mouth.smirk", "collar.blouse", "jacket.coat", "hair.long", "extra.earrings"],
      palette: { s: "#c99a6c", S: "#946640", h: "#7a3a20", H: "#a05634", c: "#3a4a6a", C: "#232d40", L: "#8892a5", t: "#2c3650" } },
    "sil.cleric.a": { shape: "figure-round", tint: "#3a3a3a", src: null,
      parts: ["head.round", "brow.flat", "mouth.flat", "collar.clerical", "jacket.soft", "hair.receding", "hat.skullcap", "extra.cross"],
      palette: { s: "#f0d2b6", S: "#c49a7c", h: "#5a5650", H: "#8a8680", c: "#3a3a3a", C: "#232323", L: "#888888", t: "#8a2a2a" } },
    "sil.kid.a": { shape: "figure-slim", tint: "#6a5a4a", src: null,
      parts: ["head.narrow", "brow.raised", "mouth.smile", "collar.open", "jacket.soft", "hair.curly"],
      palette: { s: "#b07848", S: "#7e5030", h: "#2c2622", H: "#5c504a", c: "#6a5a4a", C: "#40362d", L: "#a59c92", t: "#7a2e2e" } },

    // Backgrounds
    "bg.default": { shape: "scene-office", tint: "#2a2620", src: null, parts: ["scene.gallery"] },
    "bg.gallery": { shape: "scene-office", tint: "#2e2618", src: null, parts: ["scene.gallery"] },
    "bg.throne": { shape: "scene-church", tint: "#30201e", src: null, parts: ["scene.throne"] },
    "bg.council": { shape: "scene-office", tint: "#26242a", src: null, parts: ["scene.ministry"] },
    "bg.chapel": { shape: "scene-church", tint: "#28242e", src: null, parts: ["scene.church"] },
    "bg.kitchen": { shape: "scene-booth", tint: "#302418", src: null, parts: ["scene.kitchen"] },
    "bg.garden": { shape: "scene-yard", tint: "#22302a", src: null, parts: ["scene.park"] },
    "bg.stables": { shape: "scene-yard", tint: "#2e2a20", src: null, parts: ["scene.stables"] },
    "bg.chamber": { shape: "scene-home", tint: "#2e2228", src: null, parts: ["scene.chamber"] },
    "bg.town": { shape: "scene-street", tint: "#34302a", src: null, parts: ["scene.street"] },
    "bg.river": { shape: "scene-docks", tint: "#1c2630", src: null, parts: ["scene.bridge"] },
    "bg.estate": { shape: "scene-home", tint: "#2a2e24", src: null, parts: ["scene.estate"] },
    "bg.home": { shape: "scene-home", tint: "#302824", src: null, parts: ["scene.home"] },
    "bg.night": { shape: "scene-street", tint: "#14161c", src: null, parts: ["scene.night"] },
    "bg.prison": { shape: "scene-precinct", tint: "#24242a", src: null, parts: ["scene.prison"] },

    // Origins
    "origin.page": { shape: "figure-slim", tint: "#6a5a7a", src: null,
      parts: ["head.narrow", "brow.raised", "mouth.smile", "collar.ruff", "jacket.soft", "hair.curly", "hat.cap"],
      palette: { s: "#e0b28e", S: "#b07a58", h: "#4a3020", H: "#6e4a30", c: "#6a5a7a", C: "#40364a", L: "#a59caf", t: "#c8a24e" } },
    "origin.second_son": { shape: "figure-broad", tint: "#4a5a6a", src: null,
      parts: ["head.square", "brow.heavy", "mouth.set", "collar.ruff", "jacket.coat", "hair.side_part"],
      palette: { s: "#f0d2b6", S: "#c49a7c", h: "#a88a4a", H: "#d0b47a", c: "#4a5a6a", C: "#2d3640", L: "#929ca5", t: "#7a2e2e" } },
    "origin.physician": { shape: "figure-round", tint: "#3a3a3a", src: null,
      parts: ["head.long", "brow.flat", "mouth.flat", "collar.clerical", "jacket.coat", "hair.receding", "extra.glasses"],
      palette: { s: "#c99a6c", S: "#946640", h: "#5a5650", H: "#8a8680", c: "#3a3a3a", C: "#232323", L: "#888888", t: "#3a3a42" } },
    "origin.merchants_daughter": { shape: "figure-hair", tint: "#7a6a3a", src: null,
      parts: ["head.oval", "brow.raised", "mouth.smirk", "collar.blouse", "jacket.soft", "hair.wavy", "extra.pearls"],
      palette: { s: "#b07848", S: "#7e5030", h: "#7a3a20", H: "#a05634", c: "#7a6a3a", C: "#4a4023", L: "#afa588", t: "#c8a24e" } },
    "origin.envoy": { shape: "figure-slim", tint: "#3a5a8a", src: null,
      parts: ["head.long", "brow.flat", "mouth.set", "collar.ruff", "jacket.suit", "hair.slick", "extra.pin"],
      palette: { s: "#8a5636", S: "#5e3620", h: "#2c2622", H: "#5c504a", c: "#3a5a8a", C: "#233654", L: "#889cb8", t: "#2c3650" } },
    "origin.ward": { shape: "figure-slim", tint: "#5a4a6a", src: null,
      parts: ["head.narrow", "brow.frown", "mouth.flat", "collar.ruff", "jacket.coat", "hair.long", "extra.ring"],
      palette: { s: "#f0d2b6", S: "#c49a7c", h: "#2c2622", H: "#5c504a", c: "#5a4a6a", C: "#362d40", L: "#9c92a5", t: "#7a2e2e" } },

    // Endings
    "end.banished": { shape: "end-betrayal", tint: "#7a7068", src: null, parts: ["emblem.boat"], palette: { c: "#7a7068", C: "#4a443f", L: "#afa9a4" } },
    "end.the_favorite": { shape: "end-death", tint: "#c9a24a", src: null, parts: ["emblem.death"], palette: { c: "#c9a24a", C: "#7a622d", L: "#dec792" } },
    "end.the_debtors_tower": { shape: "end-arrest", tint: "#5a5a6a", src: null, parts: ["emblem.wall"], palette: { c: "#5a5a6a", C: "#363640", L: "#9c9ca5" } },
    "end.attainted": { shape: "end-arrest", tint: "#b89a48", src: null, parts: ["emblem.gavel"], palette: { c: "#b89a48", C: "#705d2b", L: "#d4c291" } },
    "end.pistols_at_dawn": { shape: "end-death", tint: "#4a4a52", src: null, parts: ["emblem.death"], palette: { c: "#4a4a52", C: "#2d2d32", L: "#929297" } },
    "end.the_plot": { shape: "end-betrayal", tint: "#5a7fa8", src: null, parts: ["emblem.betrayal"], palette: { c: "#5a7fa8", C: "#364d66", L: "#9cb2ca" } },
    "end.the_song": { shape: "end-betrayal", tint: "#8a4a5a", src: null, parts: ["emblem.paper"], palette: { c: "#8a4a5a", C: "#542d36", L: "#b8929c" } },
    "end.the_peoples_darling": { shape: "end-death", tint: "#a85a3c", src: null, parts: ["emblem.fire"], palette: { c: "#a85a3c", C: "#663624", L: "#ca9c8a" } },
    "end.a_quiet_estate": { shape: "end-death", tint: "#6a8a5a", src: null, parts: ["emblem.bed"], palette: { c: "#6a8a5a", C: "#405436", L: "#a5b89c" } },
    "end.sent_home": { shape: "end-betrayal", tint: "#6a5a7a", src: null, parts: ["emblem.boat"], palette: { c: "#6a5a7a", C: "#40364a", L: "#a59caf" } },
    "end.the_back_stairs": { shape: "end-death", tint: "#3a3a48", src: null, parts: ["emblem.key"], palette: { c: "#3a3a48", C: "#23232b", L: "#888891" } },
    "end.the_spare": { shape: "end-betrayal", tint: "#4a5a6a", src: null, parts: ["emblem.badge"], palette: { c: "#4a5a6a", C: "#2d3640", L: "#929ca5" } },
    "end.the_heir_after_all": { shape: "end-arrest", tint: "#5a4a3a", src: null, parts: ["emblem.arrest"], palette: { c: "#5a4a3a", C: "#362d23", L: "#9c9288" } },
    "end.the_quack": { shape: "end-betrayal", tint: "#5a6a4a", src: null, parts: ["emblem.two_glasses"], palette: { c: "#5a6a4a", C: "#36402d", L: "#9ca592" } },
    "end.the_wrong_dose": { shape: "end-arrest", tint: "#3a3a3a", src: null, parts: ["emblem.arrest"], palette: { c: "#3a3a3a", C: "#232323", L: "#888888" } },
    "end.the_counting_house": { shape: "end-betrayal", tint: "#7a6a3a", src: null, parts: ["emblem.ledger"], palette: { c: "#7a6a3a", C: "#4a4023", L: "#afa588" } },
    "end.the_ledger": { shape: "end-arrest", tint: "#6a5a3a", src: null, parts: ["emblem.ledger"], palette: { c: "#6a5a3a", C: "#403623", L: "#a59c88" } },
    "end.the_recall": { shape: "end-betrayal", tint: "#3a5a8a", src: null, parts: ["emblem.bridge"], palette: { c: "#3a5a8a", C: "#233654", L: "#889cb8" } },
    "end.two_masters": { shape: "end-arrest", tint: "#4a4a6a", src: null, parts: ["emblem.envelope"], palette: { c: "#4a4a6a", C: "#2d2d40", L: "#9292a5" } },
    "end.your_fathers_friends": { shape: "end-betrayal", tint: "#5a4a6a", src: null, parts: ["emblem.betrayal"], palette: { c: "#5a4a6a", C: "#362d40", L: "#9c92a5" } },
    "end.the_old_warrant": { shape: "end-arrest", tint: "#3a3040", src: null, parts: ["emblem.paper"], palette: { c: "#3a3040", C: "#231d27", L: "#88828c" } },
    "end.the_kingmaker": { shape: "end-betrayal", tint: "#6a4a2a", src: null, parts: ["emblem.dome"], palette: { c: "#6a4a2a", C: "#402d19", L: "#a5927f" } },
    "end.the_failed_rising": { shape: "end-arrest", tint: "#4a4a5a", src: null, parts: ["emblem.arrest"], palette: { c: "#4a4a5a", C: "#2d2d36", L: "#92929c" } },
    "end.the_queens_shield": { shape: "end-death", tint: "#8a3a3a", src: null, parts: ["emblem.two_glasses"], palette: { c: "#8a3a3a", C: "#542323", L: "#b88888" } },
    "end.in_the_way": { shape: "end-betrayal", tint: "#3a3a48", src: null, parts: ["emblem.envelope"], palette: { c: "#3a3a48", C: "#23232b", L: "#888891" } },
    "end.the_river_wedding": { shape: "end-betrayal", tint: "#3a5a8a", src: null, parts: ["emblem.water"], palette: { c: "#3a5a8a", C: "#233654", L: "#889cb8" } },
    "end.the_broken_match": { shape: "end-death", tint: "#6a6a7a", src: null, parts: ["emblem.fire"], palette: { c: "#6a6a7a", C: "#40404a", L: "#a5a5af" } },
    "end.the_other_bride": { shape: "end-betrayal", tint: "#7a6a7a", src: null, parts: ["emblem.envelope"], palette: { c: "#7a6a7a", C: "#4a404a", L: "#afa5af" } },
    "end.the_dowry": { shape: "end-arrest", tint: "#6a5a3a", src: null, parts: ["emblem.key"], palette: { c: "#6a5a3a", C: "#403623", L: "#a59c88" } },
    "end.the_tasters_chair": { shape: "end-death", tint: "#b8a050", src: null, parts: ["emblem.two_glasses"], palette: { c: "#b8a050", C: "#706130", L: "#d4c696" } },
    "end.the_fish_course": { shape: "end-death", tint: "#5a7a8a", src: null, parts: ["emblem.water"], palette: { c: "#5a7a8a", C: "#364a54", L: "#9cafb8" } },
    "end.the_wrong_cook": { shape: "end-betrayal", tint: "#4a3a2a", src: null, parts: ["emblem.two_glasses"], palette: { c: "#4a3a2a", C: "#2d2319", L: "#92887f" } },
    "end.the_poisoners_friend": { shape: "end-arrest", tint: "#5a4a5a", src: null, parts: ["emblem.gavel"], palette: { c: "#5a4a5a", C: "#362d36", L: "#9c929c" } },

    // Title screen
    "scene.title": { shape: "scene-street", tint: "#2a2030", src: null, parts: ["scene.court_title"] }
  }
});
