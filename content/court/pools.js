// Pools: named lists of swappable parts. People: recipes for generated extras.
// Pools are shared by every card in the pack. Before adding a pool, look for one that fits.
// No brands, no real places, no real people. Check new names against the denylist
// in pack.js. Ardell is invented; so are its towns, rivers, estates, and houses.
Game.pack("court").pools({

  // ---- Places ----

  // Rooms of the Lantern Court. Reads after "in" or "at".
  "room": [
    { text: "the Long Gallery", background: "bg.gallery" },
    { text: "the Mirror Room", background: "bg.gallery" },
    { text: "the Queen's antechamber", background: "bg.throne" },
    { text: "the royal chapel", background: "bg.chapel" },
    { text: "the great kitchen", background: "bg.kitchen" },
    { text: "the stable yard", background: "bg.stables" },
    { text: "the tennis court", background: "bg.garden" },
    { text: "the library", background: "bg.gallery" },
    { text: "the orangery", background: "bg.garden" },
    { text: "the water stairs", background: "bg.river" },
    { text: "the card room", background: "bg.chamber" },
    { text: "the yew walk", background: "bg.garden" }
  ],

  // Country estates in Ardell. Reads as a name, after "at" or "to".
  "estate": [
    { text: "Harrowmere" }, { text: "Fenlow Hall" }, { text: "Cradley" }, { text: "Saltings" },
    { text: "Wexcombe" }, { text: "Ashcombe Park" }, { text: "Thornby" }, { text: "Mardle Abbey" },
    { text: "Kestle" }, { text: "Gallowbrook" }, { text: "Lowmoor" }, { text: "Pennick Court" }
  ],

  // Towns of Ardell. Reads as a name, after "in" or "from".
  "town": [
    { text: "Calvermouth" }, { text: "Ardham" }, { text: "Dunmere" }, { text: "Saltash Cross" },
    { text: "Wendle" }, { text: "Marrowby" }, { text: "Oxley Market" }, { text: "Brennock" },
    { text: "Fallowford" }, { text: "Kingsmere" }, { text: "Tollbridge" }, { text: "Hethersett" }
  ],

  // Gifts that change hands at court. Reads after "a gift of" or "sends you".
  "gift": [
    { text: "a pair of scented gloves" }, { text: "a hooded falcon" }, { text: "a jeweled toothpick" },
    { text: "a clock that plays a hymn" }, { text: "a cask of Morrow wine" }, { text: "a gray hunting dog" },
    { text: "a book of hours" }, { text: "a pearl the size of a pea" }, { text: "a silver salt cellar" },
    { text: "a dwarf orange tree" }, { text: "a velvet riding cloak" }, { text: "a box of candied violets" }
  ],

  // Offices the Crown grants or sells. Reads after "the office of" or "made".
  "office": [
    { text: "Keeper of the Swans" }, { text: "Master of the Hounds" }, { text: "Clerk of the Wardrobe" },
    { text: "Warden of the Salt Marshes" }, { text: "Taster of Wines" }, { text: "Keeper of the Lamps" },
    { text: "Surveyor of the Roads" }, { text: "Master of the Fireworks" }, { text: "Collector at Calvermouth" },
    { text: "Ranger of Lowmoor Chase" }, { text: "Keeper of the Clocks" }, { text: "Comptroller of the Mint" }
  ],

  // What a letter holds. Reads after "a letter about".
  "secret": [
    { text: "the Prince's debts" }, { text: "a bishop's mistress" }, { text: "the Queen's doctors" },
    { text: "a duel nobody reported" }, { text: "Morrow's grain prices" }, { text: "a lord's second family" },
    { text: "the Chancellor's health" }, { text: "a forged land grant" }, { text: "the Guard's pay chests" },
    { text: "a dowry that was never paid" }, { text: "a confession overheard" }, { text: "the Assembly's votes" }
  ],

  // Dishes at the long table. Reads after "a dish of" or "the".
  "dish": [
    { text: "eel pie" }, { text: "stewed lampreys" }, { text: "a swan in pastry" }, { text: "pickled oysters" },
    { text: "a carp in aspic" }, { text: "spiced quinces" }, { text: "jugged hare" }, { text: "salt herring" },
    { text: "a marchpane castle" }, { text: "pigeon in wine" }, { text: "a whole pike" }, { text: "plum custard" }
  ],

  // Sums of money. "small" is a servant's bribe; "big" is a lord's debt.
  "sum": [
    { text: "forty crowns", tags: ["small"] }, { text: "sixty crowns", tags: ["small"] },
    { text: "a hundred crowns", tags: ["small"] }, { text: "twenty crowns", tags: ["small"] },
    { text: "two thousand crowns", tags: ["big"] }, { text: "five thousand crowns", tags: ["big"] },
    { text: "ten thousand crowns", tags: ["big"] }, { text: "three thousand crowns", tags: ["big"] }
  ],

  // ---- Names ----

  "name.first.m": [
    { text: "Kit" }, { text: "Aldo" }, { text: "Bastian" }, { text: "Cosmo" }, { text: "Dorian" }, { text: "Evert" },
    { text: "Fabian" }, { text: "Gideon" }, { text: "Hollis" }, { text: "Jasper" }, { text: "Merrick" }, { text: "Nevil" },
    { text: "Osmund" }, { text: "Piers" }, { text: "Quentin" }, { text: "Rafe" }, { text: "Silas" }, { text: "Ulric" },
    { text: "Valen" }, { text: "Wystan" }, { text: "Benedict" }, { text: "Crispin" }, { text: "Denzil" }, { text: "Felix" },
    { text: "Gervase" }, { text: "Hugo" }, { text: "Jory" }, { text: "Lambert" }, { text: "Mordaunt" }, { text: "Nate" },
    { text: "Perrin" }, { text: "Roland" }, { text: "Severin" }, { text: "Thaddeus" }, { text: "Walden" }, { text: "Barnaby" },
    { text: "Damian" }, { text: "Emrys" }, { text: "Fulke" }, { text: "Hamon" }, { text: "Jocelyn" }, { text: "Lyle" },
    { text: "Marcus" }, { text: "Rowland" }, { text: "Simeon" }, { text: "Tobin" }, { text: "Warin" },
    { text: "Bertram" }, { text: "Everard" }, { text: "Florian" }, { text: "Gilbert" }, { text: "Humbert" }, { text: "Lucius" },
    { text: "Ranulf" }, { text: "Val" }, { text: "Wilfred" }, { text: "Laurence" }, { text: "Miles" }, { text: "Neville" },
    { text: "Reynard" }, { text: "Septimus" }, { text: "Theo" }, { text: "Augustin" }, { text: "Abel" },
    { text: "Cyprian" }, { text: "Emory" }, { text: "Gerard" }, { text: "Hilary" }, { text: "Jerome" }, { text: "Leander" },
    { text: "Matthew" }, { text: "Obadiah" }, { text: "Pascal" }, { text: "Roscoe" }, { text: "Stellan" }, { text: "Tobias" },
    { text: "Urian" }, { text: "Vivian" }
  ],
  "name.first.f": [
    { text: "Kit" }, { text: "Adela" }, { text: "Bettany" }, { text: "Celia" }, { text: "Delphine" }, { text: "Felicity" },
    { text: "Grisel" }, { text: "Honora" }, { text: "Imelda" }, { text: "Jacinta" }, { text: "Katrine" }, { text: "Letitia" },
    { text: "Nell" }, { text: "Odile" }, { text: "Sybil" }, { text: "Thea" }, { text: "Ursula" }, { text: "Winifred" },
    { text: "Alys" }, { text: "Bettina" }, { text: "Cecily" }, { text: "Dorothea" }, { text: "Evelina" }, { text: "Florence" },
    { text: "Gwen" }, { text: "Hester" }, { text: "Juliana" }, { text: "Lorna" }, { text: "Margery" }, { text: "Olympia" },
    { text: "Prudence" }, { text: "Susanna" }, { text: "Agatha" }, { text: "Bridget" }, { text: "Clemence" }, { text: "Dulcie" },
    { text: "Esme" }, { text: "Frances" }, { text: "Griselda" }, { text: "Hedda" }, { text: "Ines" }, { text: "Jessamy" },
    { text: "Lettice" }, { text: "Mabel" }, { text: "Orla" }, { text: "Perpetua" }, { text: "Rhoda" }, { text: "Tabitha" },
    { text: "Verity" }, { text: "Alethea" }, { text: "Bena" }, { text: "Connie" }, { text: "Damaris" }, { text: "Elspeth" },
    { text: "Gillian" }, { text: "Isaura" }, { text: "Linnet" }, { text: "Marigold" }, { text: "Nella" }, { text: "Selina" },
    { text: "Tempe" }, { text: "Viveca" }, { text: "Annabel" }, { text: "Briony" }, { text: "Cordula" }, { text: "Dinah" },
    { text: "Emmeline" }, { text: "Faith" }, { text: "Hesper" }, { text: "Ida" }, { text: "Johanna" }, { text: "Lucinda" },
    { text: "Mercy" }, { text: "Oriel" }, { text: "Phoebe" }, { text: "Rosalie" }, { text: "Sophie" }, { text: "Tamsin" }
  ],
  "name.last": [
    { text: "Ashcombe" }, { text: "Bellamy" }, { text: "Everleigh" }, { text: "Fairley" }, { text: "Garrow" }, { text: "Halloway" },
    { text: "Inchbald" }, { text: "Jessop" }, { text: "Lacey" }, { text: "Norreys" }, { text: "Oakeshott" }, { text: "Pellow" },
    { text: "Quennell" }, { text: "Radlett" }, { text: "Thorne" }, { text: "Underhill" }, { text: "Vane" }, { text: "Westbrook" },
    { text: "Yardley" }, { text: "Blackmore" }, { text: "Cresswell" }, { text: "Deverill" }, { text: "Elmstead" },
    { text: "Holbrook" }, { text: "Ivers" }, { text: "Kendrick" }, { text: "Lowther" }, { text: "Nettleford" }, { text: "Orme" },
    { text: "Rookwood" }, { text: "Stanwick" }, { text: "Trevane" }, { text: "Upcott" }, { text: "Verney" }, { text: "Wainscott" },
    { text: "Abernay" }, { text: "Coldridge" }, { text: "Darrow" }, { text: "Elsworth" }, { text: "Fennimore" }, { text: "Hartwell" },
    { text: "Ingleby" }, { text: "Langridge" }, { text: "Merriam" }, { text: "Nighton" }, { text: "Penhallow" }, { text: "Redfern" },
    { text: "Sedgwick" }, { text: "Tallow" }, { text: "Umfrey" }, { text: "Varden" }, { text: "Whitmore" }, { text: "Ashburn" },
    { text: "Brackley" }, { text: "Calloway" }, { text: "Dewhurst" }, { text: "Esterley" }, { text: "Gorringe" }, { text: "Hawtrey" },
    { text: "Larkin" }, { text: "Moberly" }, { text: "Northam" }, { text: "Overton" }, { text: "Pryor" }, { text: "Ravensey" },
    { text: "Sturridge" }, { text: "Tolland" }, { text: "Wexley" }, { text: "Ambery" }, { text: "Brightwell" }, { text: "Cordell" },
    { text: "Halsey" }, { text: "Marchbank" }, { text: "Pennock" }, { text: "Stavely" }, { text: "Thursley" }, { text: "Wraxall" },
    { text: "Ainsley" }, { text: "Bexley" }, { text: "Challoner" }, { text: "Dauntsey" }, { text: "Fairclough" }, { text: "Gascoyne" },
    { text: "Hollins" }, { text: "Kettleby" }, { text: "Leveret" }, { text: "Mountford" }, { text: "Pargeter" }, { text: "Quarles" },
    { text: "Rainsford" }, { text: "Selwood" }, { text: "Trelask" }, { text: "Vavasour" }, { text: "Wolverton" }, { text: "Arkwright" },
    { text: "Beaucourt" }, { text: "Corbet" }, { text: "Damerel" }, { text: "Fennick" }, { text: "Gravener" }, { text: "Mallet" }
  ],
  "name.nick": [
    { text: "Sparrow" }, { text: "the Lute" }, { text: "Uncle" }, { text: "Scholar" }, { text: "Spaniel" },
    { text: "Ruffles" }, { text: "Rabbit" }, { text: "Teacup" }, { text: "the Count" }, { text: "Lucky" },
    { text: "the Monk" }, { text: "Pilgrim" }, { text: "Magpie" }, { text: "Heron" }, { text: "Peacock" }, { text: "Honeypot" },
    { text: "the Widow" }, { text: "Cuckoo" }, { text: "Badger" }, { text: "Weasel" }, { text: "Lantern" }, { text: "Lutenist" },
    { text: "Pike" }, { text: "Owl" }, { text: "the Baker" }, { text: "Juniper" }, { text: "the Grocer" }, { text: "Kestrel" },
    { text: "Thimble" }, { text: "Wren" }, { text: "Crocus" }, { text: "the Notary" }
  ]
});

