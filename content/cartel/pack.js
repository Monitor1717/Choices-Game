// The cartel pack manifest (DESIGN.md 14.20 and 22): meters, ranks, roles, the name
// denylist, and the art table. Data only. Every proper name in this pack is a working
// name and can be changed here and in the other content files without touching the engine.
Game.pack("cartel").define({
  title: "La Costa",
  words: { pitch: "A fishing coast, a company that moves product north, and one life to spend on it.",
    turn: "season", run: "life", runs: "lives", origins: "People", chooseOrigin: "Choose another life", chooseTitle: "Whose life is next", drawn: "Drawn",
    assistHint: "Too fast, or too much to read? Assists in the menu slow the results and flag the risky moves.",
    assists: "Assists", assistAdvance: "Results move on by themselves", assistDanger: "Mark dangerous moves",
    // Phone (DESIGN.md 14.19): install, landscape, and moving progress between devices.
    installHint: "Add the game to your home screen. It opens full screen and plays with no connection.",
    turnPhone: "Turn your phone upright. On the coast, people talk to your face.",
    moveProgress: "Move progress",
    moveProgressHint: "Save your records, endings, and settings to a file, then load it on another device. The life in progress stays here.",
    exportProgress: "Save to a file",
    importProgress: "Load from a file",
    importConfirm: "Replace the records on this device with the ones in the file? What is here now will be gone.",
    importYes: "Replace them",
    importNo: "Keep these",
    importDone: "Records loaded. Every life in the file is on this device now.",
    importWrongPack: "That file is from a different game. Nothing was changed.",
    importNewer: "That file was saved by a newer version of the game. Update this one, then try again.",
    importUnreadable: "That file cannot be read. It may be damaged, or not a save. Nothing was changed." },

  // Succession (DESIGN.md 14.9), as in the mafia pack: only characters with these
  // memories carry a grudge or a favor into the next life (cast.js).
  succession: { carry: [
    { when: { bond: { max: -2 } }, bond: -1, remember: "the_last_one" },
    { when: { bond: { min: 2 } }, bond: 1, remember: "for_the_last_one" }
  ] },

  // DESIGN.md 22.2.
  meters: [
    { id: "heat", name: "Heat", wants: "down", art: "meter.heat",
      bands: ["Nobody", "Noticed", "Named", "Wanted", "Hunted"],
      ends: { min: "too_quiet", max: "extradited" } },
    { id: "product", name: "Product", wants: "up", art: "meter.product",
      bands: ["Dry", "Light", "Moving", "Loaded", "Drowning"],
      ends: { min: "lost_load", max: "too_much_money" } },
    { id: "fear", name: "Fear", wants: "up", art: "meter.fear",
      bands: ["Soft", "Ignored", "Careful", "Feared", "Sung About"],
      ends: { min: "soft", max: "a_legend" } },
    { id: "loyalty", name: "Loyalty", wants: "up", art: "meter.loyalty",
      bands: ["Outsider", "Doubted", "Trusted", "Company", "Owned"],
      ends: { min: "cut_loose", max: "took_the_fall" } }
  ],
  endingPriority: ["heat", "loyalty", "fear", "product"],

  // DESIGN.md 22.3. Each offer sits on the rank it leads to; the cards are in
  // cards/promotions.js. The chair needs a vacancy; a fallback opens it if no story has.
  ranks: [
    { id: "lookout", title: "Lookout", stakes: 1.0, legacy: 1 },
    { id: "runner", title: "Runner", stakes: 1.25, legacy: 2, demote: { when: { any: [{ meters: { fear: { max: 20 } } }, { meters: { loyalty: { max: 20 } } }] }, seasons: 4, card: "demote_runner" },
      offer: { card: "promo_the_delivery", seasons: 8,
               when: { meters: { fear: { min: 55 }, loyalty: { min: 55 } } } } },
    { id: "lieutenant", title: "Lieutenant", stakes: 1.5, legacy: 3, demote: { when: { any: [{ meters: { fear: { max: 20 } } }, { meters: { loyalty: { max: 20 } } }] }, seasons: 4, card: "demote_lieutenant" },
      offer: { card: "promo_the_route", seasons: 12,
               when: { meters: { fear: { min: 60 }, loyalty: { min: 60 } }, flags: { has: ["route_open"] } },
               fallback: { card: "seat_the_route_opens", seasons: 20 } } },
    { id: "plaza_boss", title: "Plaza Boss", stakes: 1.8, legacy: 5, demote: { when: { any: [{ meters: { fear: { max: 20 } } }, { meters: { loyalty: { max: 20 } } }] }, seasons: 4, card: "demote_plaza_boss" },
      offer: { card: "promo_the_plaza", seasons: 14,
               when: { meters: { fear: { min: 65 }, loyalty: { min: 65 } }, flags: { has: ["plaza_open"] } },
               fallback: { card: "seat_the_plaza_opens", seasons: 28 } } },
    { id: "patron", title: "Patrón", stakes: 2.1, legacy: 8, demote: { when: { any: [{ meters: { fear: { max: 20 } } }, { meters: { loyalty: { max: 20 } } }] }, seasons: 4, card: "demote_patron" },
      offer: { card: "promo_the_chair", seasons: 20,
               when: { meters: { fear: { min: 70 }, loyalty: { min: 65 } }, flags: { has: ["chair_empty"] } },
               fallback: { card: "seat_don_evaristo_retires", seasons: 28 } } }
  ],

  // The nickname you earn when you make Runner (DESIGN.md 8.5). On the coast a nickname
  // is in Spanish, because that is the language people give them in. Each must read
  // well alone and as Beto “X” Ibarra.
  nicknames: {
    at: "runner",
    styles: {
      style_violent: ["Martillo", "the Dentist", "Siesta", "Tijeras", "the Undertaker", "Cuchara"],
      style_greedy: ["Diezmo", "Centavo", "the Scale", "Cajero", "Dos Sobres", "Propina"],
      style_generous: ["Regalo", "Santo", "Bolsillos", "the Round", "Limosna", "Aguinaldo"],
      style_quiet: ["Sombra", "the Rumor", "Mudo", "Neblina", "the Furniture", "Bóveda"]
    },
    plain: ["Flaco", "Güero", "Pelón", "Pecas", "Lentes", "Chato"]
  },

  // The Ledger panel's headings and kind words (DESIGN.md 14.8).
  ledger: { owed: "Still owed", settled: "Paid up", people: "Who remembers", grudge: "Bad blood", favor: "A kindness", looseEnds: "Loose ends" },

  roles: {
    superior: [
      { when: { rank: { max: "runner" } }, cast: "tavo" },
      { when: { rank: { min: "lieutenant", max: "plaza_boss" } }, cast: "evaristo" },
      { cast: "partners" }
    ]
  },

  // Tavo, while he likes you, mentions one queued card that has a warning (DESIGN.md 11.3).
  warner: { cast: "tavo", when: { cast: { tavo: { bond: { min: 2 } } } }, every: 8, lead: "{tavo} says " },

  // Read only by the card generator (DESIGN.md 21.3). The game ignores it.
  generator: {
    voice: [
      "Second person, present tense. One to three sentences of card text.",
      "Dry. The humor comes from understatement. The narrator never winks.",
      "Mature, not family friendly. Nothing is softened for the reader.",
      "Violence is specific and told flat: who, with what, and what was left. Never glamour, never a music video.",
      "Characters swear the way they talk. The narrator swears rarely.",
      "Drugs, money, guns, and corruption are shown as business and as consequence.",
      "No slurs, nothing sexual involving anyone under 18, and no sexual violence.",
      "Ordinary people (fishermen, nurses, a mayor, a radio host) are full people with their own reasons. No group is a villain.",
      "English text. Spanish only where a person would really use it: a name, a title, a word in a greeting. Never in a choice label.",
      "No real cartels, traffickers, places used as more than geography, brands, or names from famous crime fiction.",
      "Dialogue uses curly quotes, “like this”. No em dashes anywhere.",
      "Limits: card text 240 characters, a choice label 32, a result line 160, after the slots are filled.",
      "Every choice costs something. A choice moves 2 or 3 meters.",
      "The setting is La Costa around the year 2000: the port town of Puerto Garza, fishing villages, a free port, one paved road north, and a navy base nobody trusts."
    ],
    flags: ["style_greedy", "style_violent", "style_quiet", "style_generous"]
  },

  tuning: {},
  defaultBackground: "bg.street",

  // Names the validator rejects in pools, cast, and card text, matched as whole words,
  // ignoring case. The mafia pack's list (famous crime fiction, real mobsters), then
  // real traffickers and their organizations, and famous cartel fiction.
  denylist: [
    // Famous crime fiction: television
    "Soprano", "Tony Soprano", "Carmela", "Corrado", "Moltisanti", "Paulie", "Gualtieri", "Silvio",
    "Bonpensiero", "Giunta", "Baccalieri", "Bacala", "Aprile", "Cifaretto", "Ralphie",
    "Leotardo", "Sacrimoni", "Lupertazzi", "Blundetto", "Spatafore", "Altieri",
    "Palmice", "Feech", "Hesh", "Rabkin", "Bucco", "Melfi", "La Cerva", "Satriale",
    "Bada Bing", "Vesuvio", "DiMeo", "Parisi", "Gervasi", "Barese", "Johnny Sack",
    "Johnny Cakes", "Big Pussy", "Uncle Junior", "Beansie", "Pine Barrens",
    "Nucky", "Chalky", "Darmody", "Barksdale", "Stringer", "McNulty", "Sobotka",
    "Stanfield", "Marlo", "Bodie", "Vondas", "Freamon", "Carcetti", "Valchek",
    "Omar", "Proposition Joe", "Heisenberg", "Salamanca", "Pinkman", "Ehrmantraut",
    "Schrader", "Tuco", "Gus Fring", "Saul Goodman", "Shelby", "Savastano",
    // Famous crime fiction: film, novels, games
    "Corleone", "Vito", "Sonny", "Fredo", "Santino", "Hagen", "Clemenza", "Tessio",
    "Brasi", "Luca", "Sollozzo", "Tattaglia", "Barzini", "Cuneo", "Stracci",
    "Fanucci", "Pentangeli", "Hyman Roth", "Moe Greene", "Fontane", "Apollonia",
    "Lampone", "Zasa", "Altobello", "Genco", "Woltz", "Carlo Rizzi", "Al Neri",
    "Henry Hill", "Conway", "DeVito", "Cicero", "Billy Batts", "Morrie",
    "Jimmy Two Times", "Carbone", "Santoro", "Rothstein", "Gaggi", "Tangiers",
    "Goodfella", "Bufalino", "Sheeran", "Costigan", "Queenan", "Dignam", "Sosa",
    "Scarface", "Brasco", "Pistone", "Lefty", "Ruggiero", "Sonny Black",
    "Napolitano", "Calogero", "LoSpecchio", "Carlito", "Brigante", "Kleinfeld",
    "Vitti", "Prizzi", "Partanna", "Bandello", "Camonte", "Keyser", "Scaletta",
    "Salieri", "Vercetti", "Bellic", "Forelli", "Pegorino", "Johnny Boy",
    "Terry Malloy", "Johnny Friendly", "Popeye Doyle",
    // Real mobsters and the names around them
    "Capone", "Luciano", "Lansky", "Siegel", "Bugsy", "Gotti", "Gambino", "Genovese",
    "Bonanno", "Colombo", "Lucchese", "Castellano", "Gravano", "Costello",
    "Anastasia", "Giancana", "Bulger", "Whitey", "Gigante", "Persico", "Profaci",
    "Maranzano", "Masseria", "Schultz", "Nitti", "Torrio", "Accardo", "Trafficante",
    "Marcello", "Scarfo", "Riina", "Provenzano", "Valachi", "Hoffa", "Kuklinski",
    "DeMeo", "Massino", "Rastelli", "Galante", "Gaspipe", "Amuso", "DeCavalcante",
    "Merlino", "Flemmi", "Dellacroce", "Aniello", "Bilotti", "Scalise", "Gallo",
    "Magliocco", "Mangano", "Lepke", "Buchalter", "Spilotro", "Aiuppa", "Patriarca",
    "Angiulo", "Zerilli", "Licavoli", "Civella", "Balistrieri", "Magaddino",
    "Buscetta", "Badalamenti", "Morello", "Dillinger", "Escobar", "Sinatra",
    "Sammy the Bull", "Jimmy the Gent", "Joe Bananas", "Crazy Joe", "Dapper Don",
    "Teflon Don", "Kid Twist", "Skinny Razor", "Fat Tony", "Tony Ducks", "Tony Pro",
    "Joe Dogs", "Sam the Plumber", "Inzerillo", "LoCascio", "Sciacca", "Lucchesi",
    // Film makers and actors too tied to the genre
    "Coppola", "Scorsese", "Buscemi", "Tarantino", "Montalbano", "Gandolfini", "Imperioli",
    // Lines too well known to reuse
    "gabagool", "fuhgeddaboudit", "sleeps with the fishes", "take the cannoli",
    "go to the mattresses", "my little friend", "waste management consultant",
    // Real traffickers, the names around them, and their organizations
    "Escobar", "Gacha", "Lehder", "Ochoa", "Orejuela", "Pacho Herrera", "Guzmán", "Guzman",
    "Chapo", "El Chapo", "Zambada", "El Mayo", "Carrillo Fuentes", "Amado Carrillo",
    "Señor de los Cielos", "Lord of the Skies", "Arellano", "Félix Gallardo", "Felix Gallardo",
    "Caro Quintero", "Fonseca Carrillo", "Don Neto", "Cárdenas Guillén", "Lazcano", "Treviño",
    "Beltrán Leyva", "Beltran Leyva", "Mencho", "Oseguera", "Nacho Coronel", "La Barbie",
    "Valdez Villarreal", "Griselda", "Griselda Blanco", "Camarena", "Kiki Camarena",
    "Barry Seal", "George Jung", "Freeway Rick", "Frank Lucas", "Noriega", "Popeye Velásquez",
    "Los Zetas", "Zetas", "Sinaloa", "Medellín", "Medellin", "Cali cartel", "Gulf Cartel",
    "Jalisco", "Michoacán", "Michoacan", "Templarios", "Knights Templar", "Norte del Valle",
    "Culiacán", "Culiacan", "Badiraguato", "Tijuana", "Matamoros", "Juárez", "Juarez",
    "narcocorrido", "narco", "narcos",
    // Famous cartel fiction: film and television
    "Tony Montana", "Montana", "Manolo", "Elvira Hancock", "Salamanca", "Lalo", "Hector Salamanca",
    "Fring", "Eladio", "Juan Bolsa", "Teresa Mendoza", "Epifanio", "Camila Vargas", "Pote",
    "Alarcón", "Alarcon", "Fausto Alarcón", "Omar Navarro", "Elizondro", "Camino del Río",
    "Aurelio Casillas", "Casillas", "Mendoza cartel", "Obregón brothers", "Javier Rodriguez",
    "Amado", "Kiki", "Pacho", "Limón", "Gilberto"
  ],

  // Every piece of art is a key, drawn from content/cartel/art.js. A filled src would win.
  art: {
    // Meter icons
    "meter.heat": { shape: "icon-eye", tint: "#b5483a", src: null, parts: ["icon.heat"] },
    "meter.product": { shape: "icon-coin", tint: "#c2a03c", src: null, parts: ["icon.product"] },
    "meter.fear": { shape: "icon-fist", tint: "#8a6fb0", src: null, parts: ["icon.fear"] },
    "meter.loyalty": { shape: "icon-knot", tint: "#4f8f7e", src: null, parts: ["icon.loyalty"] },

    // Recurring characters
    "cast.evaristo": { shape: "figure-hat", tint: "#6e5a3e", src: null,
      parts: ["head.long", "brow.heavy", "mouth.set", "collar.open", "jacket.guayabera", "hair.receding", "extra.mustache", "hat.vaquero"],
      palette: { s: "#c99a6c", S: "#946640", h: "#c4c0b8", H: "#e2ded6", c: "#6e5a3e", C: "#443826", L: "#a19482", t: "#7a2e2e" } },
    "cast.tavo": { shape: "figure-broad", tint: "#8a4f3a", src: null,
      parts: ["head.square", "extra.stubble", "brow.frown", "mouth.smirk", "collar.open", "jacket.leather", "hair.slick", "extra.chain"],
      palette: { s: "#b07848", S: "#7e5030", h: "#2c2622", H: "#5c504a", c: "#8a4f3a", C: "#563124", L: "#b38d7f", t: "#7a2e2e" } },
    "cast.ines": { shape: "figure-hair", tint: "#4f6a5a", src: null,
      parts: ["head.oval", "brow.flat", "mouth.set", "collar.blouse", "jacket.suit", "hair.bun", "extra.glasses", "extra.earrings"],
      palette: { s: "#e0b28e", S: "#b07a58", h: "#5a5650", H: "#8a8680", c: "#4f6a5a", C: "#314238", L: "#8d9e94", t: "#7a2e2e" } },
    "cast.ruelas": { shape: "figure-badge", tint: "#3e4e6e", src: null,
      parts: ["head.round", "brow.raised", "mouth.smile", "collar.tie", "jacket.uniform", "hair.crop", "extra.mustache", "hat.police"],
      palette: { s: "#c99a6c", S: "#946640", h: "#2c2622", H: "#5c504a", c: "#3e4e6e", C: "#263044", L: "#828ca1", t: "#7a2e2e" } },
    "cast.whitcomb": { shape: "figure-hair", tint: "#3f6a8a", src: null,
      parts: ["head.narrow", "brow.flat", "mouth.set", "collar.blouse", "jacket.suit", "hair.bun", "extra.pin"],
      palette: { s: "#f0d2b6", S: "#c49a7c", h: "#7a3a20", H: "#a05634", c: "#3f6a8a", C: "#274256", L: "#829eb3", t: "#7a2e2e" } },
    "cast.rosa": { shape: "figure-hair", tint: "#8f5a6a", src: null,
      parts: ["head.oval", "brow.raised", "mouth.flat", "collar.blouse", "jacket.soft", "hair.long", "extra.earrings"],
      palette: { s: "#b07848", S: "#7e5030", h: "#2c2622", H: "#5c504a", c: "#8f5a6a", C: "#593842", L: "#b6949e", t: "#7a2e2e" } },
    "cast.anselmo": { shape: "figure-round", tint: "#2e2a30", src: null,
      parts: ["head.round", "brow.flat", "mouth.frown", "collar.clerical", "jacket.soft", "hair.receding", "extra.glasses", "extra.cross"],
      palette: { s: "#e0b28e", S: "#b07a58", h: "#7e7a74", H: "#a8a49c", c: "#2e2a30", C: "#1d1a1e", L: "#777578", t: "#7a2e2e" } },
    "cast.peralta": { shape: "figure-round", tint: "#6f7f6a", src: null,
      parts: ["head.round", "brow.raised", "mouth.smile", "collar.tie", "jacket.suit", "hair.side_part", "extra.mustache", "extra.pin"],
      palette: { s: "#c99a6c", S: "#946640", h: "#2c2622", H: "#5c504a", c: "#6f7f6a", C: "#454f42", L: "#a1ac9e", t: "#7a2e2e" } },
    "cast.tailor": { shape: "figure-slim", tint: "#5a4a6e", src: null,
      parts: ["head.narrow", "brow.flat", "mouth.smirk", "collar.tie", "jacket.pinstripe", "hair.slick", "extra.pocket_square", "extra.ring"],
      palette: { s: "#e0b28e", S: "#b07a58", h: "#2c2622", H: "#5c504a", c: "#5a4a6e", C: "#382e44", L: "#9489a1", t: "#7a2e2e" } },
    "cast.marisol": { shape: "figure-hair", tint: "#a0667a", src: null,
      parts: ["head.oval", "brow.flat", "mouth.smile", "collar.blouse", "jacket.soft", "hair.wavy", "extra.earrings"],
      palette: { s: "#8a5636", S: "#5e3620", h: "#2c2622", H: "#5c504a", c: "#a0667a", C: "#633f4c", L: "#c19ca9", t: "#7a2e2e" } },
    "cast.partners": { shape: "figure-hat", tint: "#3a3a44", src: null,
      parts: ["head.square", "brow.heavy", "mouth.set", "collar.tie", "jacket.coat", "hair.short", "extra.shades", "hat.vaquero"],
      palette: { s: "#c99a6c", S: "#946640", h: "#7e7a74", H: "#a8a49c", c: "#3a3a44", C: "#24242a", L: "#7f7f85", t: "#7a2e2e" } },
    "cast.dunleavy": { shape: "figure-hair", tint: "#6f7f8f", src: null,
      parts: ["head.square", "brow.frown", "mouth.smile", "collar.blouse", "jacket.coat", "hair.curly", "extra.pearls"],
      palette: { s: "#f0d2b6", S: "#c49a7c", h: "#c4c0b8", H: "#e2ded6", c: "#6f7f8f", C: "#454f59", L: "#a1acb6", t: "#7a2e2e" } },

    // Generated extras
    "sil.townie.a": { shape: "figure-round", tint: "#666058", src: null,
      parts: ["head.round", "brow.flat", "mouth.smile", "collar.open", "jacket.guayabera", "hair.short"],
      palette: { s: "#b07848", S: "#7e5030", h: "#2c2622", H: "#5c504a", c: "#666058", C: "#3f3c37", L: "#9c9892", t: "#7a2e2e" } },
    "sil.townie.b": { shape: "figure-hair", tint: "#685860", src: null,
      parts: ["head.oval", "brow.raised", "mouth.flat", "collar.blouse", "jacket.soft", "hair.long", "extra.earrings"],
      palette: { s: "#c99a6c", S: "#946640", h: "#4a3020", H: "#6e4a30", c: "#685860", C: "#40373c", L: "#9d9298", t: "#7a2e2e" } },
    "sil.townie.c": { shape: "figure-slim", tint: "#5a6660", src: null,
      parts: ["head.narrow", "brow.flat", "mouth.flat", "collar.tie", "jacket.suit", "hair.side_part", "extra.glasses"],
      palette: { s: "#8a5636", S: "#5e3620", h: "#2c2622", H: "#5c504a", c: "#5a6660", C: "#383f3c", L: "#949c98", t: "#7a2e2e" } },
    "sil.fisher.a": { shape: "figure-hat", tint: "#4e6070", src: null,
      parts: ["head.square", "extra.stubble", "brow.frown", "mouth.set", "collar.open", "jacket.soft", "hair.short", "hat.straw"],
      palette: { s: "#b07848", S: "#7e5030", h: "#5a5650", H: "#8a8680", c: "#4e6070", C: "#303c45", L: "#8c98a2", t: "#7a2e2e" } },
    "sil.fisher.b": { shape: "figure-broad", tint: "#5c6456", src: null,
      parts: ["head.round", "brow.heavy", "mouth.frown", "collar.turtleneck", "jacket.coat", "hair.crop", "extra.mustache", "hat.cap"],
      palette: { s: "#8a5636", S: "#5e3620", h: "#7e7a74", H: "#a8a49c", c: "#5c6456", C: "#393e35", L: "#959a91", t: "#7a2e2e" } },
    "sil.gun.a": { shape: "figure-broad", tint: "#4f4a45", src: null,
      parts: ["head.square", "extra.stubble", "brow.frown", "mouth.set", "collar.open", "jacket.leather", "hair.slick", "extra.chain", "extra.shades"],
      palette: { s: "#c99a6c", S: "#946640", h: "#2c2622", H: "#5c504a", c: "#4f4a45", C: "#312e2b", L: "#8d8986", t: "#7a2e2e" } },
    "sil.gun.b": { shape: "figure-slim", tint: "#544c42", src: null,
      parts: ["head.oval", "brow.heavy", "mouth.flat", "collar.open", "jacket.guayabera", "hair.short", "extra.scar", "hat.vaquero"],
      palette: { s: "#b07848", S: "#7e5030", h: "#2c2622", H: "#5c504a", c: "#544c42", C: "#342f29", L: "#908b84", t: "#7a2e2e" } },
    "sil.kid.a": { shape: "figure-slim", tint: "#6a5f4a", src: null,
      parts: ["head.narrow", "brow.flat", "mouth.smirk", "collar.open", "jacket.soft", "hair.crop", "hat.cap"],
      palette: { s: "#e0b28e", S: "#b07a58", h: "#4a3020", H: "#6e4a30", c: "#6a5f4a", C: "#423b2e", L: "#9e9789", t: "#7a2e2e" } },
    "sil.kid.b": { shape: "figure-slim", tint: "#5a5f6a", src: null,
      parts: ["head.oval", "brow.raised", "mouth.smirk", "collar.turtleneck", "jacket.leather", "hair.curly"],
      palette: { s: "#5e3a24", S: "#3c2416", h: "#2c2622", H: "#5c504a", c: "#5a5f6a", C: "#383b42", L: "#94979e", t: "#7a2e2e" } },
    "sil.cop.a": { shape: "figure-badge", tint: "#4a5a78", src: null,
      parts: ["head.oval", "brow.frown", "mouth.set", "collar.tie", "jacket.uniform", "hair.crop", "extra.mustache", "hat.police"],
      palette: { s: "#c99a6c", S: "#946640", h: "#2c2622", H: "#5c504a", c: "#4a5a78", C: "#2e384a", L: "#8994a7", t: "#7a2e2e" } },
    "sil.cop.b": { shape: "figure-badge", tint: "#3f4f68", src: null,
      parts: ["head.narrow", "brow.flat", "mouth.set", "collar.tie", "jacket.uniform", "hair.crop", "hat.police"],
      palette: { s: "#8a5636", S: "#5e3620", h: "#2c2622", H: "#5c504a", c: "#3f4f68", C: "#273140", L: "#828d9d", t: "#7a2e2e" } },
    "sil.sailor.a": { shape: "figure-badge", tint: "#c8c4b8", src: null,
      parts: ["head.round", "brow.flat", "mouth.flat", "collar.open", "jacket.uniform", "hair.crop", "hat.cap"],
      palette: { s: "#b07848", S: "#7e5030", h: "#2c2622", H: "#5c504a", c: "#c8c4b8", C: "#7c7a72", L: "#dbd9d1", t: "#7a2e2e" } },

    // Backgrounds
    "bg.default":  { shape: "scene-street", tint: "#2b2420", src: null, parts: ["scene.default"] },
    "bg.street":   { shape: "scene-street", tint: "#3a2e22", src: null, parts: ["scene.street"] },
    "bg.night":    { shape: "scene-street", tint: "#16181f", src: null, parts: ["scene.night"] },
    "bg.rooftop":  { shape: "scene-street", tint: "#2a2a34", src: null, parts: ["scene.rooftop"] },
    "bg.road":     { shape: "scene-street", tint: "#3e3626", src: null, parts: ["scene.road"] },
    "bg.docks":    { shape: "scene-docks", tint: "#1c2a30", src: null, parts: ["scene.docks"] },
    "bg.beach":    { shape: "scene-docks", tint: "#2e3a3a", src: null, parts: ["scene.beach"] },
    "bg.cantina":  { shape: "scene-booth", tint: "#2e2218", src: null, parts: ["scene.cantina"] },
    "bg.office":   { shape: "scene-office", tint: "#2a2a26", src: null, parts: ["scene.office"] },
    "bg.clinic":   { shape: "scene-office", tint: "#2a3030", src: null, parts: ["scene.clinic"] },
    "bg.radio":    { shape: "scene-office", tint: "#2a2430", src: null, parts: ["scene.radio"] },
    "bg.home":     { shape: "scene-home", tint: "#2e2622", src: null, parts: ["scene.home"] },
    "bg.base":     { shape: "scene-precinct", tint: "#222a2e", src: null, parts: ["scene.base"] },
    "bg.ranch":    { shape: "scene-yard", tint: "#2e2a20", src: null, parts: ["scene.ranch"] },
    "bg.church":   { shape: "scene-church", tint: "#2a2230", src: null, parts: ["scene.church"] },
    // The title screen's scene (the shell draws it in place of its skyline when a pack has one).
    "scene.title": { shape: "scene-street", tint: "#3e242a", src: null, parts: ["scene.title"] },

    // Origins
    "origin.lookout": { shape: "figure-slim", tint: "#6a5f4a", src: null,
      parts: ["head.narrow", "brow.raised", "mouth.flat", "collar.open", "jacket.soft", "hair.crop", "hat.cap"],
      palette: { s: "#b07848", S: "#7e5030", h: "#2c2622", H: "#5c504a", c: "#6a5f4a", C: "#423b2e", L: "#9e9789", t: "#7a2e2e" } },
    "origin.fisherman": { shape: "figure-hat", tint: "#3e5a6e", src: null,
      parts: ["head.square", "extra.stubble", "brow.frown", "mouth.set", "collar.open", "jacket.soft", "hair.short", "hat.straw"],
      palette: { s: "#8a5636", S: "#5e3620", h: "#5a5650", H: "#8a8680", c: "#3e5a6e", C: "#263844", L: "#8294a1", t: "#7a2e2e" } },
    "origin.chemist": { shape: "figure-round", tint: "#5a6a5a", src: null,
      parts: ["head.oval", "brow.flat", "mouth.flat", "collar.turtleneck", "jacket.coat", "hair.side_part", "extra.glasses"],
      palette: { s: "#e0b28e", S: "#b07a58", h: "#4a3020", H: "#6e4a30", c: "#5a6a5a", C: "#384238", L: "#949e94", t: "#7a2e2e" } },
    "origin.cop": { shape: "figure-badge", tint: "#2e3e5e", src: null,
      parts: ["head.square", "brow.frown", "mouth.set", "collar.tie", "jacket.uniform", "hair.crop", "extra.mustache", "extra.badge", "hat.police"],
      palette: { s: "#c99a6c", S: "#946640", h: "#5a5650", H: "#8a8680", c: "#2e3e5e", C: "#1d263a", L: "#778296", t: "#7a2e2e" } },
    "origin.pilot": { shape: "figure-slim", tint: "#5e6e7e", src: null,
      parts: ["head.oval", "brow.raised", "mouth.smirk", "collar.open", "jacket.leather", "hair.short", "extra.shades"],
      palette: { s: "#b07848", S: "#7e5030", h: "#2c2622", H: "#5c504a", c: "#5e6e7e", C: "#3a444e", L: "#96a1ab", t: "#7a2e2e" } },
    "origin.daughter": { shape: "figure-hair", tint: "#4a2a3a", src: null,
      parts: ["head.oval", "brow.flat", "mouth.set", "collar.blouse", "jacket.suit", "hair.long", "extra.earrings", "extra.pearls"],
      palette: { s: "#c99a6c", S: "#946640", h: "#2c2622", H: "#5c504a", c: "#4a2a3a", C: "#2e1a24", L: "#89757f", t: "#7a2e2e" } },

    // Endings
    "end.too_quiet": { shape: "end-betrayal", tint: "#8a6fb0", src: null, parts: ["emblem.betrayal"], palette: { c: "#8a6fb0", C: "#56456d", L: "#b3a1cc" } },
    "end.extradited": { shape: "end-arrest", tint: "#3f6a8a", src: null, parts: ["emblem.arrest"], palette: { c: "#3f6a8a", C: "#274256", L: "#829eb3" } },
    "end.lost_load": { shape: "end-death", tint: "#2e4e5e", src: null, parts: ["emblem.water"], palette: { c: "#2e4e5e", C: "#1d303a", L: "#778c96" } },
    "end.too_much_money": { shape: "end-arrest", tint: "#c2a03c", src: null, parts: ["emblem.ledger"], palette: { c: "#c2a03c", C: "#786325", L: "#d7c180" } },
    "end.soft": { shape: "end-death", tint: "#7a2e2e", src: null, parts: ["emblem.death"], palette: { c: "#7a2e2e", C: "#4c1d1d", L: "#a97777" } },
    "end.a_legend": { shape: "end-betrayal", tint: "#8a4f3a", src: null, parts: ["emblem.betrayal"], palette: { c: "#8a4f3a", C: "#563124", L: "#b38d7f" } },
    "end.cut_loose": { shape: "end-betrayal", tint: "#5d5a6e", src: null, parts: ["emblem.betrayal"], palette: { c: "#5d5a6e", C: "#3a3844", L: "#9694a1" } },
    "end.took_the_fall": { shape: "end-arrest", tint: "#4f8f7e", src: null, parts: ["emblem.arrest"], palette: { c: "#4f8f7e", C: "#31594e", L: "#8db6ab" } },
    "end.just_a_kid": { shape: "end-death", tint: "#6a5f4a", src: null, parts: ["emblem.death"], palette: { c: "#6a5f4a", C: "#423b2e", L: "#9e9789" } },
    "end.what_the_roof_saw": { shape: "end-death", tint: "#2a2a34", src: null, parts: ["emblem.death"], palette: { c: "#2a2a34", C: "#1a1a20", L: "#75757b" } },
    "end.behind_on_both": { shape: "end-death", tint: "#3e5a6e", src: null, parts: ["emblem.water"], palette: { c: "#3e5a6e", C: "#263844", L: "#8294a1" } },
    "end.registered_owner": { shape: "end-arrest", tint: "#2e4e5e", src: null, parts: ["emblem.boat"], palette: { c: "#2e4e5e", C: "#1d303a", L: "#778c96" } },
    "end.the_lab": { shape: "end-arrest", tint: "#5a6a5a", src: null, parts: ["emblem.fire"], palette: { c: "#5a6a5a", C: "#384238", L: "#949e94" } },
    "end.free_agent": { shape: "end-betrayal", tint: "#5a4a6e", src: null, parts: ["emblem.betrayal"], palette: { c: "#5a4a6e", C: "#382e44", L: "#9489a1" } },
    "end.badge_and_envelope": { shape: "end-betrayal", tint: "#2e3e5e", src: null, parts: ["emblem.badge"], palette: { c: "#2e3e5e", C: "#1d263a", L: "#778296" } },
    "end.honest_arrest": { shape: "end-death", tint: "#4a5a78", src: null, parts: ["emblem.badge"], palette: { c: "#4a5a78", C: "#2e384a", L: "#8994a7" } },
    "end.burned_on_the_coast": { shape: "end-death", tint: "#7a2e2e", src: null, parts: ["emblem.fire"], palette: { c: "#7a2e2e", C: "#4c1d1d", L: "#a97777" } },
    "end.protected_witness": { shape: "end-betrayal", tint: "#3f6a8a", src: null, parts: ["emblem.betrayal"], palette: { c: "#3f6a8a", C: "#274256", L: "#829eb3" } },
    "end.left_at_the_border": { shape: "end-arrest", tint: "#3f6a8a", src: null, parts: ["emblem.arrest"], palette: { c: "#3f6a8a", C: "#274256", L: "#829eb3" } },
    "end.the_source": { shape: "end-death", tint: "#8f5a6a", src: null, parts: ["emblem.death"], palette: { c: "#8f5a6a", C: "#593842", L: "#b6949e" } },
    "end.fridays_name": { shape: "end-death", tint: "#8f5a6a", src: null, parts: ["emblem.death"], palette: { c: "#8f5a6a", C: "#593842", L: "#b6949e" } },
    "end.dead_air": { shape: "end-arrest", tint: "#2a2430", src: null, parts: ["emblem.arrest"], palette: { c: "#2a2430", C: "#1a161e", L: "#757178" } },
    "end.the_handshake": { shape: "end-death", tint: "#5a4a6e", src: null, parts: ["emblem.two_glasses"], palette: { c: "#5a4a6e", C: "#382e44", L: "#9489a1" } },
    "end.the_wedding": { shape: "end-arrest", tint: "#6e5a3e", src: null, parts: ["emblem.arrest"], palette: { c: "#6e5a3e", C: "#443826", L: "#a19482" } },
    "end.the_coast_road": { shape: "end-betrayal", tint: "#3e3626", src: null, parts: ["emblem.betrayal"], palette: { c: "#3e3626", C: "#262118", L: "#827c72" } },
    "end.forced_down": { shape: "end-arrest", tint: "#5e6e7e", src: null, parts: ["emblem.plane"], palette: { c: "#5e6e7e", C: "#3a444e", L: "#96a1ab" } },
    "end.over_the_weight": { shape: "end-death", tint: "#5e6e7e", src: null, parts: ["emblem.plane"], palette: { c: "#5e6e7e", C: "#3a444e", L: "#96a1ab" } },
    "end.polite": { shape: "end-betrayal", tint: "#4a2a3a", src: null, parts: ["emblem.betrayal"], palette: { c: "#4a2a3a", C: "#2e1a24", L: "#89757f" } },
    "end.your_fathers_daughter": { shape: "end-death", tint: "#4a2a3a", src: null, parts: ["emblem.death"], palette: { c: "#4a2a3a", C: "#2e1a24", L: "#89757f" } },
    "end.in_the_hammock": { shape: "end-death", tint: "#b8a070", src: null, parts: ["emblem.bed"], palette: { c: "#b8a070", C: "#726345", L: "#d1c1a2" } },
    "end.the_partners_vote": { shape: "end-betrayal", tint: "#3a3a44", src: null, parts: ["emblem.betrayal"], palette: { c: "#3a3a44", C: "#24242a", L: "#7f7f85" } },
    "end.north_by_freighter": { shape: "end-arrest", tint: "#6f7f8f", src: null, parts: ["emblem.water"], palette: { c: "#6f7f8f", C: "#454f59", L: "#a1acb6" } }
  }
});
