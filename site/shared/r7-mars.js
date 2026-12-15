"use strict";
/* Design 37, Mars. Perseverance drives its real route through Jezero Crater, as NASA/JPL-Caltech recorded it
   from sol 14 to sol 2,060, sped up, over the real ground (the USGS CTX height map, at 100 m). The rover sees
   the ground within 1 km. The sun crosses the sky about once a minute, so the shadows on the relief sweep
   slowly; it always lights the map from the top, because relief lit from below looks inside out. */
(() => {
  const SEE = 1000, SPEED = 30, DAY = 70, PAUSE = 3; // metres seen; screen px per second; seconds per sol of light; rest at the end of the route
  let J, R, sol, cum, total, rand, view;
  const me = { i: 0, x: 0, y: 0, d: 0, rest: 0, obs: 0 };
  const deg = Math.PI / 180;
  const P = {
    dark: { ink: "#ebdccf", accent: "#ff7442", low: "#1d1511", high: "#4a3628", shadow: "#060403", lit: "#e8b98f", gain: 4, shade: 0.85, light: 0.75, remembered: 0.95, imagined: 0.35, nearLine: 0.2, farLine: 0.22 },
    light: { ink: "#2d221c", accent: "#c24a1e", low: "#e2cfbd", high: "#f3e8dc", shadow: "#9b6545", lit: "#fffcf7", gain: 4, shade: 0.7, light: 0.85, remembered: 0.95, imagined: 0.35, nearLine: 0.22, farLine: 0.24 },
  };
  for (const p of Object.values(P)) for (const k of ["ink", "accent", "low", "high", "shadow", "lit"]) p[k] = R7.hex(p[k]);
  const at = (d) => { // the route point at distance d along it, and the index of the point before it
    let lo = 0, hi = cum.length - 1;
    while (hi - lo > 1) { const m = (lo + hi) >> 1; if (cum[m] <= d) lo = m; else hi = m; }
    const f = (d - cum[lo]) / Math.max(1e-6, cum[hi] - cum[lo]);
    return [R[2 * lo] + (R[2 * hi] - R[2 * lo]) * f, R[2 * lo + 1] + (R[2 * hi + 1] - R[2 * lo + 1]) * f, lo];
  };
  // the route driven so far, from point a, with opacity alpha
  function track(g, v, p, a, alpha) {
    if (me.i - a < 1) return;
    g.beginPath();
    for (let k = a; k <= me.i; k++) { const [x, y] = v.toScreen(R[2 * k], R[2 * k + 1]); k === a ? g.moveTo(x, y) : g.lineTo(x, y); }
    g.lineTo(...v.toScreen(me.x, me.y));
    g.strokeStyle = R7.rgba(p.accent, alpha);
    g.lineWidth = 1.2;
    g.stroke();
  }
  const d = {
    seed: 37,
    rate: 90,
    bounds: [-10000, -8000, 12000, 8000],
    crowd: 400,
    keep: 0.03,
    net: { coarse: 1600, fine: 100, levels: 5, feats: 2, hidden: 32, lr: 0.01, decay: 0.002 },
    output: "the height of the ground",
    exaggeration: 4,
    prewalk: 35,
    surprise: 0.2,
    spec: "the world is the real ground of Jezero Crater on Mars, from the USGS height map at 100 m. the rover drives NASA's record of Perseverance's route, sped up, and sees the ground within 1 km.",
    credit: "Route: NASA/JPL-Caltech. Height map: USGS Astrogeology, Mars 2020 CTX DTM mosaic.",
    async load() {
      J = await R7.load("jezero");
      R = J.a.route; sol = J.a.sol;
      cum = new Float64Array(sol.length);
      for (let k = 1; k < sol.length; k++) cum[k] = cum[k - 1] + Math.hypot(R[2 * k] - R[2 * k - 2], R[2 * k + 1] - R[2 * k - 1]);
      total = cum[cum.length - 1];
      d.range = [J.lo, J.hi];
      d.levels = [];
      for (let z = Math.ceil(J.lo / 50) * 50; z <= J.hi; z += 50) d.levels.push(z);
      d.major = (z) => z % 250 === 0;
    },
    truth: (x, y) => J.at(x, y),
    // the route is 13.9 x 4.7 km around (0, 0); on a tall screen it turns a quarter so it runs top to bottom
    fit(w, h) {
      const tall = h > 1.1 * w, L = tall ? h : w, S = tall ? w : h;
      return { mpp: Math.max(14000 / (0.86 * L), 4800 / (0.55 * S)), rot: tall ? Math.PI / 2 : 0, cx: 0, cy: 0 };
    },
    resize(v) { view = v; },
    start(v, r) { view = v; rand = r; me.d = 0; me.rest = 0; },
    step(dt, observe) {
      if (me.rest > 0) { // parked at the end of the route; then it starts again from the landing site
        me.rest -= dt;
        if (me.rest <= 0) me.d = 0;
        return;
      }
      me.d += SPEED * view.mpp * dt;
      if (me.d >= total) { me.d = total; me.rest = PAUSE; }
      [me.x, me.y, me.i] = at(me.d);
      for (me.obs += dt * R7.config.rate; me.obs >= 1; me.obs--) {
        const r = SEE * Math.sqrt(rand()), a = rand() * 6.283;
        observe(me.x + r * Math.cos(a), me.y + r * Math.sin(a));
      }
    },
    light(t) {
      const f = (t % DAY) / DAY;
      return { az: (70 - 140 * f) * deg, el: (12 + 36 * Math.sin(Math.PI * f)) * deg, dim: 0.72 + 0.28 * R7.smooth(Math.min(f, 1 - f) * 8) };
    },
    palette: (theme) => P[theme],
    underlay: (g, v, t, p) => track(g, v, p, 0, 0.2), // this drive so far, faintly
    overlay(g, v, t, p) {
      track(g, v, p, Math.max(0, me.i - 120), 0.55); // the last 2.4 km, clearly
      const [x, y] = v.toScreen(me.x, me.y), r = SEE / v.mpp;
      const glow = g.createRadialGradient(x, y, 0, x, y, r);
      glow.addColorStop(0, R7.rgba(p.accent, 0.12));
      glow.addColorStop(1, R7.rgba(p.accent, 0));
      g.fillStyle = glow;
      g.beginPath(); g.arc(x, y, r, 0, 6.283); g.fill();
      g.fillStyle = R7.rgba(p.accent, me.rest > 0 ? 0.6 : 1);
      g.beginPath(); g.arc(x, y, 3.2, 0, 6.283); g.fill();
    },
    status: () => `Perseverance, sol ${sol[me.i].toLocaleString("en-US")}, ${(me.d / 1000).toFixed(1)} km driven`,
  };
  R7.design(d);
})();
