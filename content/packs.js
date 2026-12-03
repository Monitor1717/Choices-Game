// The list of installed packs. The engine loads each pack's index.js in this order.
// The words after the list are what the title screen's picker shows for a pack
// the page has not loaded (DESIGN.md 14.23). They must match each pack's own
// title and words; the validator says when they drift.
Game.packs(["mafia", "cartel", "cityhall", "velden", "court"], {
  mafia: {
    title: "Port Calder",
    pitch: "A harbor city, a family business, and one life to spend in it.",
    run: "career"
  },
  cartel: {
    title: "La Costa",
    pitch: "A fishing coast, a company that moves product north, and one life to spend on it.",
    run: "life",
    runs: "lives"
  },
  cityhall: {
    title: "City Hall",
    pitch: "Fifty wards, a club above a bakery, and one career to spend at City Hall.",
    run: "career"
  },
  velden: {
    title: "Velden",
    pitch: "A city cut in half by a wall, and one career to spend finding out who is lying.",
    run: "career"
  },
  court: {
    title: "The Lantern Court",
    pitch: "A gilded palace, a tired queen, and one career to spend at her elbow.",
    run: "career"
  }
});
