/*
 * rng.js
 *
 * The seeded random generator. One generator per run drives every random
 * decision, so the same seed and the same choices always give the same run
 * (docs/DESIGN.md sections 6.1 and 16).
 *
 * The whole state is one 32-bit number, which is what a saved run will store.
 */
(function (root) {
  "use strict";

  var Game = root.Game;

  // Turns any text into a well mixed 32-bit number.
  function hash(text) {
    var h = 2166136261;
    var i;
    for (i = 0; i < text.length; i++) {
      h ^= text.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    h ^= h >>> 16;
    h = Math.imul(h, 0x85ebca6b);
    h ^= h >>> 13;
    h = Math.imul(h, 0xc2b2ae35);
    h ^= h >>> 16;
    return h >>> 0;
  }

  // create(seed, stream): streams with different names are independent, so
  // forcing an origin does not change the cards a seed deals.
  function create(seed, stream) {
    var a = hash(String(seed) + "/" + (stream || "run"));

    var rng = {
      // A number from 0 up to, but not including, 1. (mulberry32)
      next: function () {
        var t;
        a = (a + 0x6D2B79F5) | 0;
        t = Math.imul(a ^ (a >>> 15), 1 | a);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
      },
      // A whole number from 0 to n - 1.
      int: function (n) {
        return n > 1 ? Math.floor(rng.next() * n) : 0;
      },
      // A whole number from min to max, both included.
      between: function (min, max) {
        return max > min ? min + rng.int(max - min + 1) : min;
      },
      chance: function (p) {
        return rng.next() < p;
      },
      pick: function (list) {
        return list.length ? list[rng.int(list.length)] : undefined;
      },
      // The index of one entry, drawn in proportion to its weight. Returns -1
      // for an empty list. If every weight is zero, all entries are equal.
      weighted: function (weights) {
        var total = 0;
        var last = -1;
        var i, w, r;
        if (!weights.length) { return -1; }
        for (i = 0; i < weights.length; i++) {
          if (weights[i] > 0) { total += weights[i]; }
        }
        if (!(total > 0)) { return rng.int(weights.length); }
        r = rng.next() * total;
        for (i = 0; i < weights.length; i++) {
          w = weights[i];
          if (!(w > 0)) { continue; }
          if (r < w) { return i; }
          r -= w;
          last = i;
        }
        return last;
      },
      state: function () { return a >>> 0; },
      restore: function (state) { a = state | 0; }
    };
    return rng;
  }

  // A fresh seed for a new run. Short enough to read out loud.
  function randomSeed() {
    return Math.floor(Math.random() * 999999999) + 1;
  }

  Game.rng = { create: create, hash: hash, randomSeed: randomSeed };
})(typeof globalThis !== "undefined" ? globalThis : (typeof window !== "undefined" ? window : this));
