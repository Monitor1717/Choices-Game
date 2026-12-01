/*
 * Sound (DESIGN.md 14.12). Made in code from the pack's recipes, with no audio
 * files, so it works from file://.
 *
 * Recipes come from Game.packInfo(id).sounds, keyed like art:
 *   tone   { wave, notes: [[name or "-", seconds]], volume, attack, decay, filter, at }
 *   noise  { noise: "white"|"pink"|"brown", filter, length, volume, attack, decay, at }
 *   layers { layers: [tone or noise, ...], volume }   (played together)
 * An amb.* entry also lists the scene art keys it plays under (`scenes`); its
 * layers loop, each on its own length, so they drift against each other.
 * A recipe with `src` would be a real file later; this file does not play
 * files yet, and treats such an entry as silent.
 *
 * Nothing plays before the player's first tap or key press: that is when the
 * one audio context is made. With no Web Audio at all, every call is a quiet
 * no-op. Sound never carries anything that is not also on screen.
 *
 * The interface asks only for the keys in KEYS. A key that is asked for but
 * missing from the table is silent and counted in stats().misses, which the
 * checks treat as a failure.
 */
(function () {
  "use strict";

  const UI = (window.UI = window.UI || {});

  const EFFECTS = [
    "sfx.begin", "sfx.deal", "sfx.lean", "sfx.choose", "sfx.danger", "sfx.promote", "sfx.nickname",
    "sfx.lifeline", "sfx.due", "sfx.ledger", "sfx.record", "end.death", "end.arrest", "end.betrayal"
  ];
  const AMBIENCE = ["amb.street", "amb.inside", "amb.water"];
  const KEYS = EFFECTS.concat(AMBIENCE);

  const MASTER = 0.45;      // "on at a low volume"
  const AMB_LEVEL = 0.5;    // ambience sits under the effects
  const FADE = 1.4;         // seconds for an ambience crossfade
  const MAX_SECONDS = 30;   // a recipe longer than this is cut

  let table = {};
  let ctx = null;
  let master = null, effectsBus = null, ambBus = null;
  let unlocked = false;
  let muted = false;
  let quiet = false;
  let wantedAmb = null;     // the ambience the current scene asks for
  let playingAmb = null;    // { key, gain, sources }
  const buffers = new Map();
  const stats = { requested: {}, played: {}, misses: [], errors: [] };

  // ---- recipes to samples ---------------------------------------------------

  const NOTE = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };

  /** "C4", "F#3", "Bb2" to a frequency in Hz, or 0 for a rest or a bad name. */
  function frequency(name) {
    const m = /^([A-G])([#b]?)(-?\d)$/.exec(String(name || ""));
    if (!m) return 0;
    const midi = (Number(m[3]) + 1) * 12 + NOTE[m[1]] + (m[2] === "#" ? 1 : m[2] === "b" ? -1 : 0);
    return 440 * Math.pow(2, (midi - 69) / 12);
  }

  function num(value, fallback, lo, hi) {
    const n = Number(value);
    if (!isFinite(n)) return fallback;
    return Math.max(lo, Math.min(hi, n));
  }

  function wave(kind, phase) {
    const p = phase - Math.floor(phase);
    if (kind === "square") return p < 0.5 ? 1 : -1;
    if (kind === "triangle") return 1 - 4 * Math.abs(p - 0.5);
    if (kind === "sawtooth") return 2 * p - 1;
    return Math.sin(2 * Math.PI * p);
  }

  /** A one-pole lowpass at `cutoff` Hz, in place. 0 leaves the samples as they are. */
  function lowpass(data, cutoff, rate) {
    if (!(cutoff > 0) || cutoff >= rate / 2) return data;
    const a = 1 - Math.exp(-2 * Math.PI * cutoff / rate);
    let lp = 0;
    for (let i = 0; i < data.length; i++) { lp += a * (data[i] - lp); data[i] = lp; }
    return data;
  }

  /**
   * Samples for one tone or noise recipe, at `rate`, before its `at` delay.
   * `loop`: the layer repeats, so noise has no fade at its ends; instead its
   * seam is crossfaded with what would have come next, and the repeat is
   * seamless. A tone keeps its own note envelopes either way.
   */
  function renderVoice(recipe, rate, loop) {
    const volume = num(recipe.volume, 0.3, 0, 1);
    if (recipe.noise) {
      const length = num(recipe.length, 0.2, 0.01, MAX_SECONDS);
      const n = Math.max(1, Math.round(length * rate));
      const seam = loop ? Math.min(Math.round(0.25 * rate), Math.floor(n / 4)) : 0;
      const out = new Float32Array(n + seam);
      const cutoff = num(recipe.filter, 0, 0, rate / 2);
      const a = cutoff > 0 ? 1 - Math.exp(-2 * Math.PI * cutoff / rate) : 1;
      const attack = Math.max(1, Math.round(num(recipe.attack, 0.005, 0, length) * rate));
      const tail = Math.max(1, Math.round(Math.min(0.05, length / 4) * rate));
      const decay = recipe.decay === undefined ? 0 : num(recipe.decay, 0, 0, 10);
      let b0 = 0, b1 = 0, b2 = 0, brown = 0, lp = 0;
      // Seeded from the recipe, so a sound is the same every time it renders.
      let seed = (Math.round(length * 1000) * 7919 + Math.round(cutoff) * 31 + 17) >>> 0;
      const random = function () {
        seed = (seed + 0x6D2B79F5) >>> 0;
        let t = seed;
        t = Math.imul(t ^ (t >>> 15), t | 1);
        t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
      };
      for (let i = 0; i < n + seam; i++) {
        const white = random() * 2 - 1;
        let s = white;
        if (recipe.noise === "pink") {
          b0 = 0.99765 * b0 + white * 0.099046;
          b1 = 0.963 * b1 + white * 0.2965164;
          b2 = 0.57 * b2 + white * 1.0526913;
          s = (b0 + b1 + b2 + white * 0.1848) * 0.25;
        } else if (recipe.noise === "brown") {
          brown = (brown + white * 0.02) / 1.02;
          s = brown * 3.5;
        }
        lp += a * (s - lp);
        let env = loop ? 1 : Math.min(1, i / attack, (n - i) / tail);
        if (!loop && decay > 0 && i > attack) env *= Math.exp(-(i - attack) / rate / decay);
        out[i] = lp * env * volume;
      }
      if (!seam) return out;
      // The samples past the end fade out over the start as the start fades in.
      const looped = out.slice(0, n);
      for (let i = 0; i < seam; i++) {
        const t = i / seam;
        looped[i] = out[i] * Math.sqrt(t) + out[n + i] * Math.sqrt(1 - t);
      }
      return looped;
    }
    const notes = Array.isArray(recipe.notes) ? recipe.notes : [];
    const lengths = notes.map(function (note) { return num(Array.isArray(note) ? note[1] : 0, 0, 0, MAX_SECONDS); });
    const total = Math.min(MAX_SECONDS, lengths.reduce(function (a, b) { return a + b; }, 0));
    const n = Math.max(1, Math.round(total * rate));
    const out = new Float32Array(n);
    const kind = recipe.wave;
    const attack = num(recipe.attack, 0.005, 0.001, 2);
    const decay = recipe.decay === undefined ? 0 : num(recipe.decay, 0, 0, 10);
    let start = 0;
    notes.forEach(function (note, k) {
      const len = Math.round(lengths[k] * rate);
      const f = frequency(Array.isArray(note) ? note[0] : null);
      const release = Math.max(1, Math.round(Math.min(0.02, lengths[k] / 3) * rate));
      if (f > 0) {
        for (let i = 0; i < len && start + i < n; i++) {
          const t = i / rate;
          let env = Math.min(1, t / attack, (len - i) / release);
          if (decay > 0 && t > attack) env *= Math.exp(-(t - attack) / decay);
          out[start + i] += wave(kind, f * t) * env * volume;
        }
      }
      start += len;
    });
    // An optional lowpass, so square-wave brass can sound muted.
    return lowpass(out, num(recipe.filter, 0, 0, rate / 2), rate);
  }

  /** The voices of an entry: its layers, or the entry itself. */
  function voicesOf(entry) {
    if (Array.isArray(entry.layers)) return entry.layers.filter(function (l) { return l && typeof l === "object"; });
    return [entry];
  }

  /** One effect as one buffer: the layers mixed, each after its `at`. */
  function renderEffect(entry, rate) {
    const outer = num(entry.layers ? entry.volume : 1, 1, 0, 1);
    const parts = voicesOf(entry).map(function (v) {
      return { at: Math.round(num(v.at, 0, 0, MAX_SECONDS) * rate), data: renderVoice(v, rate) };
    });
    const n = parts.reduce(function (m, p) { return Math.max(m, p.at + p.data.length); }, 1);
    const out = new Float32Array(Math.min(n, MAX_SECONDS * rate));
    parts.forEach(function (p) {
      for (let i = 0; i < p.data.length && p.at + i < out.length; i++) out[p.at + i] += p.data[i] * outer;
    });
    for (let i = 0; i < out.length; i++) out[i] = Math.max(-1, Math.min(1, out[i]));
    return out;
  }

  function toBuffer(data) {
    const buffer = ctx.createBuffer(1, data.length, ctx.sampleRate);
    if (buffer.copyToChannel) buffer.copyToChannel(data, 0);
    else buffer.getChannelData(0).set(data);
    return buffer;
  }

  /** The cached buffer for an effect key, or for one ambience layer. */
  function bufferFor(id, make) {
    if (buffers.has(id)) return buffers.get(id);
    let buffer = null;
    try { buffer = toBuffer(make(ctx.sampleRate)); } catch (e) { stats.errors.push(String(e && e.message || e)); }
    buffers.set(id, buffer);
    return buffer;
  }

  // ---- the audio context ----------------------------------------------------

  function setUpContext() {
    const Ctor = window.AudioContext || window.webkitAudioContext;
    if (!Ctor) return false;
    try {
      ctx = new Ctor();
      master = ctx.createGain();
      master.gain.value = muted ? 0 : MASTER;
      master.connect(ctx.destination);
      effectsBus = ctx.createGain();
      effectsBus.connect(master);
      ambBus = ctx.createGain();
      ambBus.gain.value = AMB_LEVEL;
      ambBus.connect(master);
      return true;
    } catch (e) {
      ctx = null;
      stats.errors.push(String(e && e.message || e));
      return false;
    }
  }

  /** Called on the first tap or key press. Later calls only resume a suspended context. */
  function unlock() {
    if (!unlocked) {
      unlocked = true;
      if (!setUpContext()) return;
      applyAmbience();
    }
    if (ctx && ctx.state === "suspended" && ctx.resume) {
      try { ctx.resume(); } catch (e) { /* stays suspended */ }
    }
  }

  function onFirstInput() { unlock(); }
  ["pointerdown", "keydown", "touchstart"].forEach(function (type) {
    window.addEventListener(type, onFirstInput, { capture: true, passive: true });
  });

  function entryOf(key) {
    const entry = table[key];
    return entry && typeof entry === "object" ? entry : null;
  }

  // A pack with no sounds table is simply silent; only a pack that has one
  // and lacks a key counts a miss.
  function miss(key) {
    if (!Object.keys(table).length) return;
    if (stats.misses.indexOf(key) < 0) stats.misses.push(key);
  }

  // ---- effects --------------------------------------------------------------

  /** Play an effect once. `delay` in seconds. Silent when muted, locked, or missing. */
  function play(key, delay) {
    stats.requested[key] = (stats.requested[key] || 0) + 1;
    if (KEYS.indexOf(key) < 0 || !entryOf(key)) { miss(key); return; }
    if (!ctx || muted) return;
    const entry = entryOf(key);
    if (entry.src) return;
    const buffer = bufferFor(key, function (rate) { return renderEffect(entry, rate); });
    if (!buffer) return;
    try {
      const source = ctx.createBufferSource();
      source.buffer = buffer;
      source.connect(effectsBus);
      source.start(ctx.currentTime + num(delay, 0, 0, 5));
      stats.played[key] = (stats.played[key] || 0) + 1;
    } catch (e) {
      stats.errors.push(String(e && e.message || e));
    }
  }

  // ---- ambience -------------------------------------------------------------

  /** The ambience key for a scene art key, from the amb entries' `scenes`. */
  function ambienceFor(sceneKey) {
    if (!sceneKey) return null;
    for (let i = 0; i < AMBIENCE.length; i++) {
      const entry = entryOf(AMBIENCE[i]);
      if (entry && Array.isArray(entry.scenes) && entry.scenes.indexOf(sceneKey) >= 0) return AMBIENCE[i];
    }
    return null;
  }

  function fadeOut(playing) {
    if (!playing || !ctx) return;
    const now = ctx.currentTime;
    try {
      playing.gain.gain.cancelScheduledValues(now);
      playing.gain.gain.setValueAtTime(playing.gain.gain.value, now);
      playing.gain.gain.linearRampToValueAtTime(0, now + FADE);
      playing.sources.forEach(function (s) { s.stop(now + FADE + 0.05); });
    } catch (e) { /* already stopped */ }
  }

  /** Start, switch, or stop the ambience to match what is wanted now. */
  function applyAmbience() {
    const key = ctx && !muted && !quiet ? wantedAmb : null;
    if ((playingAmb && playingAmb.key) === key) return;
    fadeOut(playingAmb);
    playingAmb = null;
    if (!key) return;
    const entry = entryOf(key);
    if (!entry || entry.src) return;
    try {
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(num(entry.layers ? entry.volume : 1, 1, 0, 1), ctx.currentTime + FADE);
      gain.connect(ambBus);
      const sources = voicesOf(entry).map(function (voice, i) {
        const buffer = bufferFor(key + "#" + i, function (rate) { return renderVoice(voice, rate, true); });
        if (!buffer) return null;
        const source = ctx.createBufferSource();
        source.buffer = buffer;
        source.loop = true;
        source.connect(gain);
        source.start(ctx.currentTime + num(voice.at, 0, 0, 10));
        return source;
      }).filter(Boolean);
      playingAmb = { key: key, gain: gain, sources: sources };
      stats.played[key] = (stats.played[key] || 0) + 1;
    } catch (e) {
      stats.errors.push(String(e && e.message || e));
    }
  }

  /**
   * The scene behind the card changed. Null stops the ambience (title,
   * origin, ending); an empty key keeps it.
   */
  function scene(sceneKey) {
    if (sceneKey !== null && !sceneKey) return;   // a card with no scene keeps what plays
    const key = sceneKey === null ? null : ambienceFor(sceneKey);
    if (sceneKey) stats.requested["scene:" + sceneKey] = 1;
    if (sceneKey && !key) {
      // A scene no ambience lists keeps the one playing, and is reported.
      miss("scene:" + sceneKey);
      return;
    }
    if (key) stats.requested[key] = (stats.requested[key] || 0) + 1;
    wantedAmb = key;
    applyAmbience();
  }

  // ---- settings -------------------------------------------------------------

  function setMuted(on) {
    muted = !!on;
    if (master && ctx) {
      try {
        master.gain.cancelScheduledValues(ctx.currentTime);
        master.gain.setValueAtTime(muted ? 0 : MASTER, ctx.currentTime);
      } catch (e) { /* ignore */ }
    }
    applyAmbience();
  }

  function setQuiet(on) {
    quiet = !!on;
    applyAmbience();
  }

  /** The pack's sounds table, or null for a pack with none (everything stays silent). */
  function setTable(sounds) {
    const next = sounds && typeof sounds === "object" ? sounds : {};
    if (next === table) return;
    table = next;
    buffers.clear();
    fadeOut(playingAmb);
    playingAmb = null;
    applyAmbience();
  }

  UI.sound = {
    KEYS: KEYS.slice(),
    EFFECTS: EFFECTS.slice(),
    AMBIENCE: AMBIENCE.slice(),
    setTable: setTable,
    play: play,
    scene: scene,
    unlock: unlock,
    muted: function () { return muted; },
    setMuted: setMuted,
    quiet: function () { return quiet; },
    setQuiet: setQuiet,
    available: function () { return !!ctx; },
    ambience: function () { return playingAmb ? playingAmb.key : null; },
    stats: function () { return JSON.parse(JSON.stringify(stats)); },
    // For checks: the samples of a recipe, without an audio context.
    render: function (key, rate) {
      const entry = entryOf(key);
      return entry ? renderEffect(entry, rate || 8000) : null;
    },
    // For checks: one ambience layer as it loops.
    renderLayer: function (key, index, rate) {
      const entry = entryOf(key);
      const voice = entry && voicesOf(entry)[index];
      return voice ? renderVoice(voice, rate || 8000, true) : null;
    }
  };
})();
