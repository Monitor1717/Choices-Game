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
 * Game.strings, Game.languages, Game.lang, and Game.t (js/engine/lang.js),
 * and its loader reads the tables before Game.ready.
 */
(function () {
  "use strict";

  const UI = (window.UI = window.UI || {});
  function game() { return window.Game || {}; }

  // Before the engine is ready there is no table yet: the page keeps its
  // English markup, and a key asked for that early comes back as the key.
  function t(key, slots) {
    return typeof game().t === "function" ? game().t(key, slots) : key;
  }

  function code() {
    return typeof game().lang === "function" ? game().lang() || "en" : "en";
  }

  function list() {
    const out = typeof game().languages === "function" ? game().languages() : [];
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

  UI.lang = { t: t, code: code, list: list, nameOf: nameOf, speaks: speaks, apply: apply };
})();
