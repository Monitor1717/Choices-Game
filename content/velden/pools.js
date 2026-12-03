// Pools: named lists of swappable parts. People: recipes for generated extras.
// Pools are shared by every card in the pack. Before adding a pool, look for one that fits.
// No brands, no real places, no real people. Check new names against the denylist
// in pack.js. Velden is invented; so are its streets, bridges, and neighborhoods.
Game.pack("velden").pools({

  // ---- Places ----

  // Crossings between West and East. Reads after "at" or "through".
  "crossing": [
    { text: "the Linden Bridge" }, { text: "the Kalkstrasse checkpoint" }, { text: "the Mill Gate" },
    { text: "the Ostbahn crossing" }, { text: "the brewery footbridge" },
    { text: "the old customs house" }, { text: "the Salt Bridge" },
    { text: "the Brunnenweg tram stop" }, { text: "the Hollerstein lock" },
    { text: "the Marienplatz gate" }, { text: "the Fischmarkt ferry" },
    { text: "the Annenweg sewer" }
  ],

  // East Velden streets and districts. Reads as a name, after "on" or "in".
  "east": [
    { text: "Kalkstrasse" }, { text: "the Hollerstein estate" }, { text: "Brunnenweg" }, { text: "Ostbahn" },
    { text: "Tuchmachergasse" }, { text: "the Lindenhof blocks" }, { text: "Schmiedeplatz" },
    { text: "the Neustift towers" }, { text: "Fährstrasse" }, { text: "Kesselgasse" }, { text: "Rabenweg" },
    { text: "the Ursula quarter" }
  ],

  // West Velden streets and districts. Reads as a name, after "on" or "in".
  "west": [
    { text: "the Weber Quay" }, { text: "Kronenallee" }, { text: "the Hafenviertel" }, { text: "Lessingstrasse" },
    { text: "Am Wehr" }, { text: "Gartenstrasse" }, { text: "the Morgental estate" }, { text: "Fischmarkt" },
    { text: "Annenweg" }, { text: "Kaiserinsel" }, { text: "Uhlandplatz" }, { text: "the Rosenhof arcade" }
  ],

  // Places you meet a source. Reads after "at" or "in".
  "spot": [
    { text: "the café that faces the wall", background: "bg.cafe" },
    { text: "the zoo reptile house", background: "bg.park" },
    { text: "the Annenweg baths", background: "bg.street" },
    { text: "the back pew of Sankt Ursula", background: "bg.church" },
    { text: "a launderette on Am Wehr", background: "bg.street" },
    { text: "the bookshop on Fischmarkt", background: "bg.street" },
    { text: "a bench by the river", background: "bg.bridge" },
    { text: "the palm house", background: "bg.park" },
    { text: "a cinema on Kronenallee", background: "bg.night" },
    { text: "the chess tables", background: "bg.park" },
    { text: "a beer hall on Kronenallee", background: "bg.cafe" },
    { text: "the station buffet", background: "bg.station" }
  ],

  // Dead drops. Reads after "in", "behind", or "under" as written.
  "drop": [
    { text: "a loose cemetery brick" }, { text: "a hollow bench bolt" },
    { text: "the cistern of a café lavatory" }, { text: "a box behind a radiator" },
    { text: "a hymn book in the third pew" }, { text: "a tin buried by the zoo fence" },
    { text: "a gap behind a tram stop map" }, { text: "a fake drain cover on Rabenweg" },
    { text: "the spine of a library atlas" }, { text: "a cracked flowerpot" },
    { text: "an opera cloakroom coat" }, { text: "a rusted mailbox on Kesselgasse" }
  ],

  // What a source has for you. Reads after "a copy of" or "photographs of".
  "secret": [
    { text: "the Directorate's phone book" }, { text: "ministry travel orders" },
    { text: "the Mill Gate guard rota" }, { text: "tank depot fuel returns" },
    { text: "party committee minutes" }, { text: "the university informers" },
    { text: "the border radio codes" }, { text: "a factory export ledger" },
    { text: "a ministry's floor plan" }, { text: "a colonel's expenses" },
    { text: "the military train times" }, { text: "a prison transfer list" }
  ],

  // Cover jobs. Reads after "works as" or "a job as".
  "cover": [
    { text: "a cultural attaché" }, { text: "a trade delegate" }, { text: "a visa officer" },
    { text: "a ribbon importer" }, { text: "a language teacher" },
    { text: "a travel agent" }, { text: "a store buyer" }, { text: "a press officer" },
    { text: "an inspector of war graves" }, { text: "a shipping consultant" },
    { text: "a piano tuner" }, { text: "an oil company surveyor" }
  ],

  // Sums of money. "small" pays a source; "big" pays a network.
  "sum": [
    { text: "two hundred marks", tags: ["small"] }, { text: "five hundred marks", tags: ["small"] },
    { text: "three hundred marks", tags: ["small"] }, { text: "a thousand marks", tags: ["small"] },
    { text: "twenty thousand marks", tags: ["big"] }, { text: "fifty thousand marks", tags: ["big"] },
    { text: "a hundred thousand marks", tags: ["big"] }, { text: "thirty thousand marks", tags: ["big"] }
  ],

  // ---- Names ----

  "name.first.m": [
    { text: "Max" }, { text: "Konrad" }, { text: "Jonas" }, { text: "Felix" }, { text: "Lukas" }, { text: "Anton" },
    { text: "Stefan" }, { text: "Dieter" }, { text: "Emil" }, { text: "Karel" }, { text: "Tomas" }, { text: "Viktor" },
    { text: "Henrik" }, { text: "Paul" }, { text: "Oskar" }, { text: "Ruben" }, { text: "Gregor" }, { text: "Milan" },
    { text: "Leon" }, { text: "Bruno" }, { text: "Arno" }, { text: "Jakob" }, { text: "Ernst" }, { text: "Fritz" },
    { text: "Hugo" }, { text: "Ivo" }, { text: "Jiri" }, { text: "Kaspar" }, { text: "Lorenz" }, { text: "Matthias" },
    { text: "Niklas" }, { text: "Otto" }, { text: "Peter" }, { text: "Rolf" }, { text: "Simon" }, { text: "Ulrich" },
    { text: "Walter" }, { text: "Andrzej" }, { text: "Bela" }, { text: "Ciaran" }, { text: "Duncan" }, { text: "Edwin" },
    { text: "Geoffrey" }, { text: "Hamish" }, { text: "Laszlo" }, { text: "Nigel" }, { text: "Piet" }, { text: "Tobias" },
    { text: "Aurel" }, { text: "Bohdan" }, { text: "Czeslaw" }, { text: "Dominik" }, { text: "Egon" }, { text: "Florian" },
    { text: "Gustav" }, { text: "Ignaz" }, { text: "Jan" }, { text: "Kurt" }, { text: "Ludek" }, { text: "Marius" },
    { text: "Norbert" }, { text: "Pavel" }, { text: "Radek" }, { text: "Severin" }, { text: "Theo" }, { text: "Vaclav" },
    { text: "Wilhelm" }, { text: "Zdenek" }, { text: "Alistair" }, { text: "Crispin" }, { text: "Desmond" }, { text: "Giles" },
    { text: "Rupert" }, { text: "Hector" }, { text: "Martin" }, { text: "Ewald" }, { text: "Ferenc" }, { text: "Gabor" },
    { text: "Istvan" }, { text: "Josef" }
  ],
  "name.first.f": [
    { text: "Hanna" }, { text: "Greta" }, { text: "Ilse" }, { text: "Vera" }, { text: "Katja" }, { text: "Marta" },
    { text: "Ruth" }, { text: "Eva" }, { text: "Lena" }, { text: "Sabine" }, { text: "Ute" }, { text: "Jana" },
    { text: "Irina" }, { text: "Petra" }, { text: "Agnes" }, { text: "Clara" }, { text: "Dora" }, { text: "Elke" },
    { text: "Gisela" }, { text: "Helga" }, { text: "Ingrid" }, { text: "Johanna" }, { text: "Klara" }, { text: "Liesl" },
    { text: "Magda" }, { text: "Nora" }, { text: "Olga" }, { text: "Paula" }, { text: "Renate" }, { text: "Silke" },
    { text: "Thea" }, { text: "Ursel" }, { text: "Wanda" }, { text: "Zofia" }, { text: "Alice" }, { text: "Bridget" },
    { text: "Celia" }, { text: "Daphne" }, { text: "Fiona" }, { text: "Harriet" }, { text: "Imogen" }, { text: "Joan" },
    { text: "Ludmila" }, { text: "Mirka" }, { text: "Sylvie" }, { text: "Edith" },
    { text: "Anka" }, { text: "Berta" }, { text: "Dagmar" }, { text: "Erika" }, { text: "Hedwig" }, { text: "Irma" },
    { text: "Jitka" }, { text: "Marlene" }, { text: "Nadia" }, { text: "Romana" }, { text: "Svetla" }, { text: "Trude" },
    { text: "Vlasta" }, { text: "Zdenka" }, { text: "Beatrix" }, { text: "Cordelia" }, { text: "Eleanor" }, { text: "Frances" },
    { text: "Gwen" }, { text: "Hilary" }, { text: "Isobel" }, { text: "Margery" }, { text: "Philippa" }, { text: "Rosalind" },
    { text: "Agata" }, { text: "Blanka" }, { text: "Hedda" }, { text: "Ottilie" }
  ],
  "name.last": [
    { text: "Arden" }, { text: "Becker" }, { text: "Novotny" }, { text: "Hartung" }, { text: "Ziegler" }, { text: "Prochazka" },
    { text: "Lindner" }, { text: "Kowalczyk" }, { text: "Ostermann" }, { text: "Pfeiffer" }, { text: "Rademacher" }, { text: "Svoboda" },
    { text: "Tannhauser" }, { text: "Ullmann" }, { text: "Vogt" }, { text: "Winkler" }, { text: "Zeman" }, { text: "Albrecht" },
    { text: "Baumgart" }, { text: "Dvorak" }, { text: "Engel" }, { text: "Fiala" }, { text: "Gerlach" }, { text: "Horak" },
    { text: "Imhoff" }, { text: "Janda" }, { text: "Kaiser" }, { text: "Lorenz" }, { text: "Marek" }, { text: "Neumann" },
    { text: "Ortner" }, { text: "Pohl" }, { text: "Quast" }, { text: "Richter" }, { text: "Sommer" }, { text: "Thalberg" },
    { text: "Urban" }, { text: "Valenta" }, { text: "Wendt" }, { text: "Zander" }, { text: "Ashby" }, { text: "Bramwell" },
    { text: "Carrow" }, { text: "Denholm" }, { text: "Fairlie" }, { text: "Gosling" }, { text: "Hatherley" }, { text: "Ingram" },
    { text: "Kittredge" }, { text: "Pendry" }, { text: "Rook" }, { text: "Sallow" }, { text: "Tremaine" },
    { text: "Wyvern" }, { text: "Holub" }, { text: "Benes" }, { text: "Krall" },
    { text: "Bartos" }, { text: "Brenner" }, { text: "Cerny" }, { text: "Dittmar" }, { text: "Eberle" }, { text: "Gruber" },
    { text: "Haas" }, { text: "Jelinek" }, { text: "Kubat" }, { text: "Lehner" }, { text: "Mayr" }, { text: "Moser" },
    { text: "Nemec" }, { text: "Ott" }, { text: "Pekar" }, { text: "Reiter" }, { text: "Rieder" }, { text: "Sedlak" },
    { text: "Steiner" }, { text: "Stransky" }, { text: "Trnka" }, { text: "Vesely" }, { text: "Weiss" }, { text: "Zelenka" },
    { text: "Brandl" }, { text: "Kolar" }, { text: "Hruby" }, { text: "Matousek" }, { text: "Pilz" }, { text: "Seidl" },
    { text: "Strobel" }, { text: "Unger" }, { text: "Vaclavik" }, { text: "Wimmer" }, { text: "Abernethy" }, { text: "Blythe" },
    { text: "Cowdrey" }, { text: "Dunmore" }, { text: "Everley" }, { text: "Fenwick" }, { text: "Garside" }, { text: "Halloran" },
    { text: "Kerslake" }, { text: "Lockyer" }, { text: "Merriman" }, { text: "Northcott" }, { text: "Oakley" }, { text: "Quarrie" },
    { text: "Scrivener" }, { text: "Thursby" }, { text: "Varley" }, { text: "Whitlock" }
  ],
  "name.nick": [
    { text: "Sparrow" }, { text: "the Dentist" }, { text: "Uncle" }, { text: "Professor" }, { text: "the Swiss" },
    { text: "Bishop" }, { text: "Rabbit" }, { text: "Teacup" }, { text: "the Count" }, { text: "Lucky" },
    { text: "the Monk" }, { text: "Pilgrim" }, { text: "Magpie" }, { text: "Heron" }, { text: "the Teller" }, { text: "Fidelio" },
    { text: "the Widow" }, { text: "Cuckoo" }, { text: "Badger" }, { text: "the Postman" }, { text: "Lantern" }, { text: "the Cellist" },
    { text: "Pike" }, { text: "Owl" }, { text: "the Baker" }, { text: "Juniper" }, { text: "the Grocer" }, { text: "Kestrel" },
    { text: "Thimble" }, { text: "Wren" }, { text: "Crocus" }, { text: "the Notary" }
  ]
});

