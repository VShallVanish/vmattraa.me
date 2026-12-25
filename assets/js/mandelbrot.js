/* ============================================================
   vmattraa.me : Bioluminescent Atlas engine
   - Smooth-colored Mandelbrot, deep-sea ramp (abyss -> seafoam -> gold).
   - Hub: the full set is the map; four atlas pins mark regions.
     Clicking a pin dives the camera into that region, then navigates.
   - Region pages: a small "specimen" plate renders the region motif.
   Reduced motion: static frames, no dive (instant navigation).
   ============================================================ */
(function () {
  "use strict";

  var REDUCED = window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---- bioluminescent ramp: deep sea -> seafoam -> gold coast ---- */
  var STOPS = [
    [0.00,   5,  18,  27],   /* #05121b  deep petrol water      */
    [0.30,  10,  52,  68],   /* #0a3444  deep teal              */
    [0.55,  20, 122, 114],   /* #147a72  teal-seafoam           */
    [0.72,  58, 217, 197],   /* #3ad9c5  luminous seafoam       */
    [0.84, 240, 220, 192],   /* #f0dcc0  the glow warms to cream */
    [0.93, 233, 180,  85],   /* #e9b455  the coast catches fire */
    [1.00, 248, 222, 150]    /* #f8de96  pale gold              */
  ];
  var INSIDE = [4, 13, 20];  /* #040d14  abyss (set interior) */
  var GAMMA = 0.50;

  function ramp(t) {
    if (t < 0) t = 0; else if (t > 1) t = 1;
    for (var i = 1; i < STOPS.length; i++) {
      if (t <= STOPS[i][0]) {
        var a = STOPS[i - 1], b = STOPS[i];
        var f = (t - a[0]) / (b[0] - a[0]);
        return [
          a[1] + (b[1] - a[1]) * f,
          a[2] + (b[2] - a[2]) * f,
          a[3] + (b[3] - a[3]) * f
        ];
      }
    }
    var L = STOPS[STOPS.length - 1];
    return [L[1], L[2], L[3]];
  }

  /* ---- the four atlas regions ---- */
  var REGIONS = {
    ideas:      { cx: -0.743643887037151, cy: 0.13182590420533, vh: 0.0035 },
    influences: { cx: -1.7686142,         cy: 0.0010554,        vh: 0.009  },
    media:      { cx: -0.1592,            cy: 1.0316,           vh: 0.018  },
    papers:     { cx: 0.2825,             cy: 0.01,             vh: 0.02   }
  };

  function regionById(id) { return REGIONS[id] || null; }

  /* ---- camera ---- */
  function homeView() {
    var aspect = window.innerWidth / Math.max(window.innerHeight, 1);
    /* fit the whole set (~3 units wide) with margin on any aspect */
    return { cx: -0.6, cy: 0, vh: Math.max(2.6, 3.1 / aspect) };
  }
  var HOME = homeView();
  var cam = { cx: HOME.cx, cy: HOME.cy, vh: HOME.vh };

  function maxIterFor(vh) {
    var d = Math.log10(0.02 / vh);      /* decades deeper than 0.02 */
    if (d < 0) d = 0;
    var m = 110 + Math.round(70 * d);
    return Math.max(110, Math.min(420, m));
  }

  /* ---- core renderer (reusable ImageData per size) ----
     Imaginary axis points UP: +imag is at the top of the canvas. */
  var bufCache = {};
  function renderTo(ctx, W, H, cx, cy, vh, maxIter) {
    var key = W + "x" + H;
    var img = bufCache[key];
    if (!img) { img = ctx.createImageData(W, H); bufCache[key] = img; }
    var data = img.data;
    var aspect = W / H;
    var viewW = vh * aspect;
    var x0 = cx - viewW / 2;
    var LN2 = Math.LN2;
    var p = 0;
    for (var py = 0; py < H; py++) {
      /* py 0 = top = high imaginary; py H-1 = bottom = low imaginary */
      var ci = cy + vh / 2 - (py / H) * vh;
      for (var px = 0; px < W; px++) {
        var cr = x0 + (px / W) * viewW;
        var zr = 0, zi = 0, zr2 = 0, zi2 = 0, iter = 0;
        while (zr2 + zi2 <= 4 && iter < maxIter) {
          zi = 2 * zr * zi + ci;
          zr = zr2 - zi2 + cr;
          zr2 = zr * zr; zi2 = zi * zi;
          iter++;
        }
        if (iter >= maxIter) {
          data[p] = INSIDE[0]; data[p + 1] = INSIDE[1]; data[p + 2] = INSIDE[2];
        } else {
          var logZn = Math.log(zr * zr + zi * zi) / 2;
          var nu = Math.log(logZn / LN2) / LN2;
          var mu = iter + 1 - nu;
          var t = Math.pow(mu / maxIter, GAMMA);
          var c = ramp(t);
          data[p] = c[0]; data[p + 1] = c[1]; data[p + 2] = c[2];
        }
        data[p + 3] = 255;
        p += 4;
      }
    }
    ctx.putImageData(img, 0, 0);
  }

  /* ---- hub painting (full-res static, or low-res upscaled in motion) ---- */
  var off = null, offCtx = null;
  var MOTION_SCALE = 0.35;
  var MAX_DIM = 1700;

  function paint(canvas, ctx, motion) {
    var dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    var cw = canvas.clientWidth || window.innerWidth;
    var ch = canvas.clientHeight || window.innerHeight;
    var W = Math.max(2, Math.round(cw * dpr));
    var H = Math.max(2, Math.round(ch * dpr));
    var longest = Math.max(W, H);
    if (longest > MAX_DIM) { var k = MAX_DIM / longest; W = Math.round(W * k); H = Math.round(H * k); }
    if (canvas.width !== W) canvas.width = W;
    if (canvas.height !== H) canvas.height = H;

    var maxIter = maxIterFor(cam.vh);
    if (motion) maxIter = Math.min(maxIter, 150);

    if (motion && !REDUCED) {
      var mW = Math.max(2, Math.round(W * MOTION_SCALE));
      var mH = Math.max(2, Math.round(H * MOTION_SCALE));
      if (!off) off = document.createElement("canvas");
      if (off.width !== mW || off.height !== mH) { off.width = mW; off.height = mH; offCtx = off.getContext("2d"); }
      renderTo(offCtx, mW, mH, cam.cx, cam.cy, cam.vh, maxIter);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "low";
      ctx.drawImage(off, 0, 0, W, H);
    } else {
      renderTo(ctx, W, H, cam.cx, cam.cy, cam.vh, maxIter);
    }
  }

  function easeInOutCubic(p) {
    return p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
  }
  /* ease-out: fast start, gentle landing — used for the zoom so the frame
     focuses on the target region instead of sitting on the whole map */
  function easeOutCubic(p) { return 1 - Math.pow(1 - p, 3); }

  function fmt(x) { return (x < 0 ? "\u2212" : "+") + Math.abs(x).toFixed(4); }
  function fmtZoom(z) { return (z < 10 ? z.toFixed(1) : String(Math.round(z))) + "\u00d7"; }

  /* ============================================================
     HUB
     ============================================================ */
  function initHub() {
    var canvas = document.getElementById("mandelbrot");
    if (!canvas) return;
    var ctx = canvas.getContext("2d", { alpha: false });

    var roCoord = document.getElementById("ro-coord");
    var roZoom = document.getElementById("ro-zoom");
    function updateReadout() {
      if (roCoord) roCoord.textContent = "re " + fmt(cam.cx) + " \u2002 im " + fmt(cam.cy);
      if (roZoom) roZoom.textContent = fmtZoom(HOME.vh / cam.vh);
    }

    function positionPins() {
      var aspect = window.innerWidth / Math.max(window.innerHeight, 1);
      var viewW = cam.vh * aspect;
      var pins = document.querySelectorAll(".pin");
      for (var i = 0; i < pins.length; i++) {
        var r = regionById(pins[i].getAttribute("data-region"));
        if (!r) continue;
        var px = (r.cx - cam.cx) / viewW + 0.5;
        /* matches the render: +imag up, so high cy sits near the top */
        var py = 0.5 - (r.cy - cam.cy) / cam.vh;
        pins[i].style.left = (px * 100) + "%";
        pins[i].style.top = (py * 100) + "%";
      }
    }

    /* ---- the dive ----
       Idle -> diving -> navigating. A click while diving redirects from the
       current camera; a click while navigating is ignored. No pointerdown
       "skip", so rapid clicks cannot fire a competing navigation. */
    var diveState = "idle";
    var diveRaf = 0;
    function dive(target, href) {
      if (REDUCED) { window.location.href = href; return; }
      if (diveState === "navigating") return;
      diveState = "diving";
      document.body.classList.add("diving");
      var start = { cx: cam.cx, cy: cam.cy, vh: cam.vh };
      var zf = Math.max(start.vh / target.vh, 1);
      var dur = Math.max(1500, Math.min(3200, 1400 + 520 * Math.log10(zf)));
      var t0 = performance.now();
      cancelAnimationFrame(diveRaf);

      function land() {
        if (diveState !== "diving") return;
        diveState = "navigating";
        cancelAnimationFrame(diveRaf);
        document.body.classList.remove("diving");
        cam.cx = target.cx; cam.cy = target.cy; cam.vh = target.vh;
        paint(canvas, ctx, false);
        updateReadout();
        window.location.href = href;
      }
      function frame(now) {
        if (diveState !== "diving") return;
        var pr = Math.min((now - t0) / dur, 1);
        var e = easeInOutCubic(pr);               /* position: smooth pan across the map */
        var ez = pr * pr * pr;                    /* zoom late: stay wide, then focus into the destination */
        cam.cx = start.cx + (target.cx - start.cx) * e;
        cam.cy = start.cy + (target.cy - start.cy) * e;
        cam.vh = start.vh * Math.pow(target.vh / start.vh, ez);
        paint(canvas, ctx, true);
        updateReadout();
        if (pr < 1) { diveRaf = requestAnimationFrame(frame); } else { land(); }
      }
      diveRaf = requestAnimationFrame(frame);
    }

    /* ---- wire up ---- */
    var explore = document.getElementById("explore");
    if (explore) {
      explore.addEventListener("click", function () {
        document.body.classList.add("exploring");
        positionPins();
      });
    }
    var back = document.getElementById("atlas-back");
    if (back) {
      back.addEventListener("click", function () {
        document.body.classList.remove("exploring");
      });
    }
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") document.body.classList.remove("exploring");
    });

    var pins = document.querySelectorAll(".pin");
    for (var i = 0; i < pins.length; i++) {
      (function (pin) {
        pin.addEventListener("click", function (e) {
          e.preventDefault();
          var r = regionById(pin.getAttribute("data-region"));
          if (r) dive(r, pin.getAttribute("href"));
        });
      })(pins[i]);
    }

    var resizeTimer;
    window.addEventListener("resize", function () {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(function () {
        if (diveState === "idle") { paint(canvas, ctx, false); positionPins(); updateReadout(); }
      }, 160);
    });

    paint(canvas, ctx, false);
    positionPins();
    updateReadout();
  }

  /* ============================================================
     REGION PAGE BACKGROUND : the full Mandelbrot plate behind the content
     ============================================================ */
  function initPageBackground() {
    var canvas = document.getElementById("mandelbrot");
    if (!canvas) return;
    var ctx = canvas.getContext("2d", { alpha: false });
    function render() {
      /* always paint the whole set from a fresh home view, computed with the
         current viewport — never a camera baked in before layout existed */
      var hc = homeView();
      if (!isFinite(hc.vh) || hc.vh <= 0) hc = { cx: -0.6, cy: 0, vh: 2.6 };
      cam.cx = hc.cx; cam.cy = hc.cy; cam.vh = hc.vh;
      paint(canvas, ctx, false);
    }
    var timer;
    window.addEventListener("resize", function () {
      window.clearTimeout(timer);
      timer = window.setTimeout(render, 160);
    });
    requestAnimationFrame(render);
    setTimeout(render, 120);
  }

  function boot() {
    if (document.body.classList.contains("hub")) {
      initHub();
    } else {
      initPageBackground();
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();