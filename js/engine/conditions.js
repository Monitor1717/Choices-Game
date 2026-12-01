/*
 * conditions.js
 *
 * Conditions are plain data, and the same format is used everywhere: card
 * eligibility, weight changes, text variants, choice variants, pool entries,
 * and role rules (docs/DESIGN.md section 9.4). Every key in one condition
 * object must pass.
 *
 * check(cond, s) reads a run state s with these fields:
 *   pack (compiled), turn, rankIndex, rankTurns, season, originId, player,
 *   meters { id: value }, flags { name: { v, t } }, cast { id: { bond, status } }
 *
 * A condition the engine cannot read fails. Reading problems are reported at
 * load time by lint(), not here.
 */
(function (root) {
  "use strict";

  var Game = root.Game;
  var isPlain = Game._isPlain;

  var STATUSES = ["active", "away", "gone", "dead", "absent"];

  function has(object, key) {
    return Object.prototype.hasOwnProperty.call(object, key);
  }

  function inRange(range, value) {
    if (typeof range === "number") { return value === range; }
    if (!isPlain(range)) { return false; }
    if (typeof range.min === "number" && value < range.min) { return false; }
    if (typeof range.max === "number" && value > range.max) { return false; }
    return true;
  }

  function oneOf(want, value) {
    if (typeof want === "string") { return want === value; }
    if (Array.isArray(want)) { return want.indexOf(value) >= 0; }
    return false;
  }

  function flagValue(s, name) {
    var flag = s.flags[name];
    return flag ? flag.v : 0;
  }

  function names(value) {
    if (typeof value === "string") { return [value]; }
    return Array.isArray(value) ? value : [];
  }


  // Every named memory is held. A memory id, or a list of them.
  function remembers(want, held) {
    var list = typeof want === "string" ? [want] : want;
    var i;
    if (!Array.isArray(list)) { return false; }
    for (i = 0; i < list.length; i++) {
      if (held.indexOf(list[i]) < 0) { return false; }
    }
    return true;
  }
  var tests = {
    rank: function (want, s) {
      var index = s.pack.rankIndex;
      var mine = s.rankIndex;
      var i, lo, hi;
      if (typeof want === "string") { return index[want] === mine; }
      if (Array.isArray(want)) {
        for (i = 0; i < want.length; i++) {
          if (index[want[i]] === mine) { return true; }
        }
        return false;
      }
      if (!isPlain(want)) { return false; }
      if (want.min != null) {
        lo = index[want.min];
        if (lo == null || mine < lo) { return false; }
      }
      if (want.max != null) {
        hi = index[want.max];
        if (hi == null || mine > hi) { return false; }
      }
      return true;
    },
    turn: function (want, s) { return inRange(want, s.turn); },
    rankTurns: function (want, s) { return inRange(want, s.rankTurns); },
    // The player's age now: the starting age, plus one a year from the first turn.
    age: function (want, s) {
      var perYear = s.pack.tuning.turnsPerYear;
      if (!s.player) { return false; }
      return inRange(want, s.player.age + Math.floor(((s.turn < 1 ? 1 : s.turn) - 1) / perYear));
    },
    season: function (want, s) { return oneOf(want, s.season); },
    origin: function (want, s) { return oneOf(want, s.originId); },
    meters: function (want, s) {
      var id;
      if (!isPlain(want)) { return false; }
      for (id in want) {
        if (!(id in s.meters) || !inRange(want[id], s.meters[id])) { return false; }
      }
      return true;
    },
    flags: function (want, s) {
      var has, lacks, i;
      if (!isPlain(want)) { return false; }
      has = names(want.has);
      lacks = names(want.lacks);
      for (i = 0; i < has.length; i++) {
        if (flagValue(s, has[i]) === 0) { return false; }
      }
      for (i = 0; i < lacks.length; i++) {
        if (flagValue(s, lacks[i]) !== 0) { return false; }
      }
      return true;
    },
    // Ongoing effects (DESIGN.md 14.16): an id or a list of ids that must all
    // be running, or { has, lacks } like flags.
    running: function (want, s) {
      var ids = (s.ongoing || []).map(function (effect) { return effect.id; });
      var has = typeof want === "string" || Array.isArray(want) ? names(want) : isPlain(want) ? names(want.has) : null;
      var lacks = isPlain(want) ? names(want.lacks) : [];
      var i;
      if (!has) { return false; }
      for (i = 0; i < has.length; i++) {
        if (ids.indexOf(has[i]) < 0) { return false; }
      }
      for (i = 0; i < lacks.length; i++) {
        if (ids.indexOf(lacks[i]) >= 0) { return false; }
      }
      return true;
    },
    count: function (want, s) {
      var name;
      if (!isPlain(want)) { return false; }
      for (name in want) {
        if (!inRange(want[name], flagValue(s, name))) { return false; }
      }
      return true;
    },
    since: function (want, s) {
      var name, flag;
      if (!isPlain(want)) { return false; }
      for (name in want) {
        flag = s.flags[name];
        if (!flag || !inRange(want[name], s.turn - flag.t)) { return false; }
      }
      return true;
    },
    cast: function (want, s) {
      var id, rule, who;
      if (!isPlain(want)) { return false; }
      for (id in want) {
        rule = want[id];
        who = s.cast[id];
        if (!who || !isPlain(rule)) { return false; }
        if ("bond" in rule && !inRange(rule.bond, who.bond)) { return false; }
        if ("status" in rule && !oneOf(rule.status, who.status)) { return false; }
        if ("remembers" in rule && !remembers(rule.remembers, who.memories || [])) { return false; }
      }
      return true;
    },
    any: function (want, s) {
      var i;
      if (!Array.isArray(want)) { return false; }
      for (i = 0; i < want.length; i++) {
        if (check(want[i], s)) { return true; }
      }
      return false;
    },
    not: function (want, s) { return !check(want, s); },
    // The life before this one (DESIGN.md 14.9). Fails when there was none.
    // { ending, type, rank: { min, max }, origin, legacy, turns, heir,
    // cast: { id: { bond, status } } }; legacy and turns take a number or { min, max };
    // {} passes whenever there was a last life.
    last: function (want, s) {
      var last = s.last;
      var index = s.pack.rankIndex;
      var id, rule, who;
      if (!last || !isPlain(want)) { return false; }
      if ("ending" in want && !oneOf(want.ending, last.ending)) { return false; }
      if ("type" in want && !oneOf(want.type, last.type)) { return false; }
      if ("origin" in want && !oneOf(want.origin, last.origin)) { return false; }
      if ("legacy" in want && !inRange(want.legacy, last.legacy)) { return false; }
      if ("turns" in want && !inRange(want.turns, last.turns)) { return false; }
      if ("heir" in want && want.heir !== !!last.heir) { return false; }
      if ("rank" in want && !rankIn(want.rank, index[last.rank], index)) { return false; }
      // The highest rank the life held; older lives without one ended at it (14.16).
      if ("peak" in want && !rankIn(want.peak, index[last.peak || last.rank], index)) { return false; }
      if ("cast" in want) {
        if (!isPlain(want.cast)) { return false; }
        for (id in want.cast) {
          rule = want.cast[id];
          who = last.cast[id];
          if (!who || !isPlain(rule)) { return false; }
          if ("bond" in rule && !inRange(rule.bond, who.bond)) { return false; }
          if ("status" in rule && !oneOf(rule.status, who.status)) { return false; }
        }
      }
      return true;
    }
  };

  function rankIn(range, mine, index) {
    if (mine == null || !isPlain(range)) { return false; }
    if (range.min != null && !(index[range.min] <= mine)) { return false; }
    if (range.max != null && !(index[range.max] >= mine)) { return false; }
    return true;
  }

  // True when cond can only pass if there was a last life: it has a "last"
  // part, or an "any" whose every branch does.
  function needsLast(cond) {
    if (!isPlain(cond)) { return false; }
    if (has(cond, "last")) { return true; }
    return Array.isArray(cond.any) && cond.any.length > 0 && cond.any.every(needsLast);
  }

  function check(cond, s) {
    var key;
    if (cond == null) { return true; }
    if (!isPlain(cond)) { return false; }
    for (key in cond) {
      if (!has(tests, key) || !tests[key](cond[key], s)) { return false; }
    }
    return true;
  }

  // Adds to out every cast id that cond tests the status of, anywhere inside
  // it. A card that asks about a character's status has taken charge of
  // whether that character must be active.
  function statusIds(cond, out) {
    var id, i;
    out = out || {};
    if (!isPlain(cond)) { return out; }
    if (isPlain(cond.cast)) {
      for (id in cond.cast) {
        if (isPlain(cond.cast[id]) && "status" in cond.cast[id]) { out[id] = true; }
      }
    }
    if (Array.isArray(cond.any)) {
      for (i = 0; i < cond.any.length; i++) { statusIds(cond.any[i], out); }
    }
    if (cond.not) { statusIds(cond.not, out); }
    return out;
  }

  // ---- Load-time checks -----------------------------------------------------
  // lint(cond, info, say) calls say(message) for everything in a condition the
  // engine cannot read. info holds the ids the pack defines:
  //   { meters, ranks, origins, cast, seasons }  (each an object used as a set)

  function lintRange(range, label, say) {
    if (typeof range === "number") { return; }
    if (!isPlain(range) || (typeof range.min !== "number" && typeof range.max !== "number")) {
      say(label + " needs a number, or { min, max }");
      return;
    }
    Object.keys(range).forEach(function (key) {
      if (key !== "min" && key !== "max") { say(label + " has an unknown key \"" + key + "\""); }
      else if (typeof range[key] !== "number") { say(label + "." + key + " is not a number"); }
    });
    if (typeof range.min === "number" && typeof range.max === "number" && range.min > range.max) {
      say(label + " has min above max, so it never passes");
    }
  }

  function lintNames(value, set, label, what, say) {
    var list = typeof value === "string" ? [value] : value;
    if (!Array.isArray(list) || !list.length) {
      say(label + " needs " + what + " id, or a list of them");
      return;
    }
    list.forEach(function (name) {
      if (typeof name !== "string" || !(name in set)) {
        say(label + " names " + what + " \"" + name + "\", which the pack does not define");
      }
    });
  }

  function lintRanges(want, label, set, what, say) {
    if (!isPlain(want)) { say(label + " needs an object"); return; }
    Object.keys(want).forEach(function (name) {
      if (set && !(name in set)) {
        say(label + " names " + what + " \"" + name + "\", which the pack does not define");
      }
      lintRange(want[name], label + "." + name, say);
    });
  }

  function lintFlagNames(value, label, say) {
    var list = typeof value === "string" ? [value] : value;
    if (!Array.isArray(list)) { say(label + " needs a list of flag names"); return; }
    list.forEach(function (name) {
      if (typeof name !== "string" || !name) { say(label + " holds something that is not a flag name"); }
    });
  }

  var lints = {
    rank: function (want, info, say) {
      if (isPlain(want)) {
        Object.keys(want).forEach(function (key) {
          if (key !== "min" && key !== "max") { say("rank has an unknown key \"" + key + "\""); }
          else if (!(want[key] in info.ranks)) { say("rank." + key + " names rank \"" + want[key] + "\", which the pack does not define"); }
        });
        if (want.min in info.ranks && want.max in info.ranks && info.ranks[want.min] > info.ranks[want.max]) {
          say("rank has min above max, so it never passes");
        }
        return;
      }
      lintNames(want, info.ranks, "rank", "rank", say);
    },
    turn: function (want, info, say) { lintRange(want, "turn", say); },
    rankTurns: function (want, info, say) { lintRange(want, "rankTurns", say); },
    age: function (want, info, say) { lintRange(want, "age", say); },
    season: function (want, info, say) { lintNames(want, info.seasons, "season", "season", say); },
    origin: function (want, info, say) { lintNames(want, info.origins, "origin", "origin", say); },
    meters: function (want, info, say) { lintRanges(want, "meters", info.meters, "meter", say); },
    flags: function (want, info, say) {
      if (!isPlain(want)) { say("flags needs { has, lacks }"); return; }
      Object.keys(want).forEach(function (key) {
        if (key !== "has" && key !== "lacks") { say("flags has an unknown key \"" + key + "\""); }
        else { lintFlagNames(want[key], "flags." + key, say); }
      });
    },
    running: function (want, info, say) {
      var lists = typeof want === "string" || Array.isArray(want) ? { has: want } : want;
      if (!isPlain(lists)) { say("running needs an effect id, a list of them, or { has, lacks }"); return; }
      Object.keys(lists).forEach(function (key) {
        if (key !== "has" && key !== "lacks") { say("running has an unknown key \"" + key + "\""); return; }
        (typeof lists[key] === "string" ? [lists[key]] : Array.isArray(lists[key]) ? lists[key] : [null]).forEach(function (id) {
          if (typeof id !== "string" || !id) { say("running." + key + " needs effect ids"); }
          else if (info.ongoing && !(id in info.ongoing)) { say("running names effect \"" + id + "\", which no choice starts"); }
        });
      });
    },
    count: function (want, info, say) { lintRanges(want, "count", null, "", say); },
    since: function (want, info, say) { lintRanges(want, "since", null, "", say); },
    cast: function (want, info, say) {
      if (!isPlain(want)) { say("cast needs an object"); return; }
      Object.keys(want).forEach(function (id) {
        var rule = want[id];
        if (!(id in info.cast)) { say("cast names \"" + id + "\", who is not in the cast"); }
        if (!isPlain(rule)) { say("cast." + id + " needs an object"); return; }
        Object.keys(rule).forEach(function (key) {
          if (key === "bond") {
            lintRange(rule.bond, "cast." + id + ".bond", say);
          } else if (key === "status") {
            (typeof rule.status === "string" ? [rule.status] : Array.isArray(rule.status) ? rule.status : [null]).forEach(function (status) {
              if (STATUSES.indexOf(status) < 0) { say("cast." + id + ".status \"" + status + "\" is not one of " + STATUSES.join(", ")); }
            });
          } else if (key === "remembers") {
            (typeof rule.remembers === "string" ? [rule.remembers] : Array.isArray(rule.remembers) ? rule.remembers : [null]).forEach(function (memory) {
              if (typeof memory !== "string") { say("cast." + id + ".remembers needs a memory id or a list of them"); }
              else if (info.cast[id] && !(memory in info.cast[id])) { say("cast." + id + ".remembers names memory \"" + memory + "\", which " + id + " does not have"); }
            });
          } else {
            say("cast." + id + " has an unknown key \"" + key + "\"");
          }
        });
      });
    },
    any: function (want, info, say) {
      if (!Array.isArray(want) || !want.length) { say("any needs a list of conditions"); return; }
      want.forEach(function (cond) { lint(cond, info, say); });
    },
    not: function (want, info, say) { lint(want, info, say); },
    last: function (want, info, say) {
      if (!isPlain(want)) { say("last needs an object, or {} for any last life"); return; }
      Object.keys(want).forEach(function (key) {
        if (key === "ending") { lintNames(want.ending, info.endings || {}, "last.ending", "ending", say); }
        else if (key === "type") { lintNames(want.type, info.types || {}, "last.type", "ending type", say); }
        else if (key === "origin") { lintNames(want.origin, info.origins, "last.origin", "origin", say); }
        else if (key === "legacy" || key === "turns") { lintRange(want[key], "last." + key, say); }
        else if (key === "heir") { if (typeof want.heir !== "boolean") { say("last.heir needs true or false"); } }
        else if (key === "rank" || key === "peak") {
          if (!isPlain(want[key])) { say("last." + key + " needs { min, max }"); return; }
          Object.keys(want[key]).forEach(function (k) {
            if (k !== "min" && k !== "max") { say("last." + key + " has an unknown key \"" + k + "\""); }
            else if (!(want[key][k] in info.ranks)) { say("last." + key + "." + k + " names rank \"" + want[key][k] + "\", which the pack does not define"); }
          });
        } else if (key === "cast") {
          if (!isPlain(want.cast)) { say("last.cast needs an object"); return; }
          Object.keys(want.cast).forEach(function (id) {
            var rule = want.cast[id];
            if (!(id in info.cast)) { say("last.cast names \"" + id + "\", who is not in the cast"); }
            if (!isPlain(rule)) { say("last.cast." + id + " needs an object"); return; }
            Object.keys(rule).forEach(function (k) {
              if (k === "bond") { lintRange(rule.bond, "last.cast." + id + ".bond", say); }
              else if (k === "status") {
                (typeof rule.status === "string" ? [rule.status] : Array.isArray(rule.status) ? rule.status : [null]).forEach(function (status) {
                  if (STATUSES.indexOf(status) < 0) { say("last.cast." + id + ".status \"" + status + "\" is not one of " + STATUSES.join(", ")); }
                });
              } else { say("last.cast." + id + " has an unknown key \"" + k + "\""); }
            });
          });
        } else {
          say("last has an unknown key \"" + key + "\"");
        }
      });
    }
  };

  function lint(cond, info, say) {
    if (cond == null) { return; }
    if (!isPlain(cond)) { say("a condition must be an object"); return; }
    Object.keys(cond).forEach(function (key) {
      if (!has(lints, key)) {
        say("unknown condition \"" + key + "\", so it never passes");
      } else {
        lints[key](cond[key], info, say);
      }
    });
  }

  Game.conditions = {
    check: check,
    lint: lint,
    inRange: inRange,
    statusIds: statusIds,
    needsLast: needsLast,
    STATUSES: STATUSES
  };
})(typeof globalThis !== "undefined" ? globalThis : (typeof window !== "undefined" ? window : this));
