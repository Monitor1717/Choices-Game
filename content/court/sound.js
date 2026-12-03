// Sound (DESIGN.md 14.12): recipes the UI plays with the Web Audio API. No audio files.
// Tones: { wave, notes: [[name, seconds]], volume, attack, decay }, "-" is a rest.
// Noise: { noise: "white"|"pink"|"brown", filter (lowpass Hz), length, volume }.
// An entry with layers plays them together; `at` delays a layer. Ambience loops at its
// longest layer, and `scenes` lists the backgrounds that use it (each scene in one entry).
// Mood: a harpsichord (square through a lowpass, plucked, quick decay), a lute (triangle,
// plucked), a bell in a stone tower, viols in another room (sawtooth, slow attack, low
// lowpass), fans and silk, fire in a great hearth, and the river at the water stairs.
// Nothing comic; every effect is under a second.
Game.pack("court").sounds({
  // Begin on the origin screen: a lute fifth over a held viol note.
  "sfx.begin": { layers: [
    { wave: "triangle", notes: [["D4", 0.14], ["A4", 0.46]], volume: 0.3, decay: 0.32 },
    { wave: "sawtooth", notes: [["D3", 0.6]], volume: 0.04, filter: 700, attack: 0.14, decay: 0.4 }
  ] },

  // A card dealt: a sheet of heavy paper slid across a table.
  "sfx.deal": { noise: "pink", filter: 3400, length: 0.08, volume: 0.12 },

  // The card tipping under a finger: a fan half opened.
  "sfx.lean": { noise: "white", filter: 2000, length: 0.03, volume: 0.06 },

  // A choice made: one harpsichord note, plucked.
  "sfx.choose": { layers: [
    { wave: "square", notes: [["A4", 0.09]], volume: 0.08, filter: 2600, decay: 0.08 },
    { noise: "white", filter: 5000, length: 0.015, volume: 0.06 }
  ] },

  // A meter crosses into danger: a harpsichord trill that stops short, and a low viol.
  "sfx.danger": { layers: [
    { wave: "square", notes: [["E5", 0.05], ["F5", 0.05], ["E5", 0.05], ["F5", 0.05]], volume: 0.05, filter: 2200 },
    { wave: "sawtooth", notes: [["-", 0.12], ["C2", 0.4]], volume: 0.05, filter: 400, attack: 0.05, decay: 0.3 }
  ] },

  // The promotion: the harpsichord climbs, a bell answers.
  "sfx.promote": { layers: [
    { wave: "square", notes: [["G4", 0.09], ["B4", 0.09], ["D5", 0.09], ["G5", 0.34]], volume: 0.07, filter: 2400, decay: 0.22 },
    { wave: "sine", notes: [["G3", 0.6]], volume: 0.14, decay: 0.5, at: 0.27 }
  ] },

  // The nickname: three notes on the lute, like a name said behind a fan.
  "sfx.nickname": { wave: "triangle", notes: [["C5", 0.07], ["-", 0.04], ["A4", 0.07], ["E5", 0.3]], volume: 0.18, decay: 0.2 },

  // A lifeline: the lute stepping down slowly, like a breath let out.
  "sfx.lifeline": { wave: "triangle", notes: [["F4", 0.16], ["D4", 0.16], ["A3", 0.5]], volume: 0.2, decay: 0.4 },

  // Something comes due: a knock on a carved door, then a low bell.
  "sfx.due": { layers: [
    { noise: "brown", filter: 600, length: 0.05, volume: 0.6 },
    { noise: "brown", filter: 600, length: 0.05, volume: 0.5, at: 0.18 },
    { wave: "sine", notes: [["D2", 0.35]], volume: 0.16, decay: 0.3, at: 0.2 }
  ] },

  // The Ledger opens: a leather book opened, a page turned.
  "sfx.ledger": { layers: [
    { noise: "brown", filter: 800, length: 0.1, volume: 0.22 },
    { noise: "pink", filter: 3600, length: 0.16, volume: 0.09, at: 0.12 }
  ] },

  // A new record: the harpsichord rolls a chord up.
  "sfx.record": { wave: "square", notes: [["D4", 0.06], ["F#4", 0.06], ["A4", 0.06], ["D5", 0.6]], volume: 0.07, filter: 2400, decay: 0.45 },

  // Endings. Death: the tower bell once, and the viols under it.
  "end.death": { layers: [
    { wave: "sine", notes: [["A2", 0.95]], volume: 0.2, decay: 0.85 },
    { wave: "sawtooth", notes: [["A1", 0.9]], volume: 0.04, filter: 350, attack: 0.1, decay: 0.7 }
  ] },

  // Arrest: a halberd butt on stone, then two notes falling.
  "end.arrest": { layers: [
    { noise: "brown", filter: 650, length: 0.18, volume: 0.55 },
    { wave: "triangle", notes: [["D3", 0.22], ["G2", 0.68]], volume: 0.32, decay: 0.6, at: 0.06 }
  ] },

  // Betrayal: two lute notes a half step apart, the second one late.
  "end.betrayal": { layers: [
    { wave: "triangle", notes: [["D4", 0.25], ["A3", 0.65]], volume: 0.28, decay: 0.5 },
    { wave: "triangle", notes: [["Bb3", 0.65]], volume: 0.14, decay: 0.5, at: 0.25 }
  ] },

  // Ambience, very low. Inside the palace: a big fire, silk moving, viols two rooms off.
  "amb.palace": { volume: 0.25,
    scenes: ["bg.default", "bg.gallery", "bg.throne", "bg.council", "bg.chamber", "bg.chapel", "bg.kitchen"],
    layers: [
      { noise: "brown", filter: 260, length: 6, volume: 0.45 },
      { noise: "pink", filter: 1600, length: 4.4, volume: 0.06 },
      { wave: "sawtooth", notes: [["-", 3], ["D3", 1.2], ["A2", 1.4], ["-", 1.4]], volume: 0.008, filter: 500, attack: 0.5, decay: 0.6 }
    ] },

  // Outside: wind in clipped hedges, gravel, a horse in a stall, a bell far off.
  "amb.outside": { volume: 0.25,
    scenes: ["bg.garden", "bg.stables", "bg.town", "bg.estate", "bg.home"],
    layers: [
      { noise: "pink", filter: 2000, length: 6, volume: 0.1 },
      { noise: "brown", filter: 320, length: 5, volume: 0.3 },
      { wave: "sine", notes: [["-", 4], ["E5", 0.5], ["-", 2.5]], volume: 0.01, decay: 0.45 }
    ] },

  // The river and the dark: water at the stairs, a boatman's oar, the tower bell.
  "amb.river": { volume: 0.25,
    scenes: ["bg.river", "bg.night", "bg.prison", "scene.title"],
    layers: [
      { noise: "brown", filter: 280, length: 7, volume: 0.5 },
      { noise: "pink", filter: 700, length: 5.4, volume: 0.13 },
      { wave: "sine", notes: [["-", 5], ["A2", 1.4], ["-", 0.6]], volume: 0.02, decay: 1.2 }
    ] }
});
