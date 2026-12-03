// More core cards for the street ranks (Lookout and Runner).
// Sides are mixed: either side may be the careful one.
Game.pack("cartel").cards([

  {
    id: "core_the_wrong_house",
    title: "The Wrong House",
    tags: ["loads", "town"],
    when: { rank: { max: "runner" } },
    speaker: "woman",
    slots: { woman: { person: "townie" }, village: { pool: "village" } },
    background: "bg.home",
    text: "You deliver [[the bag|the cooler|the package]] to the blue house in {village}, as told. {woman}, who answers the door [[in an apron|holding a baby|with flour on {woman.his} hands]], has never seen you, and has a husband who [[is a police officer|works at the base|drives for the Tailor]].",
    left: {
      label: "Apologize. Walk away fast.",
      meters: { product: "-s", loyalty: "-s", heat: "-m" },
      result: "You find the right blue house [[two streets over|an hour later|after asking a child]]. You're late. {tavo} hears about the first blue house before you get home."
    },
    right: {
      label: "Give {woman.him} money to forget.",
      meters: { product: "-s", heat: "+m" },
      result: "{woman.first} takes it, [[shuts the door|counts it|puts it in the apron]], and tells {woman.his} husband about you before you reach the end of the street."
    }
  },
  {
    id: "core_the_dog",
    title: "The Dog",
    tags: ["law", "loads"],
    when: { rank: "runner" },
    speaker: "narrator",
    slots: { cover: { pool: "cover" } },
    background: "bg.road",
    text: "The federal checkpoint has a dog now, [[a German shepherd|a nervous beagle|a very old Labrador]] named [[Capitán|Duquesa|Rayo]]. It's sniffing the truck ahead of you, which is full of {cover}. Your truck is also full of {cover}, and [[something else|more than that|a second floor]].",
    left: {
      label: "Fake a flat and wait it out.",
      meters: { product: "-m", fear: "-s", heat: "-m" },
      result: "You fake a flat tire on the shoulder and wait four hours for the shift to change. The new shift has [[a younger dog|the same dog|two dogs]]."
    },
    right: {
      label: "Drive through the checkpoint.",
      meters: { product: "+m", heat: "+m", fear: "+s" },
      result: "The dog sniffs your tires, [[sneezes|loses interest|sits down]], and walks away. The handler watches it walk away, and then watches you."
    }
  },
  {
    id: "core_the_flat_bed",
    title: "Hitchhiker",
    tags: ["loads", "favors"],
    when: { rank: "runner" },
    speaker: "rider",
    slots: { rider: { person: "townie" } },
    background: "bg.road",
    text: "{rider} is standing by the coast road in the [[rain|heat|dust]] with a [[sick child|bag of groceries|cast on {rider.his} arm]], trying to get to the clinic. You have a load in the back. Nobody else is stopping. Nobody else ever stops here.",
    left: {
      label: "Give {rider.him} a ride.",
      meters: { heat: "+s", loyalty: "-m" },
      add: { style_generous: 1 },
      result: "{rider.first} talks the whole way, about [[a cousin up north|the price of tortillas|the priest]], and never once looks at the back. At the clinic {rider.he} blesses you."
    },
    right: {
      label: "Drive past.",
      meters: { fear: "-s", loyalty: "+m", heat: "-s" },
      result: "You watch {rider.first} in the mirror until the road bends. You think about [[the cast|the child|the groceries]] for the next forty kilometers."
    }
  },
  {
    id: "core_the_lookout_wage",
    title: "Raises",
    tags: ["crew", "money"],
    when: { rank: "runner" },
    speaker: "kid",
    slots: { kid: { person: "kid" } },
    background: "bg.rooftop",
    text: "{kid} speaks for all the lookouts on [[Calle Real|the Malecón|Avenida del Puerto]]. They want [[fifty|forty|thirty]] dollars more a week. The Tailor pays his lookouts more, {kid.he} says, [[and gives them radios that work|and pays on time|and feeds them]].",
    left: {
      label: "Pay it out of your cut.",
      meters: { product: "-s", loyalty: "+m", heat: "-s" },
      result: "The lookouts get their raise. They call you [[jefe|boss|patrón]] as a joke, then less as a joke. {tavo} notices they're more careful now."
    },
    right: {
      label: "Refuse the raise.",
      meters: { fear: "+s", loyalty: "-m", product: "+s" },
      result: "[[Two|Three|Nobody]] of them go. The rest stay, and stop talking to you on the radio except to say which car is coming."
    }
  },
  {
    id: "core_the_stolen_radio",
    title: "Static",
    tags: ["watch", "crew"],
    when: { rank: { max: "runner" } },
    speaker: "narrator",
    background: "bg.night",
    text: "Somebody has been [[listening on|listening to|sitting on]] the Company's channel. [[You can hear it|You hear it at night|Everybody hears it]]: [[a click|a breath|a radio playing music]] on the line when nobody is talking. The new channel costs [[a week's pay|two hundred dollars|a favor]] to set up, and {tavo} would [[want to know why|ask why|want a reason]].",
    left: {
      label: "Pay for a new channel.",
      meters: { loyalty: "+m", product: "-m" },
      result: "{tavo} changes the channel, the codes, and [[one of the lookouts|two radios|the man who sold you the radios]]. The clicking stops the same night."
    },
    right: {
      label: "Keep quiet. Talk in code.",
      meters: { loyalty: "-m", fear: "-s", product: "+m" },
      add: { style_quiet: 1 },
      result: "You start saying everything in code, even the weather. After a month the clicking stops. Whoever it was got bored, or got what they needed."
    }
  },
  {
    id: "core_the_salesman",
    title: "The Salesman",
    tags: ["money", "rivals"],
    when: { rank: { max: "runner" } },
    speaker: "seller",
    slots: { seller: { person: "gunman" } },
    background: "bg.cantina",
    text: "{seller} sells pagers out of a trunk at the cantina, and is also selling [[a little product|grams in paper|a few small bags]] on the side, in the Company's town, without asking the Company. Everyone is buying. Everyone is watching you buy a pager.",
    left: {
      label: "Report him to Tavo.",
      meters: { loyalty: "+s", fear: "-m", heat: "-m" },
      result: "{tavo} sends somebody else to deal with it. {seller.first} is gone by Friday. Your new pager works very well."
    },
    right: {
      label: "Rob him and run him off.",
      meters: { fear: "+m", product: "+m", heat: "+m" },
      add: { style_violent: 1 },
      result: "You take the trunk, the pagers, and the little bags, and send {seller.first} home [[with his shoes in his hand|on foot|in his underwear]]. The cantina applauds, quietly."
    }
  },
  {
    id: "core_the_quinceanera",
    title: "Fifteen",
    tags: ["home", "rituals"],
    when: { rank: { max: "runner" } },
    speaker: "narrator",
    background: "bg.cantina",
    text: "Your [[cousin|goddaughter|neighbor's daughter]] is turning fifteen [[in June|next month|on Saturday]], and the family can't afford [[the dress|a dress and a band|the dress, or the band]]. Her mother hasn't asked you. She has [[told your mother|mentioned it at church|looked at your new truck]], which is [[the same thing|asking|the same as asking]].",
    left: {
      label: "Pay for the dress.",
      meters: { product: "-s", fear: "-s", loyalty: "+s" },
      result: "You pay for the dress. The party is small and loud, and the girl dances with her father, and nobody mentions where the dress came from."
    },
    right: {
      label: "Pay for the whole party.",
      meters: { product: "-s", fear: "+m" },
      add: { style_generous: 1 },
      result: "There's a band, a cake taller than the girl, and [[two hundred guests|half the town|a man from the Company]]. The photos end up in a federal file."
    }
  },
  {
    id: "core_the_boat_engine",
    title: "Outboard",
    tags: ["loads", "money"],
    when: { rank: "runner" },
    speaker: "captain",
    slots: { captain: { person: "fisher" }, boat: { pool: "boat" } },
    background: "bg.docks",
    text: "The {boat} needs a new outboard to outrun the navy's new patrol boat. {captain} has found [[a used one|one from a navy auction|one in a catalogue]]. It costs [[three|four|five]] months of what you make. The old one [[smokes|coughs|catches fire sometimes]].",
    left: {
      label: "Buy the new engine.",
      meters: { product: "-m", fear: "+s", loyalty: "+s" },
      result: "The {boat} outruns the patrol by [[a full minute|half a mile|a long way]]. {captain.first} names the new engine after [[his mother|you|the Virgin]]."
    },
    right: {
      label: "Keep the old engine.",
      meters: { product: "+m", heat: "+m" },
      result: "The old engine gets you home [[eleven|nine|twelve]] times out of twelve. On the twelfth you throw the load over the side and row."
    }
  }
]);
