// Pools: named lists of swappable parts. People: recipes for generated extras.
// Pools are shared by every card in the pack. Before adding a pool, look for one that fits.
// No brands, no real businesses, no real people. Check new names against the denylist
// in pack.js. Place names are Spanish because that is what they are called; card text
// around them stays English.
Game.pack("cartel").pools({

  // ---- Places ----

  // Businesses in Puerto Garza that pay the plaza. Reads after "at", "from", "the owner of".
  "business": [
    { text: "the ice plant on the Malecón", tags: ["protected", "docks"], background: "bg.docks" },
    { text: "the pharmacy on Calle Real", tags: ["protected"], background: "bg.street" },
    { text: "the bus station café", tags: ["protected"], background: "bg.cantina" },
    { text: "the tire shop on the coast road", tags: ["protected"], background: "bg.road" },
    { text: "the cold storage by the fish market", tags: ["protected", "docks"], background: "bg.docks" },
    { text: "the funeral home on Calle de la Aduana", tags: ["protected"], background: "bg.church" },
    { text: "the bakery on Calle Pescadores", tags: ["protected"], background: "bg.street" },
    { text: "the hardware store across from the church", tags: ["protected"], background: "bg.street" },
    { text: "the dance hall by the bus station", tags: ["protected"], background: "bg.cantina" },
    { text: "the boat yard at the end of the Malecón", tags: ["protected", "docks"], background: "bg.docks" },
    { text: "the money exchange on Calle Real", tags: ["protected"], background: "bg.office" },
    { text: "the car wash on Avenida del Puerto", tags: ["protected"], background: "bg.road" },
    { text: "the seafood restaurant on the beach", tags: ["protected"], background: "bg.beach" },
    { text: "the furniture store on Calle de la Aduana", tags: ["protected"], background: "bg.street" },
    { text: "the gas station at the edge of town", tags: ["protected"], background: "bg.road" },
    { text: "the hotel by the free port", tags: ["protected"], background: "bg.office" },
    { text: "the cantina on Callejón de las Redes", tags: ["protected"], background: "bg.cantina" },
    { text: "the radio repair on Calle Pescadores", tags: ["protected"], background: "bg.street" },
    { text: "the trucking yard on the road north", tags: ["protected"], background: "bg.road" },
    { text: "the netmaker's shed by the fish market", tags: ["protected", "docks"], background: "bg.docks" },
    { text: "the pool hall on Avenida del Puerto", tags: ["protected"], background: "bg.cantina" },
    { text: "the shoe store on Calle Real", tags: ["protected"], background: "bg.street" },
    { text: "the bridal shop across from the plaza", tags: ["protected"], background: "bg.street" },
    { text: "the tortilla shop on Calle Pescadores", tags: ["protected"], background: "bg.street" }
  ],

  // Villages up and down the coast. Reads after "in", "from", "to".
  "village": [
    { text: "Boca Seca" }, { text: "Playa Ceniza" }, { text: "El Ancla" }, { text: "Los Cangrejos" },
    { text: "Santa Brígida" }, { text: "Punta Garrapata" }, { text: "La Salina" }, { text: "Tres Palmas" },
    { text: "San Telmo de la Costa" }, { text: "El Faro Viejo" }, { text: "Barra Chica" }, { text: "Ojo de Agua" }
  ],

  // Fishing boats. Reads as a name: "the {boat}".
  "boat": [
    { text: "Dos Hermanas" }, { text: "Santa Lucía" }, { text: "Estrella del Norte" }, { text: "Doña Chela" },
    { text: "Mi Lupita" }, { text: "Esperanza II" }, { text: "La Gaviota" }, { text: "San Pedro Pescador" },
    { text: "Rosa de Guadalupe" }, { text: "El Último Viaje" }, { text: "Niña Bonita" }, { text: "Tres Marías" },
    { text: "La Consentida" }, { text: "Corazón de Plata" }
  ],

  // What a load hides inside. Reads after "a truck of", "a container of", "under".
  "cover": [
    { text: "frozen shrimp" }, { text: "bathroom tiles" }, { text: "car batteries" }, { text: "bananas" },
    { text: "canned tuna" }, { text: "used tires" }, { text: "school notebooks" }, { text: "coconut oil" },
    { text: "plastic chairs" }, { text: "cement" }, { text: "dried chiles" }, { text: "fishing nets" },
    { text: "ceramic saints" }, { text: "mangoes" }, { text: "roofing tin" }, { text: "baby formula" }
  ],

  // Sums of money. "mid" is what a runner handles; "big" is a plaza's week.
  "sum": [
    { text: "eight thousand dollars", tags: ["small"] },
    { text: "eleven thousand dollars", tags: ["small"] },
    { text: "six thousand dollars", tags: ["small"] },
    { text: "forty thousand dollars", tags: ["mid"] },
    { text: "sixty thousand dollars", tags: ["mid"] },
    { text: "thirty-five thousand dollars", tags: ["mid"] },
    { text: "ninety thousand dollars", tags: ["mid"] },
    { text: "four hundred thousand dollars", tags: ["big"] },
    { text: "a million and a half dollars", tags: ["big"] },
    { text: "seven hundred thousand dollars", tags: ["big"] },
    { text: "two million dollars", tags: ["big"] }
  ],

  // Why a payment is late. Reads after "says".
  "excuse.late": [
    { text: "the bank in the capital froze everything for a week" },
    { text: "a cousin's wedding ate the month" },
    { text: "the navy boarded the boat and kept the engine" },
    { text: "the truck broke an axle outside La Salina" },
    { text: "the money is coming, it is just coming slowly" },
    { text: "a storm kept the boats in for nine days" },
    { text: "the accountant had a heart attack, a small one" },
    { text: "the customs man raised his price without warning" },
    { text: "the dollar moved and nobody told him" }
  ],

  // ---- Names ----

  "name.first.m": [
    "Adrián", "Agustín", "Alonso", "Álvaro", "Andrés", "Arturo", "Beto", "Bruno", "Camilo", "César",
    "Cirilo", "Cruz", "Damián", "Delfino", "Efraín", "Eliseo", "Emilio", "Esteban", "Eusebio", "Fabián",
    "Federico", "Fermín", "Gerardo", "Gregorio", "Héctor", "Hilario", "Horacio", "Iván", "Jacinto", "Jaime",
    "Javier", "Joel", "Jorge", "Julián", "Leandro", "Leonel", "Lorenzo", "Lucio", "Manuel", "Marcelo",
    "Mario", "Mateo", "Mauricio", "Moisés", "Néstor", "Octavio", "Óscar", "Pascual", "Raúl", "Refugio",
    "René", "Rigoberto", "Rodolfo", "Rubén", "Salvador", "Samuel", "Saúl", "Sergio", "Teodoro", "Tomás",
    "Ulises", "Valentín", "Vicente", "Wenceslao", "Yair", "Zacarías", "Abel", "Benito", "Chema", "Nacho"
  ],
  "name.first.f": [
    "Adela", "Alma", "Amparo", "Ana", "Araceli", "Beatriz", "Blanca", "Carmen", "Cecilia", "Claudia",
    "Consuelo", "Dolores", "Elena", "Elvira", "Esperanza", "Estela", "Eva", "Fernanda", "Gloria", "Graciela",
    "Guadalupe", "Irma", "Isabel", "Josefina", "Juana", "Laura", "Leticia", "Lidia", "Lorena", "Lucía",
    "Luz", "Magdalena", "Marcela", "Margarita", "María", "Mercedes", "Mónica", "Norma", "Olga", "Patricia",
    "Paz", "Pilar", "Raquel", "Reyna", "Rocío", "Rosario", "Socorro", "Susana", "Verónica", "Yolanda"
  ],
  "name.last": [
    "Acosta", "Aguilar", "Alvarado", "Anaya", "Arce", "Ávila", "Báez", "Bañuelos", "Becerra", "Bermúdez",
    "Cabrera", "Calderón", "Camacho", "Campos", "Cano", "Carrasco", "Castañeda", "Cervantes", "Cisneros", "Contreras",
    "Cordero", "Corona", "Cuevas", "Delgado", "Domínguez", "Escamilla", "Espinoza", "Esquivel", "Estrada", "Fajardo",
    "Figueroa", "Fuentes", "Galindo", "Gallegos", "Gamboa", "Godínez", "Guerrero", "Ibarra", "Iglesias", "Jaramillo",
    "Lara", "Leal", "Lozano", "Luna", "Macías", "Maldonado", "Manzano", "Marín", "Medina", "Mejía",
    "Meléndez", "Miranda", "Molina", "Montes", "Morales", "Muñoz", "Navarrete", "Nieves", "Olvera", "Orozco",
    "Pacheco", "Padilla", "Palacios", "Paredes", "Pineda", "Quiroz", "Ramírez", "Rangel", "Reséndiz", "Ríos",
    "Robles", "Rosales", "Salas", "Salazar", "Sandoval", "Santana", "Serrano", "Solís", "Soto", "Tapia",
    "Tejeda", "Toledo", "Trejo", "Urías", "Valencia", "Vargas", "Vázquez", "Vega", "Villanueva", "Zamora"
  ],
  "name.nick": [
    "Gato", "Toro", "Huesos", "Pájaro", "Mosca", "Tuerto", "Zurdo", "Chivo", "Conejo", "Tecolote",
    "Perico", "Calaca", "Cabezón", "Tigre", "Pollo", "Tlacuache", "Trompas", "Ranas", "Muelas", "Guapo"
  ],
  // Americans: agents, buyers, pilots.
  "name.us.m": [
    "Doug", "Ray", "Kevin", "Gary", "Scott", "Brian", "Wade", "Curtis", "Dale", "Neil", "Todd", "Russ"
  ],
  "name.us.f": [
    "Karen", "Denise", "Lori", "Tammy", "Joanne", "Sheila", "Brenda", "Paula", "Lynn", "Robin"
  ],
  "name.us.last": [
    "Kessler", "Pruitt", "Halvorsen", "McAllister", "Durand", "Breck", "Tolliver", "Ashby", "Strand",
    "Fenwick", "Garrity", "Ostrowski", "Hollis", "Lindgren", "Varner", "Coyle"
  ]
});

