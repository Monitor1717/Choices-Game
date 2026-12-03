/*
 * The art (docs/DESIGN.md 14.10 and 15).
 *
 * Art reaches the interface resolved:
 *   { key, shape, tint, src, sprite }
 * In order: a filled `src` is shown as an image. Otherwise a `sprite`
 * ({ w, h, palette, rows }, parts already flattened by the engine) is drawn
 * to a canvas once per key, then shown at the largest whole-number scale that
 * fits its slot, with square pixels. Otherwise `shape` is drawn, tinted with
 * `tint`, as before pixel art.
 *
 * Shape names are shared with the content pack (docs/DESIGN.md 14.4).
 * A name this file does not know is drawn as a plain silhouette, a flat color,
 * or a neutral tile, and never fails.
 */
(function () {
  "use strict";

  const UI = (window.UI = window.UI || {});
  const dom = UI.dom;

  // ---- color ---------------------------------------------------------------

  const BLACK = [8, 7, 6];
  const PAPER = [236, 227, 208];
  const NEUTRAL = [123, 114, 101];

  function parseColor(value) {
    if (typeof value !== "string") return null;
    const text = value.trim();
    let m = /^#([0-9a-f]{3})$/i.exec(text);
    if (m) return m[1].split("").map(function (c) { return parseInt(c + c, 16); });
    m = /^#([0-9a-f]{6})$/i.exec(text);
    if (m) return [0, 2, 4].map(function (i) { return parseInt(m[1].slice(i, i + 2), 16); });
    return null;
  }

  function hex(rgb) {
    return "#" + rgb.map(function (v) {
      return Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, "0");
    }).join("");
  }

  function mix(a, b, t) {
    return a.map(function (v, i) { return v + (b[i] - v) * t; });
  }

  /** Rough brightness from 0 (black) to 1 (white). */
  function brightness(rgb) {
    return (0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2]) / 255;
  }

  function tintOf(art) {
    return parseColor(art && art.tint) || NEUTRAL;
  }

  // ---- drawing on a small grid --------------------------------------------

  /** Turn rows of filled cells into as few rectangles as possible. */
  function runsToRects(get, width, height, colors) {
    const out = [];
    for (let y = 0; y < height; y++) {
      let x = 0;
      while (x < width) {
        const tone = get(x, y);
        if (!tone) { x += 1; continue; }
        let end = x + 1;
        while (end < width && get(end, y) === tone) end += 1;
        out.push(dom.svg("rect", { x: x, y: y, width: end - x, height: 1, fill: colors[tone] }));
        x = end;
      }
    }
    return out;
  }

  const GRID = 32;

  /** A 32 by 32 grid of tones. 0 is empty, 1 is the figure, 2 is shade, 3 is light. */
  function raster() {
    const cells = new Uint8Array(GRID * GRID);
    const api = {
      rect: function (x, y, w, h, tone) {
        for (let yy = Math.max(0, y); yy < Math.min(GRID, y + h); yy++) {
          for (let xx = Math.max(0, x); xx < Math.min(GRID, x + w); xx++) cells[yy * GRID + xx] = tone;
        }
        return api;
      },
      ellipse: function (cx, cy, rx, ry, tone) {
        for (let yy = 0; yy < GRID; yy++) {
          for (let xx = 0; xx < GRID; xx++) {
            const dx = (xx + 0.5 - cx) / rx;
            const dy = (yy + 0.5 - cy) / ry;
            if (dx * dx + dy * dy <= 1) cells[yy * GRID + xx] = tone;
          }
        }
        return api;
      },
      /** A band centered on the grid that widens or narrows from one row to another. */
      taper: function (y0, y1, half0, half1, tone) {
        const rows = Math.max(1, y1 - y0);
        for (let i = 0; i < rows; i++) {
          const half = Math.round(half0 + (half1 - half0) * (rows === 1 ? 1 : i / (rows - 1)));
          api.rect(GRID / 2 - half, y0 + i, half * 2, 1, tone);
        }
        return api;
      },
      get: function (x, y) { return cells[y * GRID + x]; }
    };
    return api;
  }

  /** Head, neck, sloped shoulders, and a torso that runs off the bottom. */
  function bust(r, p) {
    r.taper(p.shoulderY, p.shoulderY + p.slope, p.shoulderTop, p.shoulderWide, 1);
    r.rect(GRID / 2 - p.shoulderWide, p.shoulderY + p.slope, p.shoulderWide * 2, GRID, 1);
    r.rect(GRID / 2 - p.neck, p.neckY, p.neck * 2, p.shoulderY - p.neckY + 1, 1);
    r.ellipse(GRID / 2, p.headY, p.headRx, p.headRy, 1);
    return r;
  }

  const FIGURES = {
    "figure-slim": function (r) {
      bust(r, { headY: 10.5, headRx: 4.5, headRy: 5.6, neck: 2, neckY: 15, shoulderY: 19, slope: 4, shoulderTop: 5, shoulderWide: 9 });
      r.rect(15, 21, 2, 11, 2);
    },
    "figure-broad": function (r) {
      bust(r, { headY: 10, headRx: 5.5, headRy: 6, neck: 3, neckY: 15, shoulderY: 17, slope: 4, shoulderTop: 9, shoulderWide: 14 });
      r.taper(18, 23, 1, 3, 2);
    },
    "figure-round": function (r) {
      r.ellipse(16, 35, 15, 17, 1);
      r.ellipse(16, 11, 6.6, 6.6, 1);
      r.rect(12, 16, 8, 3, 1);
      r.rect(15, 20, 2, 2, 2).rect(15, 24, 2, 2, 2).rect(15, 28, 2, 2, 2);
    },
    "figure-hat": function (r) {
      bust(r, { headY: 13, headRx: 4.8, headRy: 5.4, neck: 2, neckY: 17, shoulderY: 21, slope: 4, shoulderTop: 6, shoulderWide: 11 });
      r.rect(11, 2, 10, 7, 1).rect(7, 8, 18, 2, 1).rect(11, 6, 10, 2, 2);
      r.taper(22, 26, 3, 1, 2).rect(15, 26, 2, 6, 2);
    },
    "figure-hair": function (r) {
      bust(r, { headY: 11.5, headRx: 4.3, headRy: 5.2, neck: 2, neckY: 16, shoulderY: 20, slope: 4, shoulderTop: 5, shoulderWide: 10 });
      const face = raster().ellipse(16, 12, 4.3, 5.2, 1).rect(14, 16, 4, 5, 1);
      const hair = raster().ellipse(16, 10.5, 7.2, 7.2, 2).rect(9, 10, 4, 13, 2).rect(19, 10, 4, 13, 2);
      for (let y = 0; y < GRID; y++) {
        for (let x = 0; x < GRID; x++) {
          if (hair.get(x, y) && !face.get(x, y)) r.rect(x, y, 1, 1, 2);
        }
      }
      r.rect(11, 5, 10, 3, 2);
    },
    "figure-badge": function (r) {
      bust(r, { headY: 12.5, headRx: 5, headRy: 5.6, neck: 2, neckY: 17, shoulderY: 20, slope: 3, shoulderTop: 7, shoulderWide: 12 });
      r.rect(10, 3, 12, 5, 1).rect(10, 7, 12, 1, 2).rect(9, 8, 14, 1, 1).rect(15, 4, 2, 2, 3);
      r.rect(19, 25, 3, 3, 3).rect(15, 21, 2, 11, 2);
    },
    "unknown": function (r) {
      bust(r, { headY: 10.5, headRx: 5, headRy: 5.8, neck: 2, neckY: 15, shoulderY: 19, slope: 4, shoulderTop: 6, shoulderWide: 11 });
    }
  };

  function figureSvg(art) {
    const tint = tintOf(art);
    const dark = brightness(tint) < 0.22;
    const colors = {
      1: hex(tint),
      2: hex(dark ? mix(tint, PAPER, 0.22) : mix(tint, BLACK, 0.42)),
      3: hex(mix(tint, PAPER, 0.6))
    };
    const backdrop = hex(dark ? mix(tint, PAPER, 0.4) : mix(tint, BLACK, 0.76));
    const r = raster();
    (FIGURES[art && art.shape] || FIGURES.unknown)(r);
    const children = [dom.svg("rect", { x: 0, y: 0, width: GRID, height: GRID, fill: backdrop })]
      .concat(runsToRects(r.get, GRID, GRID, colors));
    return dom.svg("svg", {
      viewBox: "0 0 " + GRID + " " + GRID, "shape-rendering": "crispEdges",
      "aria-hidden": "true", focusable: "false", class: "art-svg"
    }, children);
  }

  // ---- small icons, drawn from maps ---------------------------------------

  const MAPS = {
    "icon-eye": [
      "................",
      "................",
      "................",
      "................",
      "....########....",
      "..###......###..",
      ".##...####...##.",
      "##...######...##",
      "##...######...##",
      ".##...####...##.",
      "..###......###..",
      "....########....",
      "................",
      "................",
      "................",
      "................"
    ],
    "icon-coin": [
      "................",
      ".....######.....",
      "...##########...",
      "..############..",
      "..#####..#####..",
      ".######..######.",
      ".######..######.",
      ".######..######.",
      ".######..######.",
      ".######..######.",
      "..#####..#####..",
      "..############..",
      "...##########...",
      ".....######.....",
      "................",
      "................"
    ],
    "icon-fist": [
      "................",
      "...##.##.##.##..",
      "...##.##.##.##..",
      "...##.##.##.##..",
      "...###########..",
      "..############..",
      "..############..",
      "..##........##..",
      "..############..",
      "...##########...",
      "....########....",
      "....########....",
      "....########....",
      "....########....",
      "................",
      "................"
    ],
    "icon-knot": [
      "................",
      "................",
      ".#########......",
      ".#########......",
      ".##.....##......",
      ".##.....##......",
      ".##..#########..",
      ".##..#########..",
      ".#########..##..",
      ".#########..##..",
      ".....##.....##..",
      ".....##.....##..",
      ".....#########..",
      ".....#########..",
      "................",
      "................"
    ],
    "end-death": [
      "................",
      ".....######.....",
      "....########....",
      "...##########...",
      "...####..####...",
      "...####..####...",
      "...##......##...",
      "...##......##...",
      "...####..####...",
      "...####..####...",
      "...####..####...",
      "...##########...",
      "...##########...",
      ".##############.",
      ".##############.",
      "................"
    ],
    "end-arrest": [
      "................",
      "################",
      "################",
      ".##..##..##..##.",
      ".##..##..##..##.",
      ".##..##..##..##.",
      ".##..##..##..##.",
      ".##..##..##..##.",
      ".##..##..##..##.",
      ".##..##..##..##.",
      ".##..##..##..##.",
      ".##..##..##..##.",
      ".##..##..##..##.",
      "################",
      "################",
      "................"
    ],
    "end-betrayal": [
      "................",
      ".......##.......",
      "......####......",
      ".......##.......",
      ".......##.......",
      ".......##.......",
      "...##########...",
      "...##########...",
      "......####......",
      "......####......",
      "......####......",
      "......####......",
      "......####......",
      ".......##.......",
      ".......##.......",
      "................"
    ],
    "end-unknown": [
      "................",
      "................",
      "..############..",
      "..############..",
      "..##........##..",
      "..##........##..",
      "..##........##..",
      "..##........##..",
      "..##........##..",
      "..##........##..",
      "..##........##..",
      "..##........##..",
      "..############..",
      "..############..",
      "................",
      "................"
    ]
  };

  function mapSvg(map, color) {
    const size = map.length;
    const rects = runsToRects(function (x, y) { return map[y].charAt(x) === "#" ? 1 : 0; }, size, size, { 1: color });
    return dom.svg("svg", {
      viewBox: "0 0 " + size + " " + size, "shape-rendering": "crispEdges",
      "aria-hidden": "true", focusable: "false", class: "art-svg"
    }, rects);
  }

  // ---- backgrounds ---------------------------------------------------------

  // Each scene is one small tile that repeats. `hi` is a little lighter than
  // the flat color and `lo` a little darker. Sizes are in cells.
  const SCENES = {
    "scene-street": function (hi, lo) {
      return { w: 16, h: 8, body: r(0, 0, 16, 1, lo) + r(0, 4, 16, 1, lo) + r(0, 0, 1, 4, lo) + r(8, 4, 1, 4, lo) };
    },
    "scene-booth": function (hi, lo) {
      return { w: 10, h: 8, body: r(0, 0, 2, 8, lo) + r(2, 0, 1, 8, hi) };
    },
    "scene-docks": function (hi, lo) {
      return { w: 16, h: 8, body: r(0, 3, 4, 1, hi) + r(4, 2, 4, 1, hi) + r(8, 3, 4, 1, hi) + r(12, 4, 4, 1, hi) + r(4, 6, 4, 1, lo) + r(12, 7, 4, 1, lo) };
    },
    "scene-office": function (hi, lo) {
      return { w: 4, h: 6, body: r(0, 0, 4, 2, lo) + r(0, 2, 4, 1, hi) };
    },
    "scene-home": function (hi, lo) {
      return { w: 12, h: 12, body: r(2, 3, 3, 1, hi) + r(3, 2, 1, 3, hi) + r(8, 9, 3, 1, hi) + r(9, 8, 1, 3, hi) + r(9, 3, 1, 1, lo) + r(3, 9, 1, 1, lo) };
    },
    "scene-precinct": function (hi, lo) {
      return { w: 12, h: 12, body: r(0, 0, 12, 1, lo) + r(0, 0, 1, 12, lo) + r(1, 1, 11, 1, hi) };
    },
    "scene-yard": function (hi, lo) {
      let body = "";
      for (let i = 0; i < 8; i++) body += r(i, i, 1, 1, hi) + r(7 - i, i, 1, 1, hi);
      return { w: 8, h: 8, body: body };
    },
    "scene-church": function (hi, lo) {
      return { w: 16, h: 28, body: r(5, 10, 6, 14, lo) + r(6, 8, 4, 2, lo) + r(7, 7, 2, 1, lo) + r(7, 9, 2, 15, hi) + r(4, 24, 8, 1, hi) };
    }
  };

  function r(x, y, w, h, fill) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + fill + '"/>';
  }

  const CELL = 3; // px per cell of a background tile

  function sceneStyle(art) {
    const tint = parseColor(art && art.tint) || [38, 34, 32];
    const make = SCENES[art && art.shape];
    const style = { color: hex(tint), image: "none", size: "auto" };
    if (!make) return style;
    const dark = brightness(tint) < 0.5;
    const hi = hex(mix(tint, PAPER, dark ? 0.11 : 0.3));
    const lo = hex(mix(tint, BLACK, dark ? 0.34 : 0.16));
    const tile = make(hi, lo);
    const svg = '<svg xmlns="http://www.w3.org/2000/svg" width="' + tile.w + '" height="' + tile.h +
      '" viewBox="0 0 ' + tile.w + " " + tile.h + '" shape-rendering="crispEdges">' + tile.body + "</svg>";
    style.image = 'url("data:image/svg+xml,' + encodeURIComponent(svg) + '")';
    style.size = tile.w * CELL + "px " + tile.h * CELL + "px";
    return style;
  }

  // ---- the title skyline ---------------------------------------------------

  // A night skyline for the empty middle of the title screen. It belongs to
  // the interface, not to a pack, and is the same every time (a fixed seed).
  // Colors come from classes in screens.css, so restyling stays in CSS.
  const SKY_W = 72;
  const SKY_H = 48;

  function skylinePaths() {
    let seed = 1931;
    const rand = function () {
      seed = (seed * 1103515245 + 12345) & 0x7fffffff;
      return seed / 0x7fffffff;
    };
    const paths = { far: "", farLit: "", near: "", lit: "", dim: "", blink: "", moon: "" };
    const box = function (layer, x, y, w, h) { paths[layer] += "M" + x + " " + y + "h" + w + "v" + h + "h" + -w + "z"; };

    // The moon, a pixel circle in the upper right.
    [[2, 0, 4], [1, 1, 6], [0, 2, 8], [0, 3, 8], [0, 4, 8], [0, 5, 8], [1, 6, 6], [2, 7, 4]].forEach(function (row) {
      box("moon", 54 + row[0], 4 + row[1], row[2], 1);
    });

    // Far buildings: tall, flat, a few windows lit.
    for (let x = -2; x < SKY_W;) {
      const w = 7 + Math.floor(rand() * 8);
      const h = 18 + Math.floor(rand() * 20);
      box("far", x, SKY_H - h, w, h);
      if (rand() < 0.35) box("far", x + Math.floor(w / 2) - 1, SKY_H - h - 3, 2, 3); // an antenna or a water tank
      for (let wy = SKY_H - h + 3; wy < SKY_H - 12; wy += 3) {
        for (let wx = x + 2; wx < x + w - 1; wx += 2) if (rand() < 0.1) box("farLit", wx, wy, 1, 1);
      }
      x += w + (rand() < 0.3 ? 1 : 0);
    }

    // Near buildings: lower, darker, more windows.
    for (let x = -1; x < SKY_W;) {
      const w = 9 + Math.floor(rand() * 10);
      const h = 9 + Math.floor(rand() * 14);
      box("near", x, SKY_H - h, w, h);
      if (rand() < 0.4) box("near", x + 1, SKY_H - h - 1, w - 2, 1);   // a cornice
      for (let wy = SKY_H - h + 3; wy < SKY_H - 3; wy += 3) {
        for (let wx = x + 2; wx < x + w - 2; wx += 3) {
          const roll = rand();
          if (roll < 0.16) box("lit", wx, wy, 2, 1);
          else if (roll < 0.26) box("dim", wx, wy, 2, 1);
          else if (roll < 0.29) box("blink", wx, wy, 2, 1);   // a light someone switches on and off
        }
      }
      x += w;
    }

    return paths;
  }

  let skylineCache = null;

  /** Fill `box` with the title skyline. Decoration only. */
  function skyline(box) {
    if (!skylineCache) skylineCache = skylinePaths();
    const order = ["moon", "far", "farLit", "near", "dim", "lit", "blink"];
    dom.swap(box, [dom.svg("svg", {
      viewBox: "0 0 " + SKY_W + " " + SKY_H, preserveAspectRatio: "xMidYMax slice",
      "shape-rendering": "crispEdges", "aria-hidden": "true", focusable: "false", class: "skyline"
    }, order.map(function (layer) {
      return dom.svg("path", { class: "sky-" + layer, d: skylineCache[layer] });
    }))]);
  }


  // ---- pixel sprites (DESIGN.md 14.10) -------------------------------------

  // One canvas per art key, drawn at one canvas pixel per sprite pixel. Slots
  // copy from it, so a key is only ever read from text once.
  const spriteCache = new Map();
  const MAX_SPRITE = 256;

  /** Relative luminance (WCAG) of an [r, g, b] color, 0 to 1. */
  function luminance(rgb) {
    const lin = rgb.map(function (v) {
      v /= 255;
      return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * lin[0] + 0.7152 * lin[1] + 0.0722 * lin[2];
  }

  /** The art's sprite when it is well formed, else null (and the shape is drawn). */
  function spriteOf(art) {
    const s = art && art.sprite;
    if (!s || typeof s !== "object" || !Array.isArray(s.rows)) return null;
    const w = s.w, h = s.h;
    if (!Number.isInteger(w) || !Number.isInteger(h) || w < 1 || h < 1 || w > MAX_SPRITE || h > MAX_SPRITE) return null;
    if (s.rows.length !== h) return null;
    return s;
  }

  /**
   * The cached drawing of a sprite: { canvas, w, h, brightest, url }.
   * `brightest` is the luminance of its brightest drawn pixel. Null when the
   * browser cannot draw to a canvas.
   */
  function spriteImage(art, s) {
    const id = art.key != null ? "k:" + art.key : "s:" + s.w + "x" + s.h + ":" + JSON.stringify(s.palette) + s.rows.join("/");
    if (spriteCache.has(id)) return spriteCache.get(id);
    let entry = null;
    try {
      const canvas = document.createElement("canvas");
      canvas.width = s.w;
      canvas.height = s.h;
      const g = canvas.getContext("2d");
      if (g) {
        const colors = {};
        const palette = s.palette && typeof s.palette === "object" ? s.palette : {};
        Object.keys(palette).forEach(function (ch) {
          const rgb = ch !== "." && parseColor(palette[ch]);
          if (rgb) colors[ch] = { rgb: rgb, lum: luminance(rgb) };
        });
        const img = g.createImageData(s.w, s.h);
        let brightest = 0;
        for (let y = 0; y < s.h; y++) {
          const row = String(s.rows[y] || "");
          for (let x = 0; x < s.w; x++) {
            const c = colors[row.charAt(x)];
            if (!c) continue;
            const i = (y * s.w + x) * 4;
            img.data[i] = c.rgb[0];
            img.data[i + 1] = c.rgb[1];
            img.data[i + 2] = c.rgb[2];
            img.data[i + 3] = 255;
            if (c.lum > brightest) brightest = c.lum;
          }
        }
        g.putImageData(img, 0, 0);
        entry = { canvas: canvas, w: s.w, h: s.h, brightest: brightest, url: null };
      }
    } catch (e) {
      entry = null;
    }
    spriteCache.set(id, entry);
    return entry;
  }

  // Each slot showing pixels is refitted when its size changes (a hidden
  // screen shown, a rotated phone, a text size change).
  const fitObserver = typeof ResizeObserver === "function"
    ? new ResizeObserver(function (entries) { entries.forEach(function (e) { refit(e.target); }); })
    : null;
  if (!fitObserver) window.addEventListener("resize", function () {
    document.querySelectorAll(".has-pixels").forEach(refit);
  });

  function innerSize(box) {
    const cs = window.getComputedStyle(box);
    return {
      w: box.clientWidth - (parseFloat(cs.paddingLeft) || 0) - (parseFloat(cs.paddingRight) || 0),
      h: box.clientHeight - (parseFloat(cs.paddingTop) || 0) - (parseFloat(cs.paddingBottom) || 0)
    };
  }

  /**
   * The scale for `w` by `h` pixels in a slot, in CSS pixels per sprite
   * pixel: a whole number of device pixels, the largest that fits (`cover`:
   * the smallest that covers). Below one device pixel it fits exactly.
   */
  function wholeScale(slotW, slotH, w, h, cover) {
    const dpr = window.devicePixelRatio || 1;
    const fx = slotW * dpr / w, fy = slotH * dpr / h;
    const k = cover ? Math.ceil(Math.max(fx, fy)) : Math.floor(Math.min(fx, fy));
    return k >= 1 ? k / dpr : Math.min(slotW / w, slotH / h);
  }

  function refit(box) {
    const fit = box.__pixels;
    if (!fit || !box.classList.contains("has-pixels")) {
      if (fitObserver) fitObserver.unobserve(box);
      return;
    }
    const size = innerSize(box);
    if (size.w <= 0 || size.h <= 0) return;
    // A box shorter than `least` would show only a thin slice of its scene,
    // which reads as a glitch rather than a picture, so it shows nothing.
    if (fit.least) box.classList.toggle("is-sliver", size.h < fit.least);
    const k = wholeScale(size.w, size.h, fit.w, fit.h, fit.cover);
    if (fit.cover) {
      box.style.backgroundSize = fit.layers.replace("SIZE", Math.round(fit.w * k * 100) / 100 + "px " + Math.round(fit.h * k * 100) / 100 + "px");
    } else {
      fit.el.style.width = fit.w * k + "px";
      fit.el.style.height = fit.h * k + "px";
    }
  }

  // The title's scene, below this many CSS pixels tall, is left out (refit).
  const TITLE_LEAST = 48;

  function watch(box, fit) {
    box.__pixels = fit;
    box.classList.add("has-pixels");
    refit(box);
    if (fitObserver) fitObserver.observe(box);
  }

  function unwatch(box) {
    box.__pixels = null;
    box.classList.remove("has-pixels");
    if (fitObserver) fitObserver.unobserve(box);
  }

  /** A canvas showing the sprite, fitted to `box`. Null when it cannot be drawn. */
  function pixels(box, art) {
    const s = spriteOf(art);
    const image = s && spriteImage(art, s);
    if (!image) return null;
    const canvas = document.createElement("canvas");
    canvas.width = image.w;
    canvas.height = image.h;
    canvas.className = "art-pixels";
    canvas.setAttribute("aria-hidden", "true");
    const g = canvas.getContext("2d");
    if (!g) return null;
    g.drawImage(image.canvas, 0, 0);
    return { el: canvas, w: image.w, h: image.h };
  }

  /** Put `art` in `box`: its image, else its sprite, else `draw()`. */
  function place(box, art, draw) {
    unwatch(box);
    if (art && art.src) { dom.swap(box, [picture(art.src, box, draw)]); return; }
    const p = pixels(box, art);
    if (!p) { dom.swap(box, [draw()]); return; }
    dom.swap(box, [p.el]);
    watch(box, { el: p.el, w: p.w, h: p.h, cover: false });
  }

  // Scenes sit behind the card. Text there is on plates, but a scene is still
  // dimmed until its brightest pixel is no brighter than this, so the plates
  // keep their contrast whatever a scene holds (DESIGN.md 14.10).
  const SCENE_MAX_LUMINANCE = 0.18;

  function sceneDim(brightest) {
    if (!(brightest > SCENE_MAX_LUMINANCE)) return 0;
    // A black layer of alpha a scales sRGB values by (1 - a); luminance
    // follows roughly the 2.2 power of that.
    return Math.min(0.9, 1 - Math.pow(SCENE_MAX_LUMINANCE / brightest, 1 / 2.2));
  }

  // ---- what the rest of the interface calls --------------------------------

  /** An <img> for real art. If the file is missing, `fallback()` is drawn instead. */
  function picture(src, box, fallback) {
    const img = dom.el("img", { class: "art-img", src: src, alt: "", draggable: "false" });
    img.addEventListener("error", function () {
      if (img.parentNode === box) dom.swap(box, [fallback()]);
    });
    return img;
  }

  /** Fill `box` with a portrait. `art` may be null. */
  function portrait(box, art) {
    box.setAttribute("data-shape", (art && art.shape) || "unknown");
    box.style.backgroundColor = spriteOf(art) && !(art && art.src) ? portraitBackdrop(art) : "";
    place(box, art, function () { return figureSvg(art); });
  }

  /** Behind a sprite portrait's clear pixels: the backdrop the shapes use. */
  function portraitBackdrop(art) {
    const tint = tintOf(art);
    return hex(brightness(tint) < 0.22 ? mix(tint, PAPER, 0.4) : mix(tint, BLACK, 0.76));
  }

  /** Paint `box` with a background scene: a flat color and a simple pattern, or real art. */
  function background(box, art) {
    const style = sceneStyle(art);
    box.setAttribute("data-shape", (art && art.shape) || "unknown");
    box.style.backgroundColor = style.color;
    unwatch(box);
    box.classList.remove("is-pixels");
    const s = !(art && art.src) && spriteOf(art);
    const image = s && spriteImage(art, s);
    if (image) {
      if (!image.url) image.url = image.canvas.toDataURL("image/png");
      const dim = sceneDim(image.brightest);
      const shade = "linear-gradient(rgba(0, 0, 0, " + dim.toFixed(3) + "), rgba(0, 0, 0, " + dim.toFixed(3) + "))";
      box.style.backgroundColor = hex(mix(tintOf(art), BLACK, 0.6));
      box.style.backgroundImage = shade + ', url("' + image.url + '")';
      box.style.backgroundRepeat = "no-repeat";
      box.style.backgroundPosition = "center";
      box.classList.add("is-pixels");
      box.classList.remove("is-picture");
      box.setAttribute("data-dim", dim.toFixed(3));
      watch(box, { w: image.w, h: image.h, cover: true, layers: "100% 100%, SIZE" });
      return;
    }
    box.removeAttribute("data-dim");
    box.style.backgroundRepeat = "";
    box.style.backgroundPosition = "";
    if (art && art.src) {
      box.style.backgroundImage = 'url("' + String(art.src).replace(/["\\\n]/g, "") + '")';
      box.style.backgroundSize = "cover";
      box.classList.add("is-picture");
    } else {
      box.style.backgroundImage = style.image;
      box.style.backgroundSize = style.size;
      box.classList.remove("is-picture");
    }
  }

  /**
   * The title screen's scene (DESIGN.md 14.20): the pack's own "scene.title"
   * when it has one, as a sprite at a whole-number scale covering the box (no
   * dimming, since no text sits on it) or as a picture; otherwise the night
   * skyline drawn here.
   */
  function titleScene(box, art) {
    unwatch(box);
    box.classList.remove("is-pixels", "is-picture", "is-sliver");
    box.style.backgroundImage = "";
    box.style.backgroundColor = "";
    const s = !(art && art.src) && spriteOf(art);
    const image = s && spriteImage(art, s);
    if (image) {
      if (!image.url) image.url = image.canvas.toDataURL("image/png");
      dom.clear(box);
      box.setAttribute("data-shape", (art && art.key) || "sprite");
      box.style.backgroundColor = hex(mix(tintOf(art), BLACK, 0.6));
      box.style.backgroundImage = 'url("' + image.url + '")';
      box.style.backgroundRepeat = "no-repeat";
      // A short box shows a band of the scene: the upper middle, where a
      // scene's horizon usually is, rather than the dead center.
      box.style.backgroundPosition = "center 35%";
      box.classList.add("is-pixels");
      watch(box, { w: image.w, h: image.h, cover: true, layers: "SIZE", least: TITLE_LEAST });
      return;
    }
    if (art && art.src) {
      dom.clear(box);
      box.setAttribute("data-shape", "picture");
      box.style.backgroundImage = 'url("' + String(art.src).replace(/["\\\n]/g, "") + '")';
      box.style.backgroundSize = "cover";
      box.style.backgroundPosition = "center";
      box.classList.add("is-picture");
      return;
    }
    if (box.getAttribute("data-shape") !== "skyline" || !box.firstChild) {
      box.style.backgroundSize = "";
      box.setAttribute("data-shape", "skyline");
      skyline(box);
    }
  }

  /**
   * Fill `box` with a meter icon. A shape this file does not know, or no art at
   * all, gives a neutral tile with the first letter of `name`.
   */
  function meterIcon(box, art, name) {
    const tint = tintOf(art);
    const ink = hex(brightness(tint) < 0.3 ? PAPER : BLACK);
    box.style.backgroundColor = hex(tint);
    box.style.color = ink;
    const draw = function () {
      const map = MAPS[art && art.shape];
      if (map && /^icon-/.test(art.shape)) return mapSvg(map, ink);
      return dom.el("span", { class: "art-letter", text: String(name || "?").charAt(0).toUpperCase() });
    };
    place(box, art, draw);
  }

  /** Fill `box` with an ending icon. Falls back to the ending's type, then to a plain mark. */
  function endingIcon(box, art, type) {
    const tint = parseColor(art && art.tint);
    box.style.backgroundColor = hex(tint ? mix(tint, BLACK, 0.7) : [27, 24, 22]);
    const color = hex(tint ? mix(tint, PAPER, 0.55) : PAPER);
    const draw = function () {
      const shape = art && art.shape;
      const map = (/^end-/.test(shape || "") && MAPS[shape]) || MAPS["end-" + type] || MAPS["end-unknown"];
      return mapSvg(map, color);
    };
    place(box, art, draw);
  }

  // ---- silhouettes ----------------------------------------------------------

  // A life not yet open (DESIGN.md 14.13): the origin's portrait as one flat
  // tone, so its outline shows and nothing else. The tone is --line-strong,
  // 3:1 or better on the panels.
  const SILHOUETTE = [119, 109, 96];
  const silhouetteCache = new Map();

  /** The sprite with every drawn pixel in the silhouette tone. Null when it cannot be drawn. */
  function silhouetteImage(art, s) {
    const id = art.key != null ? "k:" + art.key : "s:" + s.w + "x" + s.h + ":" + JSON.stringify(s.palette) + s.rows.join("/");
    if (silhouetteCache.has(id)) return silhouetteCache.get(id);
    let entry = null;
    try {
      const canvas = document.createElement("canvas");
      canvas.width = s.w;
      canvas.height = s.h;
      const g = canvas.getContext("2d");
      if (g) {
        const palette = s.palette && typeof s.palette === "object" ? s.palette : {};
        const img = g.createImageData(s.w, s.h);
        let drawn = 0;
        for (let y = 0; y < s.h; y++) {
          const row = String(s.rows[y] || "");
          for (let x = 0; x < s.w; x++) {
            const ch = row.charAt(x);
            if (ch === "." || !parseColor(palette[ch])) continue;
            const i = (y * s.w + x) * 4;
            img.data[i] = SILHOUETTE[0];
            img.data[i + 1] = SILHOUETTE[1];
            img.data[i + 2] = SILHOUETTE[2];
            img.data[i + 3] = 255;
            drawn++;
          }
        }
        g.putImageData(img, 0, 0);
        if (drawn > 0) entry = { canvas: canvas, w: s.w, h: s.h };
      }
    } catch (e) {
      entry = null;
    }
    silhouetteCache.set(id, entry);
    return entry;
  }

  /** The figure shape in the silhouette tone, with no backdrop. */
  function silhouetteSvg(art) {
    const tone = hex(SILHOUETTE);
    const r = raster();
    (FIGURES[art && art.shape] || FIGURES.unknown)(r);
    return dom.svg("svg", {
      viewBox: "0 0 " + GRID + " " + GRID, "shape-rendering": "crispEdges",
      "aria-hidden": "true", focusable: "false", class: "art-svg"
    }, runsToRects(r.get, GRID, GRID, { 1: tone, 2: tone, 3: tone }));
  }

  /** Paint `box` with the silhouette of `art`: its sprite, its image darkened, or its shape. */
  function silhouette(box, art) {
    unwatch(box);
    box.classList.add("is-silhouette");
    box.style.backgroundColor = "";
    box.setAttribute("data-shape", (art && art.shape) || "unknown");
    if (art && art.src) {
      const img = picture(art.src, box, function () { return silhouetteSvg(art); });
      img.classList.add("art-dark");
      dom.swap(box, [img]);
      return;
    }
    const s = spriteOf(art);
    const image = s && silhouetteImage(art, s);
    if (image) {
      const canvas = document.createElement("canvas");
      canvas.width = image.w;
      canvas.height = image.h;
      canvas.className = "art-pixels";
      canvas.setAttribute("aria-hidden", "true");
      const g = canvas.getContext("2d");
      if (g) {
        g.drawImage(image.canvas, 0, 0);
        dom.swap(box, [canvas]);
        watch(box, { el: canvas, w: image.w, h: image.h, cover: false });
        return;
      }
    }
    dom.swap(box, [silhouetteSvg(art)]);
  }

  /**
   * A picture shown on its own (DESIGN.md 14.27) is described by the alt the
   * engine gives with its art; without one it is hidden from screen readers.
   * List thumbnails beside a name stay hidden and do not call this.
   */
  function describe(node, art) {
    if (!node) return;
    const alt = art && typeof art === "object" && typeof art.alt === "string" ? art.alt.trim() : "";
    if (alt) {
      node.setAttribute("role", "img");
      node.setAttribute("aria-label", alt);
      node.removeAttribute("aria-hidden");
    } else {
      node.removeAttribute("role");
      node.removeAttribute("aria-label");
      node.setAttribute("aria-hidden", "true");
    }
  }

  UI.art = {
    describe: describe,
    portrait: portrait,
    silhouette: silhouette,
    background: background,
    meterIcon: meterIcon,
    endingIcon: endingIcon,
    skyline: skyline,
    titleScene: titleScene,
    // For checks: how many sprites have been drawn, and the scene dimming rule.
    spriteCount: function () { return spriteCache.size; },
    sceneDim: sceneDim,
    shapes: {
      figures: Object.keys(FIGURES),
      scenes: Object.keys(SCENES),
      icons: Object.keys(MAPS)
    }
  };
})();
