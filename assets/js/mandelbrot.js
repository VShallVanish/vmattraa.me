/* ============================================================
   vmattraa.me: live Mandelbrot hero (Neo-City neon)
   Renders ONE high-quality frame of a seahorse-valley region with a
   neon iteration ramp. The ambient drift is a CSS transform on the
   canvas (style.css @keyframes heroDrift), so this script renders once
   on load and again on resize only. Reduced-motion users get a static
   frame (the CSS drift is disabled there too).
   ============================================================ */
(function () {
  "use strict";

  var canvas = document.getElementById("mandelbrot");
  if (!canvas || !canvas.getContext) return;
  var ctx = canvas.getContext("2d", { alpha: false });

  /* --- region: seahorse valley (intricate filaments) --- */
  var CENTER_X = -0.743643887037151;
  var CENTER_Y = 0.13182590420533;
  var VIEW_H = 0.0055;   /* complex-plane height of the view */
  var MAX_ITER = 110;

  /* --- neon ramp: dark -> violet -> magenta -> cyan -> white-hot --- */
  var STOPS = [
    [0.00,  10,  14,  26],
    [0.30,  76,  40, 160],
    [0.55, 255,  46, 136],
    [0.78,   0, 229, 255],
    [1.00, 210, 250, 255]
  ];
  function ramp(t) {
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
    var last = STOPS[STOPS.length - 1];
    return [last[1], last[2], last[3]];
  }

  function render() {
    var cw = canvas.clientWidth || window.innerWidth;
    var ch = canvas.clientHeight || window.innerHeight;
    var dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    var W = Math.round(cw * dpr), H = Math.round(ch * dpr);

    /* cap the backing store so first paint stays fast on big screens */
    var maxDim = 1600;
    var longest = Math.max(W, H);
    if (longest > maxDim) {
      var k = maxDim / longest;
      W = Math.round(W * k);
      H = Math.round(H * k);
    }
    if (canvas.width !== W) canvas.width = W;
    if (canvas.height !== H) canvas.height = H;

    var img = ctx.createImageData(W, H);
    var data = img.data;
    var aspect = W / H;
    var viewW = VIEW_H * aspect;
    var x0 = CENTER_X - viewW / 2;
    var y0 = CENTER_Y - VIEW_H / 2;

    for (var py = 0; py < H; py++) {
      var ci = y0 + (py / H) * VIEW_H;
      var row = py * W * 4;
      for (var px = 0; px < W; px++) {
        var cr = x0 + (px / W) * viewW;
        var zr = 0, zi = 0, zr2 = 0, zi2 = 0, iter = 0;
        while (zr2 + zi2 <= 4 && iter < MAX_ITER) {
          zi = 2 * zr * zi + ci;
          zr = zr2 - zi2 + cr;
          zr2 = zr * zr;
          zi2 = zi * zi;
          iter++;
        }
        var idx = row + px * 4;
        if (iter >= MAX_ITER) {
          data[idx] = 8; data[idx + 1] = 11; data[idx + 2] = 18; /* inside the set */
        } else {
          var t = Math.pow(iter / MAX_ITER, 0.62); /* gamma for richer midtones */
          var c = ramp(t);
          data[idx] = c[0]; data[idx + 1] = c[1]; data[idx + 2] = c[2];
        }
        data[idx + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
  }

  render();

  var resizeTimer;
  window.addEventListener("resize", function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(render, 200);
  });
})();