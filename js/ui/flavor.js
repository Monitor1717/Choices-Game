/*
 * flavor.js
 *
 * Local AI flavor text (DESIGN.md 14.17). With flavor on, a small language
 * model on the player's own computer rewords each card's text as it is
 * dealt. Off by default: with it off, this file loads nothing and sends no
 * request, and the game is exactly as before.
 *
 * One call, rewrite(card), with two ways to run the model behind it:
 *
 *   browser  WebLLM, vendored under vendor/web-llm/ and added to the page
 *            only when the player turns flavor on with this way. Needs
 *            WebGPU and a one-time model download (Cache Storage).
 *   server   An OpenAI-style server on this computer, POST
 *            {address}/v1/chat/completions (Ollama by default; a page
 *            opened from disk needs OLLAMA_ORIGINS=* on the server).
 *
 * Every rewrite is checked (Game.flavorCheck, or a small local check when
 * the engine has none) and anything that fails, or is not back within the
 * pack's maxWait, falls back to the written text. Rewrites that pass are
 * kept on the device by written text, so a card seen before rewords at once.
 *
 * For checks, window.__flavorBackend may hold a stand-in:
 *   { rewrite(written, card, messages) -> Promise<string> }
 */
(function () {
  "use strict";

  const UI = (window.UI = window.UI || {});
  const dom = UI.dom;

  const WEBLLM_VERSION = "0.2.88";
  const WEBLLM_SRC = "vendor/web-llm/web-llm.js";
  const DEFAULT_SERVER = "http://localhost:11434";
  const DEFAULT_WAIT = 2000;
  const CACHE_MAX = 400;          // rewrites kept on the device
  const CACHE_CHARS = 250000;     // and at most this much text

  // The models offered for "In the browser": small instruct models from
  // WebLLM's prebuilt list. q4f16 needs the GPU's shader-f16 feature; without
  // it the q4f32 build of the same model is used. Sizes are the download,
  // roughly.
  const MODELS = [
    { id: "Llama-3.2-1B-Instruct", label: "Llama 3.2 1B", size: "about 700 MB" },
    { id: "Qwen2.5-1.5B-Instruct", label: "Qwen 2.5 1.5B", size: "about 1 GB" },
    { id: "Qwen2.5-0.5B-Instruct", label: "Qwen 2.5 0.5B (fastest, plainest)", size: "about 300 MB" },
    { id: "Llama-3.2-3B-Instruct", label: "Llama 3.2 3B (best, slowest)", size: "about 1.8 GB" }
  ];

  const DEFAULTS = { on: false, way: "browser", model: MODELS[0].id, server: DEFAULT_SERVER, serverModel: "" };

  let packId = null;         // the pack in play, for its rewrite cache
  let info = null;           // packInfo(id).flavor
  let settings = Object.assign({}, DEFAULTS);
  let onChange = function () {};
  const counts = { asked: 0, rewritten: 0, cached: 0, failed: 0, late: 0, errors: 0, reasons: {} };

  // ---- settings --------------------------------------------------------------

  // The way, model, and server are shared by every pack (DESIGN.md 14.20),
  // in the shell's key; rewrites stay per pack.
  function readSettings() {
    if (UI.shell) return UI.shell.get("flavor") || null;
    return readJson("game.flavor." + packId);
  }

  function writeSettings() {
    if (UI.shell) UI.shell.set("flavor", Object.assign({}, settings));
    else writeJson("game.flavor." + packId, settings);
  }

  function cacheKey() { return "game.flavor-cache." + packId; }

  function readJson(key) {
    try {
      const raw = window.localStorage.getItem(key);
      const v = raw ? JSON.parse(raw) : null;
      return v && typeof v === "object" ? v : null;
    } catch (e) {
      return null;
    }
  }

  function writeJson(key, value) {
    try { window.localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* storage off or full */ }
  }

  function loadSettings() {
    const saved = readSettings() || {};
    settings = {
      on: saved.on === true,
      way: saved.way === "server" ? "server" : "browser",
      model: MODELS.some(function (m) { return m.id === saved.model; }) ? saved.model : DEFAULTS.model,
      server: typeof saved.server === "string" && saved.server.trim() ? saved.server.trim() : DEFAULT_SERVER,
      serverModel: typeof saved.serverModel === "string" ? saved.serverModel.trim() : ""
    };
  }

  /** Change some settings, keep them, and redraw whoever listens. */
  function set(patch) {
    const before = settings.way + "|" + settings.model + "|" + settings.server + "|" + settings.serverModel;
    Object.keys(patch || {}).forEach(function (k) { if (k in DEFAULTS) settings[k] = patch[k]; });
    if (typeof settings.server === "string") settings.server = settings.server.trim().replace(/\/+$/, "") || DEFAULT_SERVER;
    writeSettings();
    const after = settings.way + "|" + settings.model + "|" + settings.server + "|" + settings.serverModel;
    if (before !== after) { engine = null; engineModel = null; engineLoading = null; serverChecked = null; }
    if (settings.on && settings.way === "browser") loadLibrary().catch(function () {});
    changed();
  }

  function changed() {
    try { onChange(status()); } catch (e) { /* a listener's problem is not ours */ }
  }

  // ---- the device cache --------------------------------------------------------

  let cache = null;

  function cacheGet(written) {
    if (!cache) cache = readJson(cacheKey()) || { order: [], map: {} };
    return Object.prototype.hasOwnProperty.call(cache.map, written) ? cache.map[written] : null;
  }

  function cachePut(written, rewrite) {
    if (!cache) cache = readJson(cacheKey()) || { order: [], map: {} };
    if (!Object.prototype.hasOwnProperty.call(cache.map, written)) cache.order.push(written);
    cache.map[written] = rewrite;
    let chars = 0;
    cache.order.forEach(function (k) { chars += k.length + String(cache.map[k]).length; });
    while (cache.order.length > CACHE_MAX || (chars > CACHE_CHARS && cache.order.length > 1)) {
      const old = cache.order.shift();
      chars -= old.length + String(cache.map[old]).length;
      delete cache.map[old];
    }
    writeJson(cacheKey(), cache);
  }

  function cacheClear() {
    cache = { order: [], map: {} };
    try { window.localStorage.removeItem(cacheKey()); } catch (e) { /* nothing kept */ }
  }

  // ---- the prompt --------------------------------------------------------------

  const RULES = "Reword the card text you are given. Keep every name, nickname, place, and number exactly as written. " +
    "Add no new names. Keep the meaning, who does what, and the tone. One paragraph, about the same length. " +
    "Plain English. No em dashes. Reply with the reworded text only.";

  function messages(written) {
    const out = [{ role: "system", content: [info && info.system, RULES].filter(Boolean).join("\n\n") }];
    ((info && info.examples) || []).forEach(function (ex) {
      if (!ex || typeof ex.written !== "string" || typeof ex.rewrite !== "string") return;
      out.push({ role: "user", content: ex.written });
      out.push({ role: "assistant", content: ex.rewrite });
    });
    out.push({ role: "user", content: written });
    return out;
  }

  /** What models tend to wrap a reply in: quotes around it, a label, a trailing space. */
  function tidy(text) {
    let t = String(text || "").trim();
    t = t.replace(/^(?:reworded(?: text)?|rewrite|here is[^:]*):\s*/i, "");
    const pairs = [["\"", "\""], ["“", "”"]];
    pairs.forEach(function (p) {
      if (t.charAt(0) === p[0] && t.charAt(t.length - 1) === p[1] && t.slice(1, -1).indexOf(p[0]) < 0) t = t.slice(1, -1).trim();
    });
    return t;
  }

  // ---- the checks ----------------------------------------------------------------

  /** A small check for when the engine has no Game.flavorCheck (DESIGN.md 14.17 lists the real one). */
  function localCheck(written, rewrite, card) {
    const reasons = [];
    const limit = card && Number(card.limit) > 0 ? Number(card.limit) : 0;
    if (!rewrite) reasons.push("empty");
    if (rewrite.length < written.length / 2) reasons.push("too short");
    if (limit ? rewrite.length > Math.max(limit, written.length) : rewrite.length > Math.max(written.length * 1.6, written.length + 120)) reasons.push("too long");
    if (/\u2014/.test(rewrite)) reasons.push("em dash");
    if (/\n\s*\n/.test(rewrite)) reasons.push("two paragraphs");
    const opens = (rewrite.match(/“/g) || []).length, closes = (rewrite.match(/”/g) || []).length;
    if (opens !== closes || (rewrite.match(/"/g) || []).length % 2) reasons.push("open quote");
    (written.match(/\d[\d,.]*/g) || []).forEach(function (n) { if (rewrite.indexOf(n) < 0) reasons.push("number lost: " + n); });
    // A capital that does not start a sentence is taken for a name.
    const caps = function (s) {
      return (s.match(/[^.!?“"\s]\s+[A-Z][a-z]+(?:\s[A-Z][a-z]+)*/g) || [])
        .map(function (m) { return m.replace(/^[^A-Z]*/, ""); });
    };
    const names = caps(written).concat(((card && card.names) || []).filter(function (n) { return typeof n === "string" && n && written.indexOf(n) >= 0; }));
    names.filter(function (n, i) { return names.indexOf(n) === i; })
      .forEach(function (name) { if (rewrite.indexOf(name) < 0) reasons.push("name lost: " + name); });
    caps(rewrite).forEach(function (name) { if (written.indexOf(name.split(" ")[0]) < 0) reasons.push("new name: " + name); });
    if (/[^\x00-\x7f‘-”…à-ÿ]/.test(rewrite)) reasons.push("not English");
    ((info && info.denylist) || []).forEach(function (word) {
      const w = String(word || "").trim();
      if (!w) return;
      const re = new RegExp("(^|[^A-Za-z])" + w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "(?![A-Za-z])", "i");
      if (re.test(rewrite) && !re.test(written)) reasons.push("denylist: " + w);
    });
    return { ok: reasons.length === 0, reasons: reasons };
  }

  function check(written, rewrite, card) {
    if (window.Game && typeof Game.flavorCheck === "function") {
      try {
        const r = Game.flavorCheck(written, rewrite, card, packId);
        if (r === true || r === false) return { ok: r, reasons: r ? [] : ["failed"] };
        if (Array.isArray(r)) return { ok: r.length === 0, reasons: r.map(String) };
        if (r && typeof r === "object") return { ok: !!r.ok, reasons: Array.isArray(r.reasons) ? r.reasons.map(String) : [] };
      } catch (e) {
        return { ok: false, reasons: ["check threw: " + (e && e.message)] };
      }
    }
    return localCheck(written, rewrite, card);
  }

  function count(reasons) {
    counts.failed += 1;
    (reasons.length ? reasons : ["failed"]).forEach(function (r) {
      const key = String(r).split(":")[0];
      counts.reasons[key] = (counts.reasons[key] || 0) + 1;
    });
  }

  // ---- in the browser: WebLLM ------------------------------------------------------

  let library = null;        // a promise for window.webllm
  let engine = null;
  let engineModel = null;
  let engineLoading = null;
  let gpu = null;            // null: not asked; else { ok, f16, why }
  let progress = null;       // { text, fraction } while downloading or loading
  let downloaded = {};       // model id -> true/false, as last asked

  function hasWebGpu() {
    return typeof navigator !== "undefined" && !!navigator.gpu;
  }

  /** Ask once for a GPU adapter: WebGPU can exist with no usable adapter. */
  function probeGpu() {
    if (gpu) return Promise.resolve(gpu);
    if (!hasWebGpu()) { gpu = { ok: false, f16: false, why: "This browser has no WebGPU.", code: "noWebGpu" }; return Promise.resolve(gpu); }
    return navigator.gpu.requestAdapter().then(function (adapter) {
      gpu = adapter
        ? { ok: true, f16: !!(adapter.features && adapter.features.has && adapter.features.has("shader-f16")), why: "", code: "" }
        : { ok: false, f16: false, why: "WebGPU found no graphics card it can use.", code: "noAdapter" };
      changed();
      return gpu;
    }, function (e) {
      gpu = { ok: false, f16: false, why: "WebGPU failed: " + (e && e.message ? e.message : e), code: "failed", error: String(e && e.message ? e.message : e) };
      changed();
      return gpu;
    });
  }

  /** Add the vendored script. Only ever called with flavor on and "In the browser". */
  function loadLibrary() {
    if (window.webllm) return Promise.resolve(window.webllm);
    if (library) return library;
    library = new Promise(function (resolve, reject) {
      const s = document.createElement("script");
      s.src = WEBLLM_SRC;
      s.async = true;
      s.setAttribute("data-flavor", "webllm");
      s.onload = function () { window.webllm ? resolve(window.webllm) : reject(new Error("WebLLM did not load.")); };
      s.onerror = function () { library = null; reject(new Error("Could not load " + WEBLLM_SRC + ".")); };
      document.head.appendChild(s);
    });
    return library;
  }

  /** The exact WebLLM model id for a family, with or without f16 shaders. */
  function modelId(family) {
    return family + (gpu && !gpu.f16 ? "-q4f32_1-MLC" : "-q4f16_1-MLC");
  }

  function refreshDownloaded() {
    if (!settings.on || settings.way !== "browser") return Promise.resolve(false);
    return probeGpu().then(loadLibrary).then(function (lib) {
      return lib.hasModelInCache(modelId(settings.model));
    }).then(function (has) {
      downloaded[settings.model] = !!has;
      changed();
      return !!has;
    }, function () { return false; });
  }

  /** Download (once) and load the model. `report` gets { text, fraction }. */
  function download() {
    if (engineLoading) return engineLoading;
    const family = settings.model;
    engineLoading = probeGpu().then(function (g) {
      if (!g.ok) throw new Error(g.why);
      return loadLibrary();
    }).then(function (lib) {
      progress = { text: "", fraction: 0 };
      changed();
      return lib.CreateMLCEngine(modelId(family), {
        initProgressCallback: function (p) {
          progress = { text: String(p && p.text || ""), fraction: Number(p && p.progress) || 0 };
          changed();
        }
      });
    }).then(function (e) {
      engine = e;
      engineModel = family;
      downloaded[family] = true;
      progress = null;
      changed();
      return e;
    }, function (error) {
      engineLoading = null;
      progress = { text: String(error && error.message ? error.message : error), fraction: 0, failed: true };
      changed();
      throw error;
    });
    return engineLoading;
  }

  function remove() {
    const family = settings.model;
    const done = function () {
      if (engineModel === family) { try { engine && engine.unload && engine.unload(); } catch (e) { /* gone anyway */ } engine = null; engineModel = null; engineLoading = null; }
      downloaded[family] = false;
      progress = null;
      changed();
    };
    return probeGpu().then(loadLibrary).then(function (lib) {
      return lib.deleteModelAllInfoInCache(modelId(family));
    }).then(done, function (e) { done(); throw e; });
  }

  function browserRewrite(written) {
    // Only a model already downloaded is used: a card never starts a download.
    const ready = engine && engineModel === settings.model ? Promise.resolve(engine)
      : downloaded[settings.model] ? download() : Promise.reject(new Error("The model is not downloaded."));
    return ready.then(function (e) {
      return e.chat.completions.create({ messages: messages(written), temperature: 0.8, max_tokens: 320 });
    }).then(function (reply) {
      return reply && reply.choices && reply.choices[0] && reply.choices[0].message ? reply.choices[0].message.content : "";
    });
  }

  // ---- a local server ----------------------------------------------------------------

  let serverChecked = null;  // { ok, text } from the last test

  function serverModel() {
    if (settings.serverModel) return Promise.resolve(settings.serverModel);
    return fetch(settings.server + "/v1/models").then(function (r) {
      if (!r.ok) throw new Error("The server answered " + r.status + ".");
      return r.json();
    }).then(function (body) {
      const first = body && Array.isArray(body.data) && body.data[0] && body.data[0].id;
      if (!first) throw new Error("The server lists no models.");
      settings.serverModel = String(first);
      writeSettings();
      changed();
      return settings.serverModel;
    });
  }

  function serverRewrite(written, signal) {
    return serverModel().then(function (model) {
      return fetch(settings.server + "/v1/chat/completions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ model: model, messages: messages(written), temperature: 0.8, max_tokens: 320, stream: false }),
        signal: signal
      });
    }).then(function (r) {
      if (!r.ok) throw new Error("The server answered " + r.status + ".");
      return r.json();
    }).then(function (body) {
      return body && body.choices && body.choices[0] && body.choices[0].message ? body.choices[0].message.content : "";
    });
  }

  /** "Test": can this page reach the server, and which model will it use? */
  function testServer() {
    serverChecked = { ok: false, code: "asking", address: settings.server, text: "Asking " + settings.server + "\u2026" };
    changed();
    return serverModel().then(function (model) {
      serverChecked = { ok: true, code: "connected", address: settings.server, model: model, text: "Connected. Model: " + model + "." };
      changed();
    }, function (e) {
      const said = e && e.message && !/fetch/i.test(e.message) ? e.message + " " : "";
      serverChecked = { ok: false, code: "unreachable", address: settings.server, error: said, text: "Could not reach " + settings.server + ". " +
        said + "Is the server running? Ollama also needs OLLAMA_ORIGINS=* to answer a page opened from disk." };
      changed();
    });
  }

  // ---- the one call -------------------------------------------------------------------

  const pending = {};        // written text -> promise, so a slow rewrite is asked once

  function backendRewrite(written, card) {
    if (window.__flavorBackend && typeof window.__flavorBackend.rewrite === "function") {
      return Promise.resolve(window.__flavorBackend.rewrite(written, card, messages(written)));
    }
    if (settings.way === "server") return serverRewrite(written);
    return browserRewrite(written);
  }

  /**
   * Reword a card's text. Resolves within the pack's maxWait with
   * { text, reworded, written, reasons }. `text` is the written text unless a
   * rewrite came back in time and passed its checks. A late rewrite still
   * lands in the cache, for the next time this card is dealt.
   */
  function rewrite(card) {
    const written = card && typeof card.text === "string" ? card.text : "";
    const plain = { text: written, reworded: false, written: written, reasons: [] };
    if (!settings.on || !written) return Promise.resolve(plain);
    counts.asked += 1;
    const kept = cacheGet(written);
    if (kept) {
      counts.cached += 1;
      return Promise.resolve({ text: kept, reworded: true, written: written, reasons: [], cached: true });
    }
    let job = pending[written];
    if (!job) {
      job = pending[written] = backendRewrite(written, card).then(function (raw) {
        const text = tidy(raw);
        const verdict = check(written, text, card);
        if (verdict.ok) { cachePut(written, text); counts.rewritten += 1; }
        else count(verdict.reasons);
        return verdict.ok ? { text: text, reworded: true, written: written, reasons: [] } : Object.assign({}, plain, { reasons: verdict.reasons });
      }, function (e) {
        counts.errors += 1;
        return Object.assign({}, plain, { reasons: ["error: " + (e && e.message ? e.message : e)] });
      });
      job.then(function () { delete pending[written]; });
    }
    const wait = Math.max(0, Number(info && info.maxWait) || DEFAULT_WAIT);
    let timer = null;
    const late = new Promise(function (resolve) {
      timer = window.setTimeout(function () {
        counts.late += 1;
        resolve(Object.assign({}, plain, { reasons: ["late"] }));
      }, wait);
    });
    return Promise.race([job, late]).then(function (r) { window.clearTimeout(timer); return r; });
  }

  // ---- what the menu shows --------------------------------------------------------------

  function status() {
    const m = MODELS.filter(function (x) { return x.id === settings.model; })[0] || MODELS[0];
    return {
      settings: Object.assign({}, settings),
      models: MODELS.slice(),
      model: m,
      webgpu: gpu ? gpu.ok : (hasWebGpu() ? null : false),
      webgpuWhy: gpu ? gpu.why : (hasWebGpu() ? "" : "This browser has no WebGPU."),
      webgpuWhyCode: gpu ? gpu.code : (hasWebGpu() ? "" : "noWebGpu"),
      webgpuError: gpu && gpu.error || "",
      downloaded: downloaded[settings.model],
      ready: !!engine && engineModel === settings.model,
      progress: progress,
      server: serverChecked,
      libraryLoaded: !!window.webllm
    };
  }

  function configure(id, packInfo, listener) {
    packId = id || packId;
    info = packInfo && packInfo.flavor && typeof packInfo.flavor === "object" ? packInfo.flavor : null;
    if (typeof listener === "function") onChange = listener;
    loadSettings();
    cache = null;
    if (settings.on && settings.way === "browser") refreshDownloaded();
  }

  UI.flavor = {
    VERSION: WEBLLM_VERSION,
    configure: configure,
    rewrite: rewrite,
    set: set,
    status: status,
    on: function () { return settings.on; },
    download: download,
    remove: remove,
    refresh: refreshDownloaded,
    probeGpu: probeGpu,
    testServer: testServer,
    clearCache: cacheClear,
    stats: function () { return JSON.parse(JSON.stringify(counts)); },
    // For checks.
    check: check,
    tidy: tidy
  };
})();