Game.pack("court").people({
  // The player's own name.
  player:   { first: { he: "name.first.m", she: "name.first.f" }, last: "name.last", nick: 0,
              portraits: ["sil.kid.a"] },
  // Lords and ladies of the court, rivals and friends.
  courtier: { first: { he: "name.first.m", she: "name.first.f" }, last: "name.last", nick: 0.12,
              portraits: ["sil.courtier.a", "sil.courtier.b", "sil.courtier.c"] },
  // Lords only, for a card that needs a man (a husband, a duelist, a son).
  lord:     { first: { he: "name.first.m" }, last: "name.last", nick: 0.1,
              portraits: ["sil.courtier.a", "sil.courtier.c"] },
  // Ladies only, for a card that needs a woman (a wife, a maid of honor).
  lady:     { first: { she: "name.first.f" }, last: "name.last", nick: 0.1,
              portraits: ["sil.courtier.b"] },
  // Cooks, grooms, maids, footmen, and the people who carry the letters.
  servant:  { first: { he: "name.first.m", she: "name.first.f" }, last: "name.last", nick: 0.1,
              portraits: ["sil.servant.a", "sil.servant.b"] },
  // Wool men, goldsmiths, printers, and everyone in town who wants something from court.
  merchant: { first: { he: "name.first.m", she: "name.first.f" }, last: "name.last", nick: 0.1,
              portraits: ["sil.merchant.a"] },
  // The Queen's Guard, other than Captain Varga.
  guard:    { first: { he: "name.first.m", she: "name.first.f" }, last: "name.last", nick: 0,
              portraits: ["sil.guard.a"] },
  // Morrow's people at court: secretaries, cousins, and spies who call themselves cousins.
  morrow:   { first: { he: "name.first.m", she: "name.first.f" }, last: "name.last", nick: 0,
              portraits: ["sil.morrow.a", "sil.morrow.b"] },
  // Priests, chaplains, and the Bishop's clerks.
  cleric:   { first: { he: "name.first.m", she: "name.first.f" }, last: "name.last", nick: 0,
              portraits: ["sil.cleric.a"] }
});
