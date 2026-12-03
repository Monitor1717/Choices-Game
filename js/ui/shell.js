/*
 * shell.js
 *
 * What the game keeps across packs (DESIGN.md 14.20), in its own storage key,
 * game.shell:
 *
 *   { pack: "<the last pack played>",
 *     textScale, muted, quiet, assists: { advance, danger }, contrast,
 *     flavor: { on, way, model, server, serverModel },
 *     lang: "<language code>" }
 *
 * Records, endings, saved runs, the last name typed, and flavor rewrites stay
 * per pack, in the engine's keys and in game.ui.<pack> and
 * game.flavor-cache.<pack>.
 *
 * Before this key, the settings lived per pack (game.ui.<pack> and
 * game.flavor.<pack>). A setting the shell does not hold yet is read from
 * there, so nobody loses their text size or sound on the update.
 *
 * It loads before the engine and tells it which pack and which language to
 * load (GameBoot).
 *
 * The shell holds no theme text: no pack id, title, or name is written here.
 */
(function () {
  "use strict";

  const UI = (window.UI = window.UI || {});
  const KEY = "game.shell";
  const SHARED = ["textScale", "muted", "quiet", "assists"];

  function readJson(key) {
    try {
      const raw = window.localStorage.getItem(key);
      const v = raw ? JSON.parse(raw) : null;
      return v && typeof v === "object" && !Array.isArray(v) ? v : null;
    } catch (e) {
      return null;
    }
  }

  function writeJson(key, value) {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (e) {
      return false;  // storage is off or full: the setting lasts until the page closes
    }
  }

  let memory = null;   // what the shell holds, kept here too in case storage is off
  let legacyPack = null;

  function all() {
    if (!memory) memory = readJson(KEY) || {};
    return memory;
  }

  /** The pack whose old keys to read: the one being played, else any that has them. */
  function legacyId(prefix) {
    if (legacyPack) return legacyPack;
    try {
      for (let i = 0; i < window.localStorage.length; i++) {
        const key = window.localStorage.key(i);
        if (key && key.indexOf(prefix) === 0 && key.length > prefix.length) return key.slice(prefix.length);
      }
    } catch (e) { /* storage is off */ }
    return null;
  }

  /** The settings from before game.shell, for the pack being played. */
  function legacy(name) {
    const prefix = name === "flavor" ? "game.flavor." : "game.ui.";
    const id = legacyId(prefix);
    if (!id) return undefined;
    const old = readJson(prefix + id);
    if (name === "flavor") return old || undefined;
    return old ? old[name] : undefined;
  }

  /** A shared setting: the shell's, else the one this pack kept before the shell. */
  function get(name) {
    const here = all();
    if (Object.prototype.hasOwnProperty.call(here, name)) return here[name];
    return SHARED.indexOf(name) >= 0 || name === "flavor" ? legacy(name) : undefined;
  }

  function set(name, value) {
    const next = Object.assign({}, all());
    if (value === undefined) delete next[name];
    else next[name] = value;
    memory = next;
    writeJson(KEY, next);
  }

  /**
   * Which pack to play: `forced` (from ?pack=) when it is installed, else the
   * last one played, else the first installed. With no list (an engine
   * without Game.packs), whatever was asked for, or null for the engine's own
   * default.
   */
  function choosePack(installed, forced) {
    const list = Array.isArray(installed) ? installed.filter(function (id) { return typeof id === "string" && id; }) : null;
    const last = all().pack;
    let id;
    if (!list || !list.length) id = forced || (typeof last === "string" && last) || null;
    else if (forced && list.indexOf(forced) >= 0) id = forced;
    else if (typeof last === "string" && list.indexOf(last) >= 0) id = last;
    else id = list[0];
    legacyPack = id;
    return id;
  }

  /**
   * Which language the shell speaks (DESIGN.md 14.24): `forced` (from ?lang=)
   * when there is a table for it, else the one picked in the menu, else the
   * browser's first language that has a table, else English.
   */
  function chooseLang(available, forced) {
    const list = Array.isArray(available) ? available.filter(function (c) { return typeof c === "string" && c; }) : [];
    const has = function (c) { return typeof c === "string" && list.indexOf(c) >= 0; };
    if (has(forced)) return forced;
    const kept = all().lang;
    if (has(kept)) return kept;
    let wanted = [];
    try { wanted = (navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language]) || []; } catch (e) { wanted = []; }
    for (let i = 0; i < wanted.length; i++) {
      const code = String(wanted[i] || "").toLowerCase();
      if (has(code)) return code;
      if (has(code.split("-")[0])) return code.split("-")[0];
    }
    return "en";
  }

  function forcedLang() {
    try { return new URLSearchParams(window.location.search).get("lang"); } catch (e) { return null; }
  }

  function forcedPack() {
    try { return new URLSearchParams(window.location.search).get("pack"); } catch (e) { return null; }
  }

  // The page loads only the pack in play (DESIGN.md 14.23). This file runs
  // before the engine's registry.js, which asks GameBoot.pack which pack to
  // load once content/packs.js has said what is installed.
  window.GameBoot = {
    pack: function (installed) { return choosePack(installed, forcedPack()); },
    lang: function (available) { return chooseLang(available, forcedLang()); }
  };

  /** Remember the pack in play, so the next visit opens on it. */
  function rememberPack(id) {
    if (typeof id === "string" && id && all().pack !== id) set("pack", id);
  }

  // One page load to the next: the pack the player just picked, so the picker
  // can take focus back after the page reopens on it.
  const PICKED = "game.shell.picked";

  function notePicked(id) {
    try { window.sessionStorage.setItem(PICKED, id); } catch (e) { /* focus simply starts on New */ }
  }

  function takePicked() {
    try {
      const id = window.sessionStorage.getItem(PICKED);
      window.sessionStorage.removeItem(PICKED);
      return id;
    } catch (e) {
      return null;
    }
  }

  /**
   * High contrast (DESIGN.md 14.27): "high" or unset. Set on the page before
   * anything is drawn, so the game never flashes in the normal colors.
   */
  function applyContrast() {
    const on = all().contrast === "high";
    if (on) document.documentElement.setAttribute("data-contrast", "high");
    else document.documentElement.removeAttribute("data-contrast");
    return on;
  }
  applyContrast();

  UI.shell = {
    applyContrast: applyContrast,
    get: get,
    set: set,
    choosePack: choosePack,
    chooseLang: chooseLang,
    rememberPack: rememberPack,
    notePicked: notePicked,
    takePicked: takePicked,
    readJson: readJson,
    writeJson: writeJson
  };
})();
