/*
 * install.js
 *
 * The game on a phone (DESIGN.md 14.19). When the game is served over http or
 * https, this adds the web app manifest and the home-screen icon, registers
 * the service worker (sw.js) that keeps the game for offline play, and keeps
 * the browser's install offer for the menu. Opened from disk (file:), it does
 * nothing at all: no manifest, no worker, no request, exactly as before.
 *
 * The home-screen icon and splash belong to the pack in play (DESIGN.md
 * 14.20): main.js calls usePack(id) once it knows which, and they are read
 * from content/<pack>/icons/. The app's own name is the page's
 * application-name, the same as the manifest's.
 *
 * Also small helpers the rest of the UI asks about the device: a phone (a
 * coarse pointer), installed (standalone), and a short vibration.
 */
(function () {
  "use strict";

  const UI = (window.UI = window.UI || {});
  const served = location.protocol === "http:" || location.protocol === "https:";
  let offer = null;           // the beforeinstallprompt event, kept for the menu
  let onOffer = function () {};

  function add(tag, attrs) {
    const el = document.createElement(tag);
    Object.keys(attrs).forEach(function (k) { el.setAttribute(k, attrs[k]); });
    document.head.appendChild(el);
    return el;
  }

  /** The pack in play's home-screen icon and splash, from content/<pack>/icons/. */
  function usePack(id) {
    if (!served || typeof id !== "string" || !/^[a-z0-9_-]+$/i.test(id)) return;
    const dir = "content/" + id + "/icons/";
    if (!touchIcon) touchIcon = add("link", { rel: "apple-touch-icon", href: dir + "apple-touch-icon-180.png" });
    else touchIcon.setAttribute("href", dir + "apple-touch-icon-180.png");
    if (!splash) splash = add("link", { rel: "apple-touch-startup-image", href: dir + "splash-768x1024.png" });
    else splash.setAttribute("href", dir + "splash-768x1024.png");
  }

  function matches(query) {
    try { return !!window.matchMedia && window.matchMedia(query).matches; } catch (e) { return false; }
  }

  let touchIcon = null, splash = null;

  if (served) {
    const appName = document.querySelector('meta[name="application-name"]');
    add("link", { rel: "manifest", href: "manifest.webmanifest" });
    add("meta", { name: "apple-mobile-web-app-capable", content: "yes" });
    add("meta", { name: "mobile-web-app-capable", content: "yes" });
    add("meta", { name: "apple-mobile-web-app-status-bar-style", content: "black-translucent" });
    if (appName) add("meta", { name: "apple-mobile-web-app-title", content: appName.getAttribute("content") || "" });
    if ("serviceWorker" in navigator) {
      const register = function () {
        navigator.serviceWorker.register("sw.js").catch(function (e) {
          if (window.console && console.warn) console.warn("[offline] the service worker did not register: " + (e && e.message));
        });
      };
      if (document.readyState === "complete") register();
      else window.addEventListener("load", register);
    }
    window.addEventListener("beforeinstallprompt", function (event) {
      event.preventDefault();
      offer = event;
      onOffer();
    });
    window.addEventListener("appinstalled", function () { offer = null; onOffer(); });
  }

  UI.install = {
    served: served,
    usePack: usePack,
    /** A phone or tablet: the main pointer is a finger. */
    touch: function () { return matches("(pointer: coarse)"); },
    /** Opened from the home screen, not in a browser tab. */
    installed: function () { return matches("(display-mode: standalone)") || window.navigator.standalone === true; },
    /** The browser has an install offer to show (Chrome and Edge on Android and desktop). */
    canOffer: function () { return !!offer; },
    offer: function () {
      if (!offer) return Promise.resolve(false);
      const e = offer;
      offer = null;
      onOffer();
      return e.prompt().then(function () { return e.userChoice; }).then(function (c) { return !!c && c.outcome === "accepted"; }, function () { return false; });
    },
    onOffer: function (fn) { onOffer = typeof fn === "function" ? fn : function () {}; },
    /** A short vibration, on a phone only; the caller checks that sound is on. */
    vibrate: function (pattern) {
      if (!navigator.vibrate || !matches("(pointer: coarse)")) return false;
      try { return navigator.vibrate(pattern); } catch (e) { return false; }
    }
  };
})();
