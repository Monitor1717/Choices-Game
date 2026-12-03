// Sound (DESIGN.md 14.12): recipes the UI plays with the Web Audio API. No audio files.
// Tones: { wave, notes: [[name, seconds]], volume, attack, decay }, "-" is a rest.
// Noise: { noise: "white"|"pink"|"brown", filter (lowpass Hz), length, volume }.
// An entry with layers plays them together; `at` delays a layer. Ambience loops at its
// longest layer, and `scenes` lists the backgrounds that use it (each scene in one entry).
// Mood: an upright piano in a union hall (triangle, short decay), a brass band two streets
// away (square through a lowpass, slow attack), a church organ (sine, held), and the
// building itself: a gavel, a radiator, marble corridors. Nothing comic; every effect is
// under a second.
Game.pack("cityhall").sounds({
  // Begin on the origin screen: a piano fourth with a held organ note under it.
  "sfx.begin": { layers: [
    { wave: "triangle", notes: [["C3", 0.16], ["F3", 0.44]], volume: 0.32, decay: 0.3 },
    { wave: "sine", notes: [["F2", 0.6]], volume: 0.12, attack: 0.12, decay: 0.4 }
  ] },

  // A card dealt: a sheet of letterhead slid across a desk blotter.
  "sfx.deal": { noise: "pink", filter: 3000, length: 0.08, volume: 0.15 },

  // The card tipping under a finger: barely there.
  "sfx.lean": { noise: "white", filter: 1800, length: 0.035, volume: 0.07 },

  // A choice made: a rubber stamp and one piano key.
  "sfx.choose": { layers: [
    { noise: "brown", filter: 900, length: 0.05, volume: 0.3 },
    { wave: "triangle", notes: [["G3", 0.1]], volume: 0.2, decay: 0.09 }
  ] },

  // A meter crosses into danger: the brass band a half step apart, the piano answering low.
  "sfx.danger": { layers: [
    { wave: "square", notes: [["C3", 0.22], ["Db3", 0.36]], volume: 0.08, filter: 1000, attack: 0.05, decay: 0.25 },
    { wave: "triangle", notes: [["F2", 0.3]], volume: 0.14, decay: 0.25, at: 0.08 }
  ] },

  // The promotion: a brass fanfare, short and a little out of breath, over a low organ note.
  "sfx.promote": { layers: [
    { wave: "square", notes: [["C4", 0.1], ["E4", 0.1], ["G4", 0.1], ["C5", 0.36]], volume: 0.08, filter: 1600, attack: 0.02, decay: 0.2 },
    { wave: "sine", notes: [["C2", 0.66]], volume: 0.18, attack: 0.05, decay: 0.5 }
  ] },

  // The nickname: three piano notes, a little sly.
  "sfx.nickname": { wave: "triangle", notes: [["D4", 0.08], ["F4", 0.08], ["A4", 0.32]], volume: 0.2, decay: 0.22 },

  // A lifeline: the organ stepping down slowly, like somebody exhaling.
  "sfx.lifeline": { wave: "sine", notes: [["G4", 0.16], ["D4", 0.16], ["Bb3", 0.5]], volume: 0.18, attack: 0.03, decay: 0.4 },

  // Something comes due: two raps of a gavel.
  "sfx.due": { layers: [
    { noise: "brown", filter: 700, length: 0.05, volume: 0.8 },
    { noise: "brown", filter: 700, length: 0.05, volume: 0.7, at: 0.2 },
    { wave: "triangle", notes: [["Bb1", 0.3]], volume: 0.15, decay: 0.25, at: 0.2 }
  ] },

  // The Ledger opens: a ward book, its pages thick with carbon copies.
  "sfx.ledger": { layers: [
    { noise: "pink", filter: 3800, length: 0.2, volume: 0.13 },
    { noise: "pink", filter: 2400, length: 0.14, volume: 0.1, at: 0.12 }
  ] },

  // A new record: the piano rolls a chord up.
  "sfx.record": { wave: "triangle", notes: [["F3", 0.06], ["C4", 0.06], ["F4", 0.06], ["A4", 0.6]], volume: 0.19, decay: 0.45 },

  // Endings. Downfall: a low organ note held, the brass band sinking a half step.
  "end.death": { layers: [
    { wave: "sine", notes: [["F1", 0.95]], volume: 0.4, attack: 0.05, decay: 0.8 },
    { wave: "square", notes: [["F2", 0.3], ["E2", 0.6]], volume: 0.07, filter: 1000, attack: 0.1, decay: 0.5 }
  ] },

  // Arrest: a heavy courtroom door, then two low piano notes falling.
  "end.arrest": { layers: [
    { noise: "brown", filter: 700, length: 0.28, volume: 0.55 },
    { wave: "triangle", notes: [["A2", 0.22], ["E2", 0.68]], volume: 0.38, decay: 0.6, at: 0.06 }
  ] },

  // Betrayal: two organ notes that should not be held together.
  "end.betrayal": { layers: [
    { wave: "sine", notes: [["C5", 0.25], ["F#4", 0.65]], volume: 0.28, decay: 0.5 },
    { wave: "sine", notes: [["G4", 0.65]], volume: 0.14, decay: 0.5, at: 0.25 }
  ] },

  // Ambience, very low. The street: buses, wind off the lake, a brass band rehearsing far off.
  "amb.street": { volume: 0.25,
    scenes: ["bg.default", "bg.street"],
    layers: [
      { noise: "brown", filter: 300, length: 6, volume: 0.45 },
      { noise: "pink", filter: 1400, length: 4.4, volume: 0.05 },
      { wave: "square", notes: [["-", 3.6], ["F3", 0.4], ["-", 0.2], ["A3", 0.5], ["-", 3.4]], volume: 0.02, filter: 700, attack: 0.2, decay: 0.4 }
    ] },

  // Inside City Hall: a radiator knocking, footsteps on marble, a typewriter two doors down.
  "amb.hall": { volume: 0.25,
    scenes: ["bg.hall", "bg.chamber", "bg.office", "bg.court", "bg.precinct", "bg.newsroom"],
    layers: [
      { noise: "brown", filter: 220, length: 5.2, volume: 0.5 },
      { wave: "sine", notes: [["G1", 7]], volume: 0.04 },
      { noise: "white", filter: 2600, length: 0.03, volume: 0.03 }
    ] },

  // Back rooms and kitchens: a radio playing a ball game low, a piano upstairs, a kettle.
  "amb.inside": { volume: 0.25,
    scenes: ["bg.club", "bg.diner", "bg.home", "bg.church"],
    layers: [
      { noise: "brown", filter: 200, length: 5, volume: 0.55 },
      { wave: "sine", notes: [["C2", 7]], volume: 0.04 },
      { wave: "triangle", notes: [["-", 2.4], ["E3", 0.5], ["-", 0.3], ["C3", 0.9], ["-", 2.9]], volume: 0.02, decay: 0.6 }
    ] },

  // The water: the lake at the pilings, a freighter's horn, and the hall's clock far off.
  "amb.water": { volume: 0.25,
    scenes: ["bg.waterfront", "bg.night", "scene.title"],
    layers: [
      { noise: "brown", filter: 260, length: 7, volume: 0.5 },
      { noise: "pink", filter: 800, length: 5.6, volume: 0.15 },
      { wave: "sine", notes: [["-", 4.4], ["Bb4", 0.3], ["-", 2.3]], volume: 0.018, decay: 0.25 }
    ] }
});
