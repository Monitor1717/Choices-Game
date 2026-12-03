// Pools: named lists of swappable parts. People: recipes for generated extras.
// Pools are shared by every card in the pack. Before adding a pool, look for one that fits.
// No brands, no real businesses, no real people. Check new names against the denylist
// in pack.js. Port Calder is the mafia pack's city; its places here are City Hall's.
Game.pack("cityhall").pools({

  // ---- Places ----

  // Wards and neighborhoods. Reads after "in", "from", "the".
  "ward": [
    { text: "the Ninth Ward" }, { text: "the Fourteenth Ward" }, { text: "the Twenty-Second Ward" },
    { text: "the Third Ward" }, { text: "the Thirty-First Ward" }, { text: "the Eleventh Ward" },
    { text: "the Forty-Fourth Ward" }, { text: "the Sixth Ward" }, { text: "the Nineteenth Ward" },
    { text: "the Twenty-Seventh Ward" }, { text: "the Thirty-Eighth Ward" }, { text: "the Second Ward" }
  ],

  // Streets in the precincts. Reads as a name.
  "street": [
    { text: "Kiln Street" }, { text: "Ostrava Avenue" }, { text: "Gantry Street" }, { text: "Tolliver Road" },
    { text: "Pell Street" }, { text: "Ninth Avenue" }, { text: "Quarry Hill Road" }, { text: "Larkin Street" },
    { text: "Mercy Avenue" }, { text: "Canal Street" }, { text: "Harbor View Drive" }, { text: "Saint Casimir Place" },
    { text: "Brewer's Row" }, { text: "Lantern Street" }
  ],

  // Places people meet you. Reads after "at" or "in".
  "spot": [
    { text: "the Saint Casimir parish hall", background: "bg.club" },
    { text: "the diner on Gantry Street", background: "bg.diner" },
    { text: "a church basement on Mercy Avenue", background: "bg.church" },
    { text: "the veterans' post on Tolliver Road", background: "bg.club" },
    { text: "the bowling alley on Larkin Street", background: "bg.club" },
    { text: "a funeral home on Ostrava Avenue", background: "bg.church" },
    { text: "the senior center on Pell Street", background: "bg.precinct" },
    { text: "the union hall on Canal Street", background: "bg.club" },
    { text: "a laundromat on Ninth Avenue", background: "bg.street" },
    { text: "the bakery under the Club", background: "bg.club" },
    { text: "a bar on Brewer's Row", background: "bg.club" },
    { text: "the firehouse on Kiln Street", background: "bg.precinct" }
  ],

  // What a precinct needs fixed. Reads after "fix" or "the city has not fixed".
  "fix": [
    { text: "the streetlight on the corner" }, { text: "the pothole outside the school" },
    { text: "the stop sign the plow took out" }, { text: "the hydrant that has leaked since spring" },
    { text: "the bus shelter with no roof" }, { text: "the sidewalk the tree roots lifted" },
    { text: "the swing set in the little park" }, { text: "the garbage pickup that skips the block" },
    { text: "the crosswalk paint nobody can see" }, { text: "the sewer that backs up in every rain" },
    { text: "the abandoned car on the corner" }, { text: "the alley light behind the church" }
  ],

  // City jobs to hand out. Reads after "a job as" or "a job at".
  "job": [
    { text: "a building inspector" }, { text: "a crossing guard" }, { text: "a meter reader" },
    { text: "a clerk in the water department" }, { text: "a driver in Streets and Sanitation" },
    { text: "a night watchman at the bus garage" }, { text: "a deputy in the parks office" },
    { text: "a dispatcher for the snowplows" }, { text: "an assistant to the deputy assessor" },
    { text: "a tree trimmer for Forestry" }, { text: "a gatekeeper at the city dump" },
    { text: "a cashier at the license bureau" }
  ],

  // City contracts. Reads after "the contract for".
  "contract": [
    { text: "the school roofs" }, { text: "the snowplow fleet" }, { text: "the new parking meters" },
    { text: "the bridge paint" }, { text: "the courthouse windows" }, { text: "the streetlight bulbs" },
    { text: "the towing lots" }, { text: "the sewer lining on the east side" }, { text: "the uniforms for the fire department" },
    { text: "the asphalt for the summer" }, { text: "the elevator repairs at City Hall" }, { text: "the lunch program for the schools" }
  ],

  // Sums of money. "small" is a precinct's world; "big" is a council deal.
  "sum": [
    { text: "two hundred dollars", tags: ["small"] }, { text: "five hundred dollars", tags: ["small"] },
    { text: "a thousand dollars", tags: ["small"] }, { text: "three hundred dollars", tags: ["small"] },
    { text: "twenty thousand dollars", tags: ["big"] }, { text: "fifty thousand dollars", tags: ["big"] },
    { text: "a hundred thousand dollars", tags: ["big"] }, { text: "forty thousand dollars", tags: ["big"] }
  ],

  // ---- Names ----

  "name.first.m": [
    { text: "Eddie" }, { text: "Stan" }, { text: "Leon" }, { text: "Marty" }, { text: "Ray" }, { text: "Walt" },
    { text: "Dennis" }, { text: "Hector" }, { text: "Andre" }, { text: "Gus" }, { text: "Phil" }, { text: "Tomasz" },
    { text: "Curtis" }, { text: "Frankie" }, { text: "Luis" }, { text: "Norm" }, { text: "Vince" }, { text: "Darnell" },
    { text: "Kevin" }, { text: "Ted" }, { text: "Ricky" }, { text: "Bernard" }, { text: "Mike" }, { text: "Jerry" },
    { text: "Augie" }, { text: "Benny" }, { text: "Carl" }, { text: "Desmond" }, { text: "Emil" }, { text: "Floyd" },
    { text: "Gene" }, { text: "Hal" }, { text: "Iggy" }, { text: "Jimmy" }, { text: "Kaz" }, { text: "Lloyd" },
    { text: "Manny" }, { text: "Nate" }, { text: "Orrin" }, { text: "Pete" }, { text: "Rudy" }, { text: "Sal" },
    { text: "Terry" }, { text: "Victor" }, { text: "Wendell" }, { text: "Abe" }, { text: "Dwayne" }, { text: "Chet" }
  ],
  "name.first.f": [
    { text: "Dot" }, { text: "Irene" }, { text: "Carmen" }, { text: "Bev" }, { text: "Loretta" }, { text: "Gail" },
    { text: "Yolanda" }, { text: "Peg" }, { text: "Marisa" }, { text: "Denise" }, { text: "Halina" }, { text: "Rose" },
    { text: "Tamika" }, { text: "Joanne" }, { text: "Lucy" }, { text: "Wanda" }, { text: "Fran" }, { text: "Angela" },
    { text: "Ruthie" }, { text: "Connie" },
    { text: "Agnes" }, { text: "Barb" }, { text: "Cheryl" }, { text: "Delores" }, { text: "Edna" }, { text: "Flo" },
    { text: "Gina" }, { text: "Hattie" }, { text: "Ilona" }, { text: "Janine" }, { text: "Kay" }, { text: "Lori" },
    { text: "Maxine" }, { text: "Nadia" }, { text: "Opal" }, { text: "Patrice" }, { text: "Rita" }, { text: "Sylvia" },
    { text: "Teresa" }, { text: "Valerie" }, { text: "Bea" }, { text: "Midge" }, { text: "Lupe" }, { text: "Shirley" }
  ],
  "name.last": [
    { text: "Novak" }, { text: "Dombrowski" }, { text: "Hennessy" }, { text: "Szabo" }, { text: "Okafor" }, { text: "Castellano" },
    { text: "Wojcik" }, { text: "Gallagher" }, { text: "Ruiz" }, { text: "Petrakis" }, { text: "Brennan" }, { text: "Lindgren" },
    { text: "Kaminski" }, { text: "Tully" }, { text: "Pasko" }, { text: "Haddad" }, { text: "Ferraro" }, { text: "Coyle" },
    { text: "Jablonski" }, { text: "Whitaker" }, { text: "Delgado" }, { text: "Mroz" }, { text: "Tobin" }, { text: "Ambrose" },
    { text: "Greer" }, { text: "Stanek" }, { text: "Fitzgibbon" }, { text: "Oyelaran" },
    { text: "Abel" }, { text: "Bialek" }, { text: "Carmody" }, { text: "Duda" }, { text: "Esposito" }, { text: "Flannery" },
    { text: "Grabowski" }, { text: "Hollis" }, { text: "Ianello" }, { text: "Jankowski" }, { text: "Keogh" }, { text: "Lisowski" },
    { text: "Mahoney" }, { text: "Nakamura" }, { text: "Orlicz" }, { text: "Prus" }, { text: "Quinlan" }, { text: "Rinaldi" },
    { text: "Sokol" }, { text: "Trevino" }, { text: "Urbanek" }, { text: "Vasquez" }, { text: "Waszak" }, { text: "Yost" },
    { text: "Zielinski" }, { text: "Carrigan" }, { text: "Mensah" }, { text: "Halloran" }
  ],
  "name.nick": [
    { text: "Red" }, { text: "Bud" }, { text: "Smiley" }, { text: "Sully" }, { text: "Chip" }, { text: "Babe" },
    { text: "Moose" }, { text: "Lefty" },
    { text: "Doc" }, { text: "Duke" }, { text: "Gabby" }, { text: "Shorty" }, { text: "Ace" }, { text: "Bunny" }, { text: "Tiny" }, { text: "Hap" }
  ]
});

