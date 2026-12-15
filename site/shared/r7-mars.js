"use strict";
/* Design 37, Mars. Perseverance drives its real route through Jezero Crater, as NASA/JPL-Caltech recorded it
   from sol 14 to sol 2,060, sped up, over the real ground (the USGS CTX height map, at 100 m). The rover sees
   the ground within 1 km. Where NASA's record ends, it drives on by itself, for as long as the page is open: each
   time toward the nearby spot the network knows least, a place it never saw or has forgotten, and across the map
   only when everything near it is known. It steers by finer real ground, the USGS HiRISE height map averaged to
   20 m (the CTX map fills where HiRISE has no data), and drives like the real rover would: it plans a route to
   each goal that takes the gentler way and never crosses ground steeper than 20 degrees on that map (NASA's own
   route there never passes 21), then follows it, slower uphill, stopping to turn in place for sharp turns. The sun
   crosses the sky about once a minute, so the shadows on the relief sweep slowly; it always lights the map from the
   top, because relief lit from below looks inside out. */
(() => {
  const SEE = 1000, SPEED = 30, DAY = 70, TURN = 2.5, ARC = 20, LEAD = 40, PAD = 1000, WEIGHT = 1.5, TRIES = 6, SEARCH = 20000, TRAIL = 1500, NEAR = 4000, STEEP = Math.tan((20 * Math.PI) / 180), GIVEUP = 20, EASY = 6; // metres seen; screen px per second; seconds per sol of light; radians per second it can turn on its own; the tightest bend while driving, in metres of radius, since it drives far faster than turning in seconds allows; how far along its route it aims, in metres; how far around the start and goal the route may stray, in metres; how much the planner trusts its distance estimate (1 finds the cheapest route, more settles faster); how many goals it tries before it gives up for this frame; how many cells one search may settle; trail points kept (30 km, one every 20 m like NASA's route); metres it looks around for its next goal; the steepest ground it drives on, as a gradient; seconds before it picks a new goal anyway; how much a route prefers gentle ground to the shortest way
  let J, R, sol, cum, total, pace, rand, view, box; // pace: sols per metre over NASA's whole record
  const me = { i: 0, x: 0, y: 0, d: 0, obs: 0 };
  // after NASA's route: heading, distance driven on its own, the goal, seconds since it was picked, its route and the
  // point it is heading for on it, and the trail (a point every 20 m)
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
  // the slope of every cell of the steering map, as a gradient, worked out once when it arrives
  let slope = null, cost = null, from = null, heap = null, key = null;
  function prepare(g) {
    const { w, h, cell } = g.head, z = g.z;
    slope = new Float32Array(w * h);
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
      const l = z[j * w + Math.max(0, i - 1)], r = z[j * w + Math.min(w - 1, i + 1)], u = z[Math.max(0, j - 1) * w + i], dn = z[Math.min(h - 1, j + 1) * w + i];
      slope[j * w + i] = Math.hypot(r - l, dn - u) / (2 * cell);
    }
    cost = new Float32Array(w * h); from = new Int32Array(w * h); heap = new Int32Array(8 * SEARCH + 9); key = new Float32Array(8 * SEARCH + 9); G = g; // each settled cell pushes at most 8
  }
  const cellOf = (x, y) => { const { w, h, cell, x0, y0 } = G.head; return Math.min(h - 1, Math.max(0, Math.round((y - y0) / cell))) * w + Math.min(w - 1, Math.max(0, Math.round((x - x0) / cell))); };
  const pointOf = (c) => { const { w, cell, x0, y0 } = G.head; return [x0 + (c % w) * cell, y0 + Math.floor(c / w) * cell]; };
  // a route to (gx, gy) on the steering map, the way a rover's route planner finds one: the cheapest path over cells
  // no steeper than STEEP, where each step costs its length times 1 + EASY times its slope as a share of STEEP, so
  // it takes the gentler way when that is not much longer. A* search, its distance estimate weighted by WEIGHT so
  // it settles fast, kept within PAD metres around the start and the goal, and giving up after SEARCH cells, so a
  // goal it cannot reach costs little. Returns the route's points, or null when it finds no such path.
  function plan(gx, gy) {
    const { w, h, cell } = G.head, s = cellOf(me.x, me.y), t = cellOf(gx, gy);
    if (slope[t] > STEEP) return null;
    const pad = Math.round(PAD / cell), si = s % w, sj = (s / w) | 0, ti = t % w, tj = (t / w) | 0;
    const i0 = Math.max(0, Math.min(si, ti) - pad), i1 = Math.min(w - 1, Math.max(si, ti) + pad), j0 = Math.max(0, Math.min(sj, tj) - pad), j1 = Math.min(h - 1, Math.max(sj, tj) + pad);
    for (let j = j0; j <= j1; j++) cost.fill(Infinity, j * w + i0, j * w + i1 + 1);
    const est = (c) => WEIGHT * cell * Math.hypot((c % w) - ti, ((c / w) | 0) - tj);
    let n = 0, looked = 0; // the heap holds cells with their estimated total cost; a cell is pushed again when it gets cheaper
    const push = (c, k) => { let q = n++; while (q > 0) { const up = (q - 1) >> 1; if (key[up] <= k) break; heap[q] = heap[up]; key[q] = key[up]; q = up; } heap[q] = c; key[q] = k; };
    let popped = 0; // the key of the cell pop() returned
    const pop = () => { const top = heap[0]; popped = key[0]; const last = heap[--n], k = key[n]; let q = 0; for (;;) { let c = 2 * q + 1; if (c >= n) break; if (c + 1 < n && key[c + 1] < key[c]) c++; if (key[c] >= k) break; heap[q] = heap[c]; key[q] = key[c]; q = c; } heap[q] = last; key[q] = k; return top; };
    cost[s] = 0; from[s] = -1; push(s, est(s));
    while (n > 0) {
      const c = pop();
      if (popped > cost[c] + est(c) + 1e-3) continue; // an old entry: the cell was pushed again, cheaper
      if (c === t || ++looked > SEARCH) break;
      const ci = c % w, cj = (c / w) | 0;
      for (let dj = -1; dj <= 1; dj++) for (let di = -1; di <= 1; di++) {
        const i = ci + di, j = cj + dj;
        if ((!di && !dj) || i < i0 || i > i1 || j < j0 || j > j1) continue;
        const e = j * w + i;
        if (slope[e] > STEEP) continue;
        const k = cost[c] + cell * (di && dj ? Math.SQRT2 : 1) * (1 + (EASY * (slope[c] + slope[e])) / 2 / STEEP);
        if (k < cost[e]) { cost[e] = k; from[e] = c; push(e, k + est(e)); }
      }
    }
    if (cost[t] === Infinity) return null; // not reached, within the box or the SEARCH budget
    const path = [];
    for (let c = t; c !== -1; c = from[c]) path.push(pointOf(c));
    return path.reverse();
  }
  // the next goal, like a frontier explorer: of 160 random spots within NEAR metres, the one the network knows least,
  // nearer ones ahead, among those the planner finds a route to. Only when everything near is known does it pick from
  // the whole screen, so it crosses the map on purpose, toward the biggest gap, instead of wandering.
  function goal() {
    const pick = (spot, reach) => {
      const c = [];
      for (let q = 0; q < 160; q++) {
        const [x, y] = spot();
        if (x < box[0] || x > box[2] || y < box[1] || y > box[3] || slope[cellOf(x, y)] > STEEP) continue;
        c.push([1 - R7.known(x, y) - (0.6 * Math.hypot(x - me.x, y - me.y)) / reach, x, y]);
      }
      c.sort((p, q) => q[0] - p[0]);
      for (const [s, x, y] of c.slice(0, TRIES)) {
        const path = plan(x, y);
        if (path) { free.gx = x; free.gy = y; free.path = path; free.k = 0; return s; }
      }
      return -Infinity;
    };
    const near = () => { const r = NEAR * Math.sqrt(rand()), a = rand() * 6.283; return [me.x + r * Math.cos(a), me.y + r * Math.sin(a)]; };
    if (pick(near, NEAR) < 0.15) pick(() => view.toWorld(view.w * (0.05 + 0.9 * rand()), view.h * (0.05 + 0.9 * rand())), Math.hypot(view.w, view.h) * view.mpp);
    free.t = 0; // with no route found it keeps the one it had, or stands still, and tries again next frame
  }
  // follow the route: steer toward the point LEAD metres along it, turning at most TURN radians a second or a bend
  // of ARC metres radius, whichever is more, and in place when the turn is sharp. Slower uphill. Pick a new goal at
  // the end of the route, once the network already knows the goal from what the rover saw on the way, or after
  // GIVEUP seconds.
  function drive(dt, metres) {
    const path = free.path;
    if (path) while (free.k < path.length - 1 && Math.hypot(path[free.k][0] - me.x, path[free.k][1] - me.y) < LEAD) free.k++;
    const [tx, ty] = path ? path[free.k] : [me.x, me.y], left = Math.hypot(tx - me.x, ty - me.y);
    const go = Math.atan2(ty - me.y, tx - me.x), off = Math.atan2(Math.sin(go - free.h), Math.cos(go - free.h));
    const most = Math.max(TURN * dt, metres / ARC);
    if (left > 1) free.h += Math.max(-most, Math.min(most, off));
    const climb = (G.at(me.x + 100 * Math.cos(free.h), me.y + 100 * Math.sin(free.h)) - G.at(me.x, me.y)) / 100;
    metres = Math.min(left, metres * (Math.abs(off) <= 45 * deg ? 1 - 0.6 * Math.min(1, Math.max(0, climb) / STEEP) : 0)); // stop to turn in place
    me.x += metres * Math.cos(free.h);
    me.y += metres * Math.sin(free.h);
    free.d += metres;
    free.t += dt;
    const [lx, ly] = trail[trail.length - 1];
    if (Math.hypot(me.x - lx, me.y - ly) >= 20) { trail.push([me.x, me.y]); if (trail.length > TRAIL) trail.shift(); }
    const end = !path || (free.k === path.length - 1 && left < LEAD);
    if (end || (free.t > 3 && R7.known(free.gx, free.gy) > 0.9) || free.t > GIVEUP) goal();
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
    spec: "the world is the real ground of Jezero Crater on Mars, from the USGS height maps (the network learns them at 100 m). the rover drives NASA's record of Perseverance's route, sped up, and sees the ground within 1 km. where the record ends, it drives on by itself, each time toward the spot on screen the network knows least, planning its route on the HiRISE heights at 20 m.",
    credit: "Route: NASA/JPL-Caltech. Height maps: USGS Astrogeology, Mars 2020 CTX and HiRISE DTM mosaics.",
    async load() {
      J = await R7.load("jezero");
      R = J.a.route; sol = J.a.sol;
      cum = new Float64Array(sol.length);
      for (let k = 1; k < sol.length; k++) cum[k] = cum[k - 1] + Math.hypot(R[2 * k] - R[2 * k - 2], R[2 * k + 1] - R[2 * k - 1]);
      total = cum[cum.length - 1];
      pace = (sol[sol.length - 1] - sol[0]) / total;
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
        if (!fetching) { fetching = true; R7.load("jezero-drive").then(prepare); }
        [me.x, me.y, me.i] = at((me.d = total));
      } else { // from here on it drives by itself
        const n = sol.length - 1;
        free = { h: Math.atan2(R[2 * n + 1] - R[2 * n - 1], R[2 * n] - R[2 * n - 2]), d: 0, gx: me.x, gy: me.y, t: 0, path: null, k: 0 };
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
    // on its own, the sols go on at NASA's average pace over the record, so the count keeps the speed it had
    status: () => (free ? `on its own, sol ${Math.round(sol[sol.length - 1] + free.d * pace).toLocaleString("en-US")}, ${(free.d / 1000).toFixed(1)} km past NASA's route` : `Perseverance, sol ${sol[me.i].toLocaleString("en-US")}, ${(me.d / 1000).toFixed(1)} km driven`),
  };
  R7.design(d);
})();
