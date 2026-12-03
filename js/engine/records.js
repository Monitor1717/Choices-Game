/*
 * records.js
 *
 * What the game keeps between runs: careers played, best Legacy, longest
 * career, highest rank, endings found, records per origin, the last origin
 * played, the cards ever shown (docs/DESIGN.md sections 6.4, 14.4, 16), and
 * the last 12 lives for succession (14.9), and the origins opened (14.13).
 *
 * It lives in localStorage under one key per pack, with a version number. The
 * game works without storage: it plays normally and Game.records() reports
 * persistent: false, so the interface can say that progress will not be kept.
 */
(function (root) {
  "use strict";

  var Game = root.Game;
  var K = Game.compile;
  var isPlain = Game._isPlain;

  var KEY = "game.pack.";   // followed by the pack id
  var VERSION = 1;
  var LIVES = 12;           // lives kept, newest first (DESIGN.md 14.9)

  var area;                           // undefined: not looked for yet. null: none.
  var memory = Object.create(null);   // pack id -> data

  function has(object, key) {
    return Object.prototype.hasOwnProperty.call(object, key);
  }

  function storage() {
    var probe = KEY + "probe";
    if (area !== undefined) { return area; }
    area = null;
    try {
      if (root.localStorage) {
        root.localStorage.setItem(probe, "1");
        root.localStorage.removeItem(probe);
        area = root.localStorage;
      }
    } catch (error) {
      area = null;
    }
    return area;
  }

  function fresh() {
    return {
      version: VERSION,
      careers: 0,
      bestLegacy: 0,
      longestSeasons: 0,
      highestRank: null,    // a rank id
      endings: [],          // ending ids, oldest first
      lastOrigin: null,
      origins: {},          // origin id -> { careers, bestLegacy }
      seen: [],             // ids of cards ever shown
      fills: {},            // card id -> short hashes of the last 3 texts shown (DESIGN.md 20.5)
      lives: [],            // the last 12 careers, newest first (DESIGN.md 14.9)
      open: [],             // ids of origins opened on this device (DESIGN.md 14.13)
      settings: {},
      daily: {},            // date -> the first finished daily career of that date (DESIGN.md 14.25)
      dailyPlayed: 0,       // finished daily careers, practice ones included
      commended: {},        // commendation id -> { date, name, count }: the first time, and how often (DESIGN.md 14.26)
      run: null,            // the career in progress, from engine.js, or null
      dailyRun: null        // the daily career in progress, kept apart (14.25)
    };
  }

  function count(value) {
    return typeof value === "number" && isFinite(value) && value >= 0 ? value : 0;
  }

  function idList(value) {
    var out = [];
    (Array.isArray(value) ? value : []).forEach(function (id) {
      if (typeof id === "string" && id && out.indexOf(id) < 0) { out.push(id); }
    });
    return out;
  }

  function text(value) {
    return typeof value === "string" ? value : "";
  }

  // One life, checked: { name, first, nick, origin, rank, ending, type,
  // legacy, turns, heir, chosen, peak, cast: { id: { bond, status } } }, or null when it cannot
  // be read. Ids are kept even if the pack no longer has them.
  function life(value) {
    var out, id, who;
    if (!isPlain(value) || typeof value.name !== "string" || typeof value.origin !== "string" ||
      typeof value.rank !== "string" || typeof value.ending !== "string") { return null; }
    out = {
      name: value.name,
      first: text(value.first) || value.name.split(" ")[0],
      nick: typeof value.nick === "string" && value.nick ? value.nick : null,
      origin: value.origin,
      rank: value.rank,
      peak: typeof value.peak === "string" && value.peak ? value.peak : value.rank,   // the highest rank held (DESIGN.md 14.16)
      ending: value.ending,
      type: text(value.type),
      legacy: count(value.legacy),
      turns: count(value.turns),
      heir: value.heir === true,   // this life was the heir of the one before it (DESIGN.md 14.11)
      chosen: value.chosen === true,   // the player picked its origin (DESIGN.md 14.14)
      cast: {}
    };
    if (isPlain(value.cast)) {
      for (id in value.cast) {
        who = value.cast[id];
        if (isPlain(who) && typeof who.bond === "number" && isFinite(who.bond) && typeof who.status === "string") {
          out.cast[id] = { bond: who.bond, status: who.status };
        }
      }
    }
    return out;
  }

  // One kept daily result: { origin, name, ending, type, seasons, rank,
  // legacy }, or null when it cannot be read.
  function dailyOne(value) {
    if (!isPlain(value) || typeof value.origin !== "string" || typeof value.ending !== "string" || typeof value.rank !== "string") { return null; }
    return { origin: value.origin, name: text(value.name), ending: value.ending, type: text(value.type), seasons: count(value.seasons), rank: value.rank, legacy: count(value.legacy) };
  }

  function read(packId) {
    var store = storage();
    var saved = null;
    var text;
    if (!store) { return fresh(); }
    try {
      text = store.getItem(KEY + packId);
      saved = text ? JSON.parse(text) : null;
    } catch (error) {
      saved = null;
    }
    // Anything unreadable, or written by a version this engine does not know,
    // starts over.
    return clean(saved) || fresh();
  }

  // Saved data in the current shape, every field checked, or null when it is
  // not saved data of this version.
  function clean(saved) {
    var data = fresh();
    if (!isPlain(saved) || saved.version !== VERSION) { return null; }
    data.careers = count(saved.careers);
    data.bestLegacy = count(saved.bestLegacy);
    data.longestSeasons = count(saved.longestSeasons);
    data.highestRank = typeof saved.highestRank === "string" ? saved.highestRank : null;
    data.endings = idList(saved.endings);
    data.lastOrigin = typeof saved.lastOrigin === "string" ? saved.lastOrigin : null;
    if (isPlain(saved.origins)) {
      Object.keys(saved.origins).forEach(function (id) {
        var entry = saved.origins[id];
        if (isPlain(entry)) { data.origins[id] = { careers: count(entry.careers), bestLegacy: count(entry.bestLegacy) }; }
      });
    }
    data.seen = idList(saved.seen);
    if (isPlain(saved.fills)) {
      Object.keys(saved.fills).forEach(function (id) {
        var list = Array.isArray(saved.fills[id]) ? saved.fills[id].filter(function (h) { return typeof h === "string" && h; }).slice(-3) : [];
        if (list.length) { data.fills[id] = list; }
      });
    }
    data.lives = (Array.isArray(saved.lives) ? saved.lives : []).map(life).filter(Boolean).slice(0, LIVES);
    // Saved before origins could be closed: every origin already played
    // stays open, so nobody loses a life they had (DESIGN.md 14.13).
    data.open = Array.isArray(saved.open) ? idList(saved.open) :
      Object.keys(data.origins).filter(function (id) { return data.origins[id].careers > 0; });
    data.settings = isPlain(saved.settings) ? saved.settings : {};
    if (isPlain(saved.daily)) {
      Object.keys(saved.daily).sort().forEach(function (date) {
        var entry = dailyOne(saved.daily[date]);
        if (/^\d{4}-\d{2}-\d{2}$/.test(date) && entry) { data.daily[date] = entry; }
      });
    }
    data.dailyPlayed = Math.max(count(saved.dailyPlayed), Object.keys(data.daily).length);
    if (isPlain(saved.commended)) {
      Object.keys(saved.commended).forEach(function (id) {
        var got = saved.commended[id];
        if (id && isPlain(got) && typeof got.date === "string") { data.commended[id] = { date: got.date, name: text(got.name), count: Math.max(1, count(got.count)) }; }
      });
    }
    data.run = isPlain(saved.run) ? saved.run : null;
    data.dailyRun = isPlain(saved.dailyRun) ? saved.dailyRun : null;
    return data;
  }

  // The live data for a pack. Changes stay in memory until save().
  function data(packId) {
    if (!memory[packId]) { memory[packId] = read(packId); }
    return memory[packId];
  }

  function save(packId) {
    var store = storage();
    if (!store || !memory[packId]) { return false; }
    try {
      store.setItem(KEY + packId, JSON.stringify(memory[packId]));
      return true;
    } catch (error) {
      return false;
    }
  }

  // Called once when a run ends. summary: { originId, rankIndex, legacy,
  // peakIndex, seasons, endingId, shown, fills, life, opened, daily }, where
  // daily is { date, entry } for a daily career. Returns what was new about
  // this career, and for a daily whether it was practice (the date already
  // had one).
  function finish(pack, summary) {
    var d = data(pack.id);
    var news = [];
    var isNew = d.endings.indexOf(summary.endingId) < 0;
    var best = d.highestRank != null && d.highestRank in pack.rankIndex ? pack.rankIndex[d.highestRank] : -1;
    var peak = typeof summary.peakIndex === "number" ? summary.peakIndex : summary.rankIndex;   // a demoted life still reached it (14.16)
    var practice = false;
    var per;

    if (isNew) { d.endings.push(summary.endingId); }
    d.careers += 1;
    if (summary.legacy > d.bestLegacy) {
      d.bestLegacy = summary.legacy;
      news.push("bestLegacy");
    }
    if (summary.seasons > d.longestSeasons) {
      d.longestSeasons = summary.seasons;
      news.push("longestSeasons");
    }
    if (peak > best) {
      d.highestRank = pack.ranks[peak].id;
      news.push("highestRank");
    }
    if (!has(d.origins, summary.originId)) { d.origins[summary.originId] = { careers: 0, bestLegacy: 0 }; }
    per = d.origins[summary.originId];
    per.careers += 1;
    if (summary.legacy > per.bestLegacy) { per.bestLegacy = summary.legacy; }
    d.lastOrigin = summary.originId;
    (summary.shown || []).forEach(function (cardId) {
      if (d.seen.indexOf(cardId) < 0) { d.seen.push(cardId); }
    });
    Object.keys(summary.fills || {}).forEach(function (cardId) {
      d.fills[cardId] = summary.fills[cardId].slice(-3);
    });
    if (summary.life && life(summary.life)) {
      d.lives.unshift(life(summary.life));
      d.lives = d.lives.slice(0, LIVES);
    }
    (summary.opened || []).forEach(function (id) {
      if (d.open.indexOf(id) < 0) { d.open.push(id); }
    });
    if (summary.daily) {
      practice = has(d.daily, summary.daily.date);
      if (!practice && dailyOne(summary.daily.entry)) { d.daily[summary.daily.date] = dailyOne(summary.daily.entry); }
      d.dailyPlayed += 1;
      d.dailyRun = null;
    } else {
      d.run = null;
    }
    keepStorage();
    save(pack.id);
    return { isNew: isNew, newRecords: news, practice: practice };
  }

  // After a finished career, asks the browser once per page load to keep
  // this site's storage (persistent storage), where it can be asked, so a
  // phone does not clear the records to free space (DESIGN.md 14.19).
  var keepAsked = false;
  function keepStorage() {
    var nav = root.navigator;
    var ask;
    if (keepAsked || !storage() || !nav || !nav.storage || typeof nav.storage.persist !== "function") { return; }
    keepAsked = true;
    try {
      ask = typeof nav.storage.persisted === "function" ?
        nav.storage.persisted().then(function (already) { return already || nav.storage.persist(); }) : nav.storage.persist();
      if (ask && typeof ask.then === "function") { ask.then(null, function () { /* the browser said no */ }); }
    } catch (error) { /* not allowed here */ }
  }

  // ---- Moving progress between devices (DESIGN.md 14.19) -----------------------------

  var EXPORT_KIND = "game-records";

  // A shallow copy of saved data with its version set.
  function versioned(saved, version) {
    var out = {};
    var key;
    for (key in saved) { if (has(saved, key)) { out[key] = saved[key]; } }
    out.version = version;
    return out;
  }

  // The records, endings, lives, daily results, and settings of a pack as a
  // JSON string for a file. The runs in progress are left out.
  function exportData(packId) {
    var d = data(packId);
    var copy = JSON.parse(JSON.stringify(d));
    delete copy.run;
    delete copy.dailyRun;
    return JSON.stringify({ kind: EXPORT_KIND, version: VERSION, pack: packId, date: new Date().toISOString(), data: copy });
  }

  // What a file holds, without changing anything: { ok, reason, message,
  // pack, version, date, careers, endingsFound, bestLegacy, highestRank }.
  // reason is null, or "unreadable" (not a saved file of this game),
  // "other_pack" (made by another pack), or "newer_version" (made by a newer
  // game). message says the same in plain words (engine.import.*, 14.24),
  // for logs; the interface shows its own words.
  function readData(packId, text) {
    var out = { ok: false, reason: null, message: "", pack: null, version: null, date: null, careers: 0, endingsFound: 0, bestLegacy: 0, highestRank: null };
    var file = null;
    var cleaned, pack;
    try { file = typeof text === "string" ? JSON.parse(text) : null; } catch (error) { file = null; }
    if (!isPlain(file) || file.kind !== EXPORT_KIND || typeof file.version !== "number" || typeof file.pack !== "string" || !isPlain(file.data)) {
      out.reason = "unreadable";
      out.message = Game.t("engine.import.unreadable");
      return out;
    }
    out.pack = file.pack;
    out.version = file.version;
    out.date = typeof file.date === "string" ? file.date : null;
    if (file.pack !== packId) {
      out.reason = "other_pack";
      out.message = Game.t("engine.import.otherPack", { file: file.pack, pack: packId });
      return out;
    }
    if (file.version > VERSION) {
      out.reason = "newer_version";
      out.message = Game.t("engine.import.newer");
      return out;
    }
    cleaned = clean(versioned(file.data, file.version));
    if (!cleaned) {
      out.reason = "unreadable";
      out.message = Game.t("engine.import.tooOld");
      return out;
    }
    try { pack = K.get(packId); } catch (error) { pack = null; }
    out.ok = true;
    out.careers = cleaned.careers;
    out.endingsFound = pack ? cleaned.endings.filter(function (id) { return id in pack.endings; }).length : cleaned.endings.length;
    out.bestLegacy = cleaned.bestLegacy;
    out.highestRank = cleaned.highestRank;
    return out;
  }

  // Replaces this device's records with the file's, after the player has
  // confirmed what readData showed. The run in progress here is kept.
  // Returns { ok, reason, message, saved }; nothing changes unless ok.
  function importData(packId, text) {
    var check = readData(packId, text);
    var run, daily, cleaned;
    if (!check.ok) { return { ok: false, reason: check.reason, message: check.message, saved: false }; }
    run = data(packId).run;
    daily = data(packId).dailyRun;
    cleaned = clean(versioned(JSON.parse(text).data, check.version));
    cleaned.run = run;
    cleaned.dailyRun = daily;
    memory[packId] = cleaned;
    return { ok: true, reason: null, message: "", saved: save(packId) };
  }

  // Forgets everything kept for a pack. For tools and tests.
  function forget(packId) {
    var store = storage();
    delete memory[packId];
    try {
      if (store) { store.removeItem(KEY + packId); }
    } catch (error) { /* nothing to forget */ }
  }

  // Commendations a finished career earned (DESIGN.md 14.26): the first
  // time is kept with the date and the career's name, and each counts.
  // Returns the ids earned for the first time on this device.
  function commend(packId, ids, name, date) {
    var d = data(packId);
    var first = [];
    if (!ids.length) { return first; }
    ids.forEach(function (id) {
      if (has(d.commended, id)) { d.commended[id].count += 1; return; }
      d.commended[id] = { date: date, name: text(name), count: 1 };
      first.push(id);
    });
    save(packId);
    return first;
  }

  // Keeps the career in progress, or forgets it with null. Saved at once.
  // daily: the daily career's slot (DESIGN.md 14.25).
  function saveRun(packId, run, daily) {
    if (daily) { data(packId).dailyRun = run; } else { data(packId).run = run; }
    return save(packId);
  }

  // A life as the interface shows it: display titles beside the ids, and the
  // origin's art. An id the pack no longer has keeps the id as its title.
  function describe(pack, entry) {
    var origin = pack && entry.origin in pack.originIndex ? pack.origins[pack.originIndex[entry.origin]] : null;
    var rank = pack && entry.rank in pack.rankIndex ? pack.ranks[pack.rankIndex[entry.rank]] : null;
    var peak = pack && entry.peak in pack.rankIndex ? pack.ranks[pack.rankIndex[entry.peak]] : null;
    var ending = pack && entry.ending in pack.endings ? pack.endings[entry.ending] : null;
    return {
      name: entry.name,
      first: entry.first,
      nick: entry.nick,
      origin: { id: entry.origin, title: origin ? origin.title : entry.origin, art: pack ? K.art(pack, origin ? origin.art : null, null, origin ? origin.title : entry.origin) : null },
      rank: { id: entry.rank, title: rankTitle(origin, rank, entry.rank) },
      peak: { id: entry.peak, title: rankTitle(origin, peak, entry.peak) },
      ending: { id: entry.ending, title: ending ? ending.title : entry.ending },
      type: entry.type,
      legacy: entry.legacy,
      turns: entry.turns,
      heir: entry.heir,
      chosen: entry.chosen
    };
  }

  // The rank's title as that origin calls it.
  function rankTitle(origin, rank, id) {
    if (!rank) { return id; }
    if (origin && has(origin.rankTitles, rank.id)) { return origin.rankTitles[rank.id]; }
    return rank.title;
  }

  // True when the origin can be drawn on this device: it has no unlock, or
  // a life has opened it (DESIGN.md 14.13).
  function isOpen(pack, origin) {
    return !origin.unlock || data(pack.id).open.indexOf(origin.id) >= 0;
  }

  Game.store = {
    data: data,
    isOpen: isOpen,
    life: life,
    describe: describe,
    rankTitle: rankTitle,
    save: save,
    saveRun: saveRun,
    finish: finish,
    commend: commend,
    forget: forget,
    exportData: exportData,
    readData: readData,
    importData: importData,
    persistent: function () { return !!storage(); },
    // Looks for storage again and drops what is in memory. For tests.
    _reset: function () {
      area = undefined;
      memory = Object.create(null);
      keepAsked = false;
    },
    // Uses this object (getItem, setItem, removeItem) in place of
    // localStorage, or null for none, and drops what is in memory. For tools
    // such as the simulator, which must never touch a player's records.
    _use: function (other) {
      area = other || null;
      memory = Object.create(null);
    }
  };

  // The records, in the shape of the table in DESIGN.md 14.4. Never throws.
  Game.records = function (packId) {
    var out = {
      persistent: !!storage(),
      careers: 0,
      bestLegacy: 0,
      longestSeasons: 0,
      highestRank: null,
      endingsFound: 0,
      endingsTotal: 0,
      endings: [],
      lastOrigin: null,
      origins: {},
      lives: [],
      open: [],
      closed: []
    };
    var pack, d;
    if (typeof packId !== "string") { return out; }
    try { pack = K.get(packId); } catch (error) { pack = null; }
    d = data(packId);
    out.careers = d.careers;
    out.bestLegacy = d.bestLegacy;
    out.longestSeasons = d.longestSeasons;
    if (!pack) {
      out.endings = d.endings.slice();
      out.endingsFound = out.endings.length;
      out.lastOrigin = d.lastOrigin;
      out.lives = d.lives.map(function (entry) { return describe(null, entry); });
      out.open = d.open.slice();
      return out;
    }
    if (d.highestRank != null && d.highestRank in pack.rankIndex) {
      out.highestRank = { id: d.highestRank, title: pack.ranks[pack.rankIndex[d.highestRank]].title };
    }
    out.endings = d.endings.filter(function (id) { return id in pack.endings; });
    out.endingsFound = out.endings.length;
    out.endingsTotal = pack.endingIds.length;
    out.lastOrigin = d.lastOrigin != null && d.lastOrigin in pack.originIndex ? d.lastOrigin : null;
    out.lives = d.lives.map(function (entry) { return describe(pack, entry); });
    pack.origins.forEach(function (origin) {
      var per = has(d.origins, origin.id) ? d.origins[origin.id] : null;
      var open = isOpen(pack, origin);
      out.origins[origin.id] = {
        title: origin.title,
        careers: per ? per.careers : 0,
        bestLegacy: per ? per.bestLegacy : 0,
        open: open,
        art: K.art(pack, origin.art, null, origin.title),
        // The blurb as written, for a list of origins; null when it quotes
        // tokens such as {player}, which only a career can fill (14.14).
        blurb: origin.blurb.every(function (part) { return typeof part === "string"; }) ? origin.blurb.join("") : null
      };
      if (open) { out.open.push(origin.id); }
      else { out.closed.push({ id: origin.id, title: origin.title, hint: origin.unlock.hint, art: K.art(pack, origin.art, null, origin.title) }); }
    });
    return out;
  };
})(typeof globalThis !== "undefined" ? globalThis : (typeof window !== "undefined" ? window : this));