Game.pack("cityhall").people({
  // The player's own name.
  player:   { first: { he: "name.first.m", she: "name.first.f" }, last: "name.last", nick: 0,
              portraits: ["sil.kid.a"] },
  // Voters, neighbors, shopkeepers, the people in the precinct.
  voter:    { first: { he: "name.first.m", she: "name.first.f" }, last: "name.last", nick: 0,
              portraits: ["sil.voter.a", "sil.voter.b", "sil.voter.c"] },
  // Men of the precinct, for a card that needs a man (a husband, a son).
  voterman: { first: { he: "name.first.m" }, last: "name.last", nick: 0,
              portraits: ["sil.voter.a", "sil.voter.c"] },
  // City workers, clerks, and campaign staff.
  staffer:  { first: { he: "name.first.m", she: "name.first.f" }, last: "name.last", nick: 0,
              portraits: ["sil.staff.a", "sil.staff.b"] },
  // Ward bosses, aldermen, and the Club's other men and women.
  pol:      { first: { he: "name.first.m", she: "name.first.f" }, last: "name.last", nick: 0.4,
              portraits: ["sil.pol.a", "sil.pol.b"] },
  // Port Calder police.
  cop:      { first: { he: "name.first.m", she: "name.first.f" }, last: "name.last", nick: 0,
              portraits: ["sil.cop.a"] },
  // Reporters other than Delia: TV, radio, the neighborhood weeklies.
  press:    { first: { he: "name.first.m", she: "name.first.f" }, last: "name.last", nick: 0,
              portraits: ["sil.press.a"] },
  // Contractors and the men who bid on city work.
  builder:  { first: { he: "name.first.m" }, last: "name.last", nick: 0.3,
              portraits: ["sil.builder.a"] }
});