Game.pack("velden").people({
  // The player's own name.
  player:  { first: { he: "name.first.m", she: "name.first.f" }, last: "name.last", nick: 0,
             portraits: ["sil.kid.a"] },
  // Sources and would-be sources: clerks, wives, typists, engineers, students.
  source:  { first: { he: "name.first.m", she: "name.first.f" }, last: "name.last", nick: 0.12,
             portraits: ["sil.source.a", "sil.source.b", "sil.source.c"] },
  // Your own side: other officers, the watchers, the code room.
  officer: { first: { he: "name.first.m", she: "name.first.f" }, last: "name.last", nick: 0,
             portraits: ["sil.officer.a", "sil.officer.b"] },
  // The Directorate's people, and the East's police and border guards.
  east:    { first: { he: "name.first.m", she: "name.first.f" }, last: "name.last", nick: 0,
             portraits: ["sil.east.a", "sil.east.b"] },
  // Men of the East, for a card that needs a man (a guard, a husband).
  eastman: { first: { he: "name.first.m" }, last: "name.last", nick: 0,
             portraits: ["sil.east.a", "sil.east.b"] },
  // West Velden police, other than Kovac.
  cop:     { first: { he: "name.first.m", she: "name.first.f" }, last: "name.last", nick: 0,
             portraits: ["sil.cop.a"] }
});
