/*
 * lang.js
 *
 * The shell's words in the language in play (DESIGN.md 14.24).
 *
 *   UI.lang.t(key, slots)   the string for a key, slots filled ("{run}")
 *   UI.lang.code()          the language in play, "en" or "es"
 *   UI.lang.list()          [{ code, name }] for the Language setting
 *   UI.lang.speaks(info)    true when a pack is written in the language in
 *                           play (packInfo.languages, ["en"] when unset)
 *   UI.lang.apply(root)     fill the page's keyed text: data-t (text),
 *                           data-t-label (aria-label), data-t-title (title),
 *                           data-t-placeholder (placeholder)
 *
 * The tables are lang/<code>.js, which call Game.strings. The engine owns
 * Game.strings, Game.languages, Game.lang, and Game.t. Until an engine with
 * them is on the page, the small stand-in below does the same job with the
 * same calls, so the shell never depends on which lands first.
 */
(function () {
  "use strict";

  const UI = (window.UI = window.UI || {});
  const Game = (window.Game = window.Game || {});

  const standing = typeof Game.t !== "function" || typeof Game.strings !== "function";
  if (standing) standIn();

  function standIn() {
    const tables = {};
    let names = {};
    let current = null;

    Game.strings = function (code, table) {
      if (typeof code !== "string" || !table || typeof table !== "object") return;
      const into = tables[code] || (tables[code] = { name: code, plural: "one-other", strings: {} });
      if (typeof table.name === "string") into.name = table.name;
      if (typeof table.plural === "string") into.plural = table.plural;
      Object.assign(into.strings, table.strings || {});
    };

    Game.languages = function (map) {
      if (map && typeof map === "object") names = Object.assign({}, map);
      const codes = Object.keys(names).length ? Object.keys(names) : Object.keys(tables);
      return codes.map(function (code) { return { code: code, name: names[code] || (tables[code] && tables[code].name) || code }; });
    };

    function chosen() {
      if (current && tables[current]) return current;
      const have = Object.keys(tables);
      const want = window.GameBoot && typeof window.GameBoot.lang === "function" ? window.GameBoot.lang(have) : "en";
      current = tables[want] ? want : "en";
      return current;
    }

    Game.lang = function (code) {
      if (typeof code === "string" && tables[code]) current = code;
      return chosen();
    };

    function category(code, n) {
      try { return new Intl.PluralRules(code).select(Number(n)); } catch (e) { return Number(n) === 1 ? "one" : "other"; }
    }

    Game.t = function (key, slots) {
      const code = chosen();
      const here = tables[code] && tables[code].strings;
      const en = tables.en && tables.en.strings;
      let entry = here && Object.prototype.hasOwnProperty.call(here, key) ? here[key]
        : en && Object.prototype.hasOwnProperty.call(en, key) ? en[key] : key;
      if (entry && typeof entry === "object") {
        const n = slots && slots.n;
        entry = category(code, n) === "one" && typeof entry.one === "string" ? entry.one : entry.other;
      }
      return fill(String(entry === undefined || entry === null ? key : entry), slots);
    };
  }

  function fill(text, slots) {
    if (!slots || typeof slots !== "object") return text;
    return text.replace(/\{(\w+)\}/g, function (whole, name) {
      const v = slots[name];
      return v === undefined || v === null ? whole : String(v);
    });
  }

  function t(key, slots) {
    return Game.t(key, slots);
  }

  function code() {
    return typeof Game.lang === "function" ? Game.lang() || "en" : "en";
  }

  function list() {
    const out = typeof Game.languages === "function" ? Game.languages() : [];
    return (Array.isArray(out) ? out : []).filter(function (l) { return l && typeof l.code === "string"; });
  }

  /** The name of a language, in its own words when it has a table. */
  function nameOf(c) {
    const hit = list().filter(function (l) { return l.code === c; })[0];
    return hit && hit.name ? hit.name : c;
  }

  function speaks(info) {
    const langs = info && Array.isArray(info.languages) && info.languages.length ? info.languages : ["en"];
    return langs.indexOf(code()) >= 0;
  }

  const ATTRS = [["data-t-label", "aria-label"], ["data-t-title", "title"], ["data-t-placeholder", "placeholder"]];

  function apply(root) {
    root = root || document;
    Array.prototype.forEach.call(root.querySelectorAll("[data-t]"), function (el) {
      el.textContent = t(el.getAttribute("data-t"));
    });
    ATTRS.forEach(function (pair) {
      Array.prototype.forEach.call(root.querySelectorAll("[" + pair[0] + "]"), function (el) {
        el.setAttribute(pair[1], t(el.getAttribute(pair[0])));
      });
    });
    if (root === document) document.documentElement.lang = code();
  }

  UI.lang = { t: t, code: code, list: list, nameOf: nameOf, speaks: speaks, apply: apply, standIn: standing };
})();
