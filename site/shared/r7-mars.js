"use strict";
/* Design 37, Mars. Perseverance drives its real route through Jezero Crater, as NASA/JPL-Caltech recorded it
   from sol 14 to sol 2,060, sped up, over the real ground (the USGS CTX height map, at 100 m). The rover sees
   the ground within 1 km. Where NASA's record ends, it drives on by itself, for as long as the page is open: each
   time toward the nearby spot the network knows least, a place it never saw or has forgotten, and across the map
   only when everything near it is known. It steers by finer real ground, the USGS HiRISE height map averaged to
   20 m (the CTX map fills where HiRISE has no data), and drives like the real rover would: along the gentler way,
   never onto ground steeper than 20 degrees on that map (NASA's own route there never passes 21), slower uphill,
   and it stops to turn in place for sharp turns. The sun crosses the sky about once a minute, so the shadows on
   the relief sweep slowly; it always lights the map from the top, because relief lit from below looks inside out. */
(() => {
  const SEE = 1000, SPEED = 30, DAY = 70, TURN = 2.5, ARC = 20, TRAIL = 1500, NEAR = 4000, STEEP = Math.tan((20 * Math.PI) / 180), GIVEUP = 20, EASY = 6; // metres seen; screen px per second; seconds per sol of light; radians per second it can turn on its own; the tightest bend while driving, in metres of radius, since it drives far faster than turning in seconds allows; trail points kept (30 km, one every 20 m like NASA's route); metres it looks around for its next goal; the steepest ground it drives on, as a gradient; seconds before it gives up on a goal it cannot reach; how much it prefers gentle ground to the straight line, as a planner on the real rover weighs slope
  let J, R, sol, cum, total, rand, view, box;
  const me = { i: 0, x: 0, y: 0, d: 0, obs: 0 };
  // after NASA's route: heading, distance driven on its own, the goal, seconds since it was picked, and the trail (a point every 20 m)
  let free = null, trail = [];
  // the ground it steers by on its own: the USGS HiRISE height map, averaged to 20 m, fetched when NASA's record ends
  let G = null, fetching = false;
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
  // a line through points a..b of get(k) => [x, y], then the rover, with opacity alpha
  function line(g, v, p, get, a, b, alpha) {
    if (b - a < 1) return;
    g.beginPath();
    for (let k = a; k <= b; k++) { const [x, y] = v.toScreen(...get(k)); k === a ? g.moveTo(x, y) : g.lineTo(x, y); }
    if (get !== routeAt || !free) g.lineTo(...v.toScreen(me.x, me.y));
    g.strokeStyle = R7.rgba(p.accent, alpha);
    g.lineWidth = 1.2;
    g.stroke();
  }
  const routeAt = (k) => [R[2 * k], R[2 * k + 1]], trailAt = (k) => trail[k];
  // the next goal, like a frontier explorer: of 160 random spots within NEAR metres, the one the network knows least,
  // nearer ones ahead. Only when everything near is known does it pick from the whole screen, so it crosses the map
  // on purpose, toward the biggest gap, instead of wandering.
  function goal() {
    const pick = (spot, reach) => {
      let best = -Infinity;
      for (let q = 0; q < 160; q++) {
        const [x, y] = spot();
        if (x < box[0] || x > box[2] || y < box[1] || y > box[3] || grade(x, y) > STEEP) continue;
        const s = 1 - R7.known(x, y) - (0.6 * Math.hypot(x - me.x, y - me.y)) / reach;
        if (s > best) { best = s; free.gx = x; free.gy = y; }
      }
      return best;
    };
    const near = () => { const r = NEAR * Math.sqrt(rand()), a = rand() * 6.283; return [me.x + r * Math.cos(a), me.y + r * Math.sin(a)]; };
    if (pick(near, NEAR) < 0.15) pick(() => view.toWorld(view.w * (0.05 + 0.9 * rand()), view.h * (0.05 + 0.9 * rand())), Math.hypot(view.w, view.h) * view.mpp);
    free.t = 0;
  }
  // the steepness of the ground at (x, y), as a gradient: how far it tilts the rover, whichever way it faces
  const grade = (x, y) => { const c = G.head.cell; return Math.hypot(G.at(x + c, y) - G.at(x - c, y), G.at(x, y + c) - G.at(x, y - c)) / (2 * c); };
  // the slope of the ground every 20 m ahead along heading h, up to 300 m: one cell of the steering map apart
  const LOOK = Array.from({ length: 15 }, (_, k) => 20 * (k + 1));
  const slopes = (h) => LOOK.map((m) => grade(me.x + m * Math.cos(h), me.y + m * Math.sin(h)));
  const ahead = (h) => Math.max(...slopes(h)); // the steepest of them
  // steer like a rover's path planner: of 24 headings, never one whose next 300 m passes STEEP, and of the rest the
  // cheapest, where a heading costs its angle off the goal, its turn from where the rover faces now, and EASY times
  // the mean slope ahead, so on the real ground it bends along the gentler way instead of driving dead straight.
  // It turns at most TURN radians a second or a bend of ARC metres radius, whichever is more, and in place when
  // the turn is sharp. Pick a new goal once it is close, once the network already knows it from what the rover saw
  // on the way, or after GIVEUP seconds without reaching it.
  function drive(dt, metres) {
    const want = Math.atan2(free.gy - me.y, free.gx - me.x);
    let go = null, cheapest = Infinity, gentlest = Infinity;
    for (let k = 0; k < 24; k++) {
      const h = want + k * 15 * deg, g = slopes(h), top = Math.max(...g);
      if (top < gentlest) { gentlest = top; free.out = h; }
      if (top > STEEP) continue;
      const cost = 1 - Math.cos(h - want) + 0.5 * (1 - Math.cos(h - free.h)) + (EASY * g.reduce((t, x) => t + x, 0)) / g.length / STEEP;
      if (cost < cheapest) { cheapest = cost; go = h; }
    }
    if (go === null) go = free.out; // steep all round: the gentlest way out
    const off = Math.atan2(Math.sin(go - free.h), Math.cos(go - free.h));
    const most = Math.max(TURN * dt, metres / ARC);
    free.h += Math.max(-most, Math.min(most, off));
    const climb = (G.at(me.x + 100 * Math.cos(free.h), me.y + 100 * Math.sin(free.h)) - G.at(me.x, me.y)) / 100;
    const steady = Math.abs(off) <= 45 * deg && (ahead(free.h) <= STEEP || go === free.out);
    metres *= steady ? 1 - 0.6 * Math.min(1, Math.max(0, climb) / STEEP) : 0; // slower uphill; stop to turn in place
    me.x += metres * Math.cos(free.h);
    me.y += metres * Math.sin(free.h);
    free.d += metres;
    free.t += dt;
    const [tx, ty] = trail[trail.length - 1];
    if (Math.hypot(me.x - tx, me.y - ty) >= 20) { trail.push([me.x, me.y]); if (trail.length > TRAIL) trail.shift(); }
    if (Math.hypot(free.gx - me.x, free.gy - me.y) < SEE / 2 || (free.t > 3 && R7.known(free.gx, free.gy) > 0.9) || free.t > GIVEUP) goal();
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
    spec: "the world is the real ground of Jezero Crater on Mars, from the USGS height maps (the network learns them at 100 m). the rover drives NASA's record of Perseverance's route, sped up, and sees the ground within 1 km. where the record ends, it drives on by itself, each time toward the spot on screen the network knows least, steering by the HiRISE heights at 20 m.",
    credit: "Route: NASA/JPL-Caltech. Height maps: USGS Astrogeology, Mars 2020 CTX and HiRISE DTM mosaics.",
    async load() {
      J = await R7.load("jezero");
      R = J.a.route; sol = J.a.sol;
      cum = new Float64Array(sol.length);
      for (let k = 1; k < sol.length; k++) cum[k] = cum[k - 1] + Math.hypot(R[2 * k] - R[2 * k - 2], R[2 * k + 1] - R[2 * k - 1]);
      total = cum[cum.length - 1];
      const { x0, y0, w, h, cell } = J.head;
      box = [x0, y0, x0 + (w - 1) * cell, y0 + (h - 1) * cell];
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
    start(v, r) { view = v; rand = r; me.d = 0; },
    step(dt, observe) {
      const metres = SPEED * view.mpp * dt;
      if (free) drive(dt, metres);
      else if (me.d + metres < total) [me.x, me.y, me.i] = at((me.d += metres));
      else if (!G) { // the end of NASA's record: it waits there until the finer ground has arrived
        if (!fetching) { fetching = true; R7.load("jezero-drive").then((g) => (G = g)); }
        [me.x, me.y, me.i] = at((me.d = total));
      } else { // from here on it drives by itself
        const n = sol.length - 1;
        free = { h: Math.atan2(R[2 * n + 1] - R[2 * n - 1], R[2 * n] - R[2 * n - 2]), d: 0, gx: me.x, gy: me.y, t: 0 };
        trail = [[me.x, me.y]];
        goal();
      }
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
    underlay(g, v, t, p) { // the drive so far, faintly
      line(g, v, p, routeAt, 0, me.i, 0.2);
      if (free) line(g, v, p, trailAt, 0, trail.length - 1, 0.2);
    },
    overlay(g, v, t, p) {
      if (!free) line(g, v, p, routeAt, Math.max(0, me.i - 120), me.i, 0.55); // the last 2.4 km, clearly
      else {
        line(g, v, p, trailAt, Math.max(0, trail.length - 120), trail.length - 1, 0.55);
        const [gx, gy] = v.toScreen(free.gx, free.gy); // where it is heading: a small ring
        g.strokeStyle = R7.rgba(p.accent, 0.35);
        g.lineWidth = 1;
        g.beginPath(); g.arc(gx, gy, 4, 0, 6.283); g.stroke();
      }
      const [x, y] = v.toScreen(me.x, me.y), r = SEE / v.mpp;
      const glow = g.createRadialGradient(x, y, 0, x, y, r);
      glow.addColorStop(0, R7.rgba(p.accent, 0.12));
      glow.addColorStop(1, R7.rgba(p.accent, 0));
      g.fillStyle = glow;
      g.beginPath(); g.arc(x, y, r, 0, 6.283); g.fill();
      g.fillStyle = R7.rgba(p.accent, 1);
      g.beginPath(); g.arc(x, y, 3.2, 0, 6.283); g.fill();
    },
    status: () => (free ? `on its own, ${(free.d / 1000).toFixed(1)} km past NASA's route` : `Perseverance, sol ${sol[me.i].toLocaleString("en-US")}, ${(me.d / 1000).toFixed(1)} km driven`),
  };
  R7.design(d);
})();