// People: generated extras. "first" maps a pronoun to a pool of first names.
// "nick" is the chance of a nickname, drawn from "name.nick".
Game.pack("cartel").people({
  // The player's own name.
  player:   { first: { he: "name.first.m", she: "name.first.f" }, last: "name.last", nick: 0,
              portraits: ["sil.kid.a"] },
  // People of Puerto Garza and the villages: shopkeepers, nurses, neighbors.
  townie:   { first: { he: "name.first.m", she: "name.first.f" }, last: "name.last", nick: 0,
              portraits: ["sil.townie.a", "sil.townie.b", "sil.townie.c"] },
  // Fishermen and boat owners. Always he on the card.
  fisher:   { first: { he: "name.first.m" }, last: "name.last", nick: 0.2,
              portraits: ["sil.fisher.a", "sil.fisher.b"] },
  // The Company's gunmen and the men around them.
  gunman:   { first: { he: "name.first.m" }, last: "name.last", nick: 0.6,
              portraits: ["sil.gun.a", "sil.gun.b"] },
  // Kids who work the rooftops and the radios.
  kid:      { first: { he: "name.first.m", she: "name.first.f" }, last: "name.last", nick: 0.3,
              portraits: ["sil.kid.a", "sil.kid.b"] },
  // Town police, nearly all on the payroll.
  cop:      { first: { he: "name.first.m", she: "name.first.f" }, last: "name.last", nick: 0,
              portraits: ["sil.cop.a", "sil.cop.b"] },
  // Policemen, for a card that needs the officer to be a man (a brother, a husband).
  policeman: { first: { he: "name.first.m" }, last: "name.last", nick: 0,
              portraits: ["sil.cop.a", "sil.cop.b"] },
  // Navy sailors and petty officers from the base.
  sailor:   { first: { he: "name.first.m" }, last: "name.last", nick: 0,
              portraits: ["sil.sailor.a"] },
  // Americans from up north: buyers, pilots, a man from a bank.
  american: { first: { he: "name.us.m", she: "name.us.f" }, last: "name.us.last", nick: 0,
              portraits: ["sil.townie.c"] }
});
