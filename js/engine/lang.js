/*
 * lang.js
 *
 * The string tables (DESIGN.md 14.24). Every word the shell or the engine
 * shows on its own, as opposed to a pack's words, comes from a table:
 *
 *   lang/index.js   Game.languages({ en: "English", es: "Español" })
 *   lang/<code>.js  Game.strings(code, { name, plural, strings: { key: text } })
 *
 * A text is a string with named slots, "{n} {runs}", or a plural entry
 * { one: "...", other: "..." } picked by slots.n. Game.t(key, slots) looks in
 * the language in use, then English, then gives back the key itself. A slot
 * the caller did not give stays as written. Keys the engine itself uses start
 * with "engine."; the shell's start with "ui.".
 *
 * The loader reads lang/index.js after the engine files, then English and the
 * language the page picks (window.GameBoot.lang), or every listed language
 * when nothing picks one (the Node tools). The language in use stays English
 * until Game.lang(code) switches it.
 */
(function (root) {
  "use strict";

  var Game = root.Game;
  var own = Object.prototype.hasOwnProperty;
  var BASE = "en";

  var listed = [];                  // [{ code, name }] in the order lang/index.js gives
  var tables = Object.create(null); // code -> { name, plural, strings }
  var current = BASE;
  var missing = Object.create(null); // keys already reported as missing

  // A plural rule says which form a count takes. "one-other": 1 is one,
  // everything else (0, 2, 1.5) is other, as in English and Spanish.
  var PLURALS = {
    "one-other": function (n) { return n === 1 ? "one" : "other"; }
  };

  function problem(text) { Game._problem("[lang] " + text); }

  function isPlain(value) {
    return value !== null && typeof value === "object" && !Array.isArray(value);
  }

  var CODE = /^[a-z]{2,3}(-[A-Za-z0-9]{2,8})*$/;

  // lang/index.js: Game.languages({ code: "name in that language", ... }).
  // With no argument: the languages listed, as [{ code, name, loaded }].
  Game.languages = function (map) {
    var code;
    if (map === undefined) {
      return listed.map(function (entry) {
        return { code: entry.code, name: entry.name, loaded: !!tables[entry.code] };
      });
    }
    if (!isPlain(map)) { problem("Game.languages needs { code: name }, such as { en: \"English\" }."); return undefined; }
    for (code in map) {
      if (!own.call(map, code)) { continue; }
      if (!CODE.test(code)) { problem("\"" + code + "\" is not a language code (such as en or pt-BR)."); continue; }
      if (typeof map[code] !== "string" || !map[code].trim()) { problem("the language \"" + code + "\" needs its name, such as \"English\"."); continue; }
      // The same listing read twice (a page that also loads the tables
      // with its own script tags) is no mistake.
      if (Game._languageCodes().indexOf(code) >= 0) {
        if (listed.filter(function (entry) { return entry.code === code; })[0].name !== map[code]) { problem("the language \"" + code + "\" is listed twice, with two names."); }
        continue;
      }
      listed.push({ code: code, name: map[code] });
    }
    if (!listed.some(function (entry) { return entry.code === BASE; })) {
      problem("lang/index.js must list \"" + BASE + "\", the language every other one falls back to.");
    }
    return undefined;
  };

  Game._languageCodes = function () {
    return listed.map(function (entry) { return entry.code; });
  };

  function checkText(where, value) {
    var forms;
    if (typeof value === "string") { return true; }
    if (isPlain(value)) {
      forms = Object.keys(value);
      if (typeof value.other === "string" && forms.every(function (form) { return typeof value[form] === "string" && (form === "one" || form === "other"); })) {
        return true;
      }
    }
    problem(where + " must be a string, or { one, other } strings for a count.");
    return false;
  }

  // lang/<code>.js: Game.strings(code, { name, plural, strings }). Several
  // calls for one code add to the same table; a later key replaces an earlier.
  Game.strings = function (code, def) {
    var table, key;
    if (typeof code !== "string" || !CODE.test(code)) { problem("Game.strings needs a language code first, such as \"en\"."); return; }
    if (!isPlain(def) || !isPlain(def.strings)) { problem("Game.strings(\"" + code + "\", ...) needs { name, plural, strings: { key: text } }."); return; }
    if (Game._languageCodes().indexOf(code) < 0) { problem("the language \"" + code + "\" has a table but lang/index.js does not list it."); }
    table = tables[code] || (tables[code] = { name: null, plural: "one-other", strings: Object.create(null) });
    if (def.name != null) {
      if (typeof def.name === "string" && def.name.trim()) { table.name = def.name; } else { problem("the language \"" + code + "\": name must be a string."); }
    }
    if (def.plural != null) {
      if (own.call(PLURALS, def.plural)) { table.plural = def.plural; } else { problem("the language \"" + code + "\": plural must be one of " + Object.keys(PLURALS).join(", ") + "."); }
    }
    for (key in def.strings) {
      if (!own.call(def.strings, key)) { continue; }
      if (checkText("the language \"" + code + "\": " + key, def.strings[key])) { table.strings[key] = def.strings[key]; }
    }
  };

  // A copy of one table's strings, for the tools: { key: text }, or null.
  Game._strings = function (code) {
    var table = tables[code];
    var out = {};
    var key;
    if (!table) { return null; }
    for (key in table.strings) { out[key] = JSON.parse(JSON.stringify(table.strings[key])); }
    return out;
  };

  // Game.lang(code) switches to a loaded language and returns the code in
  // use; a code with no table leaves it as it was. Game.lang() reads it.
  Game.lang = function (code) {
    if (code !== undefined) {
      if (typeof code === "string" && tables[code]) { current = code; }
    }
    return current;
  };

  // Is there a table for this code? (The validator asks, for a pack's
  // languages.)
  Game.hasLanguage = function (code) {
    return typeof code === "string" && !!tables[code];
  };

  function fill(text, slots) {
    return text.replace(/\{([A-Za-z_][A-Za-z0-9_]*)\}/g, function (whole, name) {
      return slots && own.call(slots, name) && slots[name] != null ? String(slots[name]) : whole;
    });
  }

  function lookup(code, key) {
    var table = tables[code];
    return table && own.call(table.strings, key) ? { text: table.strings[key], plural: table.plural } : null;
  }

  // Game.t(key, slots): the text for a key in the language in use, slots
  // filled. A plural entry picks its form by slots.n.
  Game.t = function (key, slots) {
    var found = lookup(current, key) || (current !== BASE ? lookup(BASE, key) : null);
    var text, form;
    if (!found) {
      if (!missing[key]) { missing[key] = true; problem("no text for \"" + key + "\" in \"" + current + "\" or \"" + BASE + "\"."); }
      return String(key);
    }
    text = found.text;
    if (typeof text !== "string") {
      form = PLURALS[found.plural](slots && typeof slots.n === "number" ? slots.n : NaN);
      text = typeof text[form] === "string" ? text[form] : text.other;
    }
    return fill(text, slots);
  };

  // Game.t when the key may be missing on purpose: the text, or the fallback
  // given, with no problem reported. For keys made from pack ids, such as a
  // season the tables do not name.
  Game.tOr = function (key, slots, fallback) {
    if (!lookup(current, key) && !lookup(BASE, key)) { return fallback; }
    return Game.t(key, slots);
  };
})(typeof globalThis !== "undefined" ? globalThis : (typeof window !== "undefined" ? window : this));
