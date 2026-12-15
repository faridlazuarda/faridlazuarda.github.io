"use strict";
/* Round 7 background engine. It runs in a Web Worker and draws on two canvases the page hands over: the map,
   repainted about ten times a second, and the explorer on top, about thirty times a second. The page's own
   thread does no work for the background, so scrolling and reading never wait on it.

   One live run, built on one idea: an explorer in a world nobody has shown it, over a long route.
   - A world model. A small neural network trains, right now, to predict the world from what the explorer has
     seen: the height of the ground, or whether there is rock. The map shows what it believes.
   - Checked against reality. Before each observation is stored, the network's guess for that place is compared
     with what the explorer actually saw. A large miss is drawn as a ring: a surprise.
   - A memory under a budget. The network trains only on a memory of at most `cap` observations, one token each.
     When the memory is full, the oldest goes first, but the important ones do not go: that is the permanent
     memory. The memory is re-read all the time, and an observation is important while it is the last one the
     memory holds of its spot, or while the network still gets it wrong. If even the important ones fill the
     budget, the one the network knows best goes. With policy "oldest", the oldest simply goes.
   A design module (r7-<name>.js) brings the world, the explorer and the look, and calls R7.design(). */

const R7 = (self.R7 = {});
const BATCH = 16, MAXMEM = 8192, WARM_S = 1.5, REFRESH = 96;
const TRAIN = 0.06, EVAL = 0.04, WARM_TRAIN = 0.4; // shares of wall time the worker spends training and drawing new maps
const MORPH = 1.1, PAINT_MS = 95, FG_MS = 33, STATS_MS = 500, FADE_S = 0.5, REREAD = 4; // REREAD: times a second each memory is re-read
const PHONE = 600, EASE = 2; // below PHONE css px wide, the training, new maps and painting all run EASE times less, to save the battery
R7.config = { batch: BATCH, rate: 30 };

/* ---------- helpers ---------- */
const rng = (seed = 1) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const gauss = (r) => Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(2 * Math.PI * r());
const smooth = (v) => (v <= 0 ? 0 : v >= 1 ? 1 : v * v * (3 - 2 * v));
const hex = (h) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
const rgba = (c, a) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;
const fmt = (v) => Math.round(v).toLocaleString("en-US");
Object.assign(R7, { rng, gauss, smooth, hex, rgba });

/* ---------- the network: grids of learned features at several scales, then one tanh layer ----------
   The design of Instant-NGP (Müller et al., 2022), without the hashing. At each scale, the features stored at the
   four grid corners around (x, y) are blended by distance; the blends of all scales go into one tanh layer, and
   out comes one number. Almost all weights are grid features, and a training step changes only those near its
   samples, so it learns local detail fast. Weight decay on the grids makes places that are no longer trained
   fade slowly back to the average. */
function Field({ bounds: [x0, y0, x1, y1], coarse, fine, levels = 6, feats = 2, hidden = 32, lr = 0.01, decay = 0, seed = 1 }) {
  const rand = rng(seed), L = levels, F = feats, Z = L * F, H = hidden, B1 = 0.9, B2 = 0.99, EPS = 1e-10;
  const lv = [];
  let nT = 0;
  for (let l = 0; l < L; l++) {
    const c = coarse * (fine / coarse) ** (l / (L - 1)), nx = Math.ceil((x1 - x0) / c) + 1, ny = Math.ceil((y1 - y0) / c) + 1;
    lv.push({ c, nx, ny, o: nT });
    nT += nx * ny * F;
  }
  const W1 = nT, b1 = W1 + H * Z, W2 = b1 + H, b2 = W2 + H, n = b2 + 1;
  const P = new Float32Array(n), G = new Float32Array(n), M = new Float32Array(n), V = new Float32Array(n);
  for (let i = 0; i < nT; i++) P[i] = (2 * rand() - 1) * 1e-4;
  for (let i = 0; i < H * Z; i++) P[W1 + i] = gauss(rand) / Math.sqrt(Z);
  for (let i = 0; i < H; i++) P[W2 + i] = gauss(rand) / Math.sqrt(H);
  const z = new Float64Array(Z), h = new Float64Array(H), dz = new Float64Array(Z), ci = new Int32Array(4 * L), cw = new Float64Array(4 * L);
  const mark = new Int32Array(nT / F), touched = new Int32Array(4 * L * BATCH);
  let steps = 0;
  const encode = (x, y) => {
    for (let l = 0; l < L; l++) {
      const { c, nx, ny, o } = lv[l];
      let gx = (x - x0) / c, gy = (y - y0) / c;
      gx = gx < 0 ? 0 : gx > nx - 1.001 ? nx - 1.001 : gx;
      gy = gy < 0 ? 0 : gy > ny - 1.001 ? ny - 1.001 : gy;
      const i = gx | 0, j = gy | 0, u = gx - i, v = gy - j, k = o + (j * nx + i) * F, q = 4 * l;
      ci[q] = k; ci[q + 1] = k + F; ci[q + 2] = k + nx * F; ci[q + 3] = k + nx * F + F;
      cw[q] = (1 - u) * (1 - v); cw[q + 1] = u * (1 - v); cw[q + 2] = (1 - u) * v; cw[q + 3] = u * v;
      for (let f = 0; f < F; f++) z[l * F + f] = P[ci[q] + f] * cw[q] + P[ci[q + 1] + f] * cw[q + 1] + P[ci[q + 2] + f] * cw[q + 2] + P[ci[q + 3] + f] * cw[q + 3];
    }
  };
  const head = () => {
    let y = P[b2];
    for (let i = 0; i < H; i++) {
      let s = P[b1 + i];
      for (let k = 0, r = W1 + i * Z; k < Z; k++) s += P[r + k] * z[k];
      h[i] = Math.tanh(s);
      y += P[W2 + i] * h[i];
    }
    return y;
  };
  const forward = (x, y) => { encode(x, y); return head(); };
  // how much the finer half of the grids holds at the last point looked up: about 0 where it has never learned
  // anything, or where weight decay has wiped it out again. The coarse grids are left out: they reach far past
  // what the explorer has seen, in large squares.
  const fine0 = (L >> 1) * F;
  const strength = () => { let s = 0; for (let k = fine0; k < Z; k++) s += z[k] * z[k]; return Math.sqrt(s); };
  const adam = (i, a) => {
    const g = G[i];
    M[i] = B1 * M[i] + (1 - B1) * g;
    V[i] = B2 * V[i] + (1 - B2) * g * g;
    P[i] -= (a * M[i]) / (Math.sqrt(V[i]) + EPS);
  };
  // one Adam step on the m memories at slots pick[0..m); grid features not near any of them are left alone
  const train = (xs, ys, pick, m) => {
    steps++;
    G.fill(0, nT);
    let nt = 0, loss = 0;
    for (let q = 0; q < m; q++) {
      const s = pick[q];
      encode(xs[2 * s], xs[2 * s + 1]);
      const e = head() - ys[s], g = (2 * e) / m;
      loss += e * e;
      G[b2] += g;
      dz.fill(0);
      for (let i = 0; i < H; i++) {
        G[W2 + i] += g * h[i];
        const d = g * P[W2 + i] * (1 - h[i] * h[i]);
        G[b1 + i] += d;
        for (let k = 0, r = W1 + i * Z; k < Z; k++) { G[r + k] += d * z[k]; dz[k] += d * P[r + k]; }
      }
      for (let c = 0; c < 4 * L; c++) {
        const k = ci[c], w = cw[c], l = c >> 2;
        if (mark[k / F] !== steps) { mark[k / F] = steps; touched[nt++] = k; for (let f = 0; f < F; f++) G[k + f] = 0; }
        for (let f = 0; f < F; f++) G[k + f] += w * dz[l * F + f];
      }
    }
    const a = (lr * Math.sqrt(1 - B2 ** steps)) / (1 - B1 ** steps);
    for (let t = 0; t < nt; t++) for (let f = 0; f < F; f++) adam(touched[t] + f, a);
    for (let i = nT; i < n; i++) adam(i, a);
    return loss / m;
  };
  // decoupled weight decay on the grids, for k steps at once
  const fade = (k) => {
    if (!decay || !k) return;
    const f = (1 - lr * decay) ** k;
    for (let i = 0; i < nT; i++) P[i] *= f;
  };
  return { forward, strength, train, fade, weights: n, levels: lv.map((x) => x.c), feats: F, hidden: H, lr, decay, get steps() { return steps; } };
}

/* ---------- the memory: at most `cap` observations ---------- */
function Memory(max, { bounds: [x0, y0, x1, y1], crowd, keep }) {
  const xs = new Float32Array(2 * max), ys = new Float32Array(max), err = new Float32Array(max), born = new Float64Array(max);
  const cellOf = new Int32Array(max), live = new Int32Array(max), pos = new Int32Array(max), free = [];
  const nx = Math.ceil((x1 - x0) / crowd) + 1, ny = Math.ceil((y1 - y0) / crowd) + 1, count = new Int32Array(nx * ny);
  for (let i = max - 1; i >= 0; i--) free.push(i);
  let size = 0, cap = max, tick = 0, scan = 0, policy = "permanent";
  const important = (s) => count[cellOf[s]] === 1 || err[s] > keep;
  const drop = (s) => {
    count[cellOf[s]]--;
    const p = pos[s], last = live[--size];
    live[p] = last; pos[last] = p;
    free.push(s);
  };
  // the slot to let go: the oldest that is not important; if all are, the one the network knows best
  const victim = () => {
    let best = -1, known = live[0];
    for (let q = 0; q < size; q++) {
      const s = live[q];
      if (err[s] < err[known]) known = s;
      if (policy === "permanent" && important(s)) continue;
      if (best < 0 || born[s] < born[best]) best = s;
    }
    return best >= 0 ? best : known;
  };
  return {
    xs, ys,
    get size() { return size; },
    get cap() { return cap; },
    get policy() { return policy; },
    at: (q) => live[q], // the slot of the q-th live memory, in no particular order
    kept: (s) => policy === "permanent" && important(s),
    add(x, y, v, e) {
      if (size >= cap) drop(victim());
      const s = free.pop();
      xs[2 * s] = x; xs[2 * s + 1] = y; ys[s] = v; err[s] = e; born[s] = tick++;
      const i = Math.min(nx - 1, Math.max(0, Math.floor((x - x0) / crowd))), j = Math.min(ny - 1, Math.max(0, Math.floor((y - y0) / crowd)));
      cellOf[s] = j * nx + i;
      count[cellOf[s]]++;
      live[size] = s; pos[s] = size; size++;
    },
    setCap(c) {
      cap = Math.max(1, Math.min(max, Math.round(c)));
      while (size > cap) drop(victim());
    },
    setPolicy(p) { policy = p; },
    // re-read k memories: how far is the network's guess from each one now?
    refresh(net, k) {
      for (let q = 0; q < k && size; q++) {
        scan = (scan + 1) % size;
        const s = live[scan];
        err[s] = Math.abs(net.forward(xs[2 * s], xs[2 * s + 1]) - ys[s]);
      }
    },
  };
}

/* ---------- data files: b"R7D1", a header, then typed arrays (see tools/build_terrain.py) ---------- */
R7.load = async (name) => {
  const res = await fetch(new URL(`data/${name}.bin`, self.location));
  if (!res.ok) throw new Error(`${name}.bin: HTTP ${res.status}`);
  const buf = await new Response(res.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();
  const u8 = new Uint8Array(buf);
  if (String.fromCharCode(...u8.subarray(0, 4)) !== "R7D1") throw new Error(`${name}.bin is not a round 7 data file`);
  const n = new DataView(buf).getUint32(4, true), head = JSON.parse(new TextDecoder().decode(u8.subarray(8, 8 + n)));
  const T = { int16: Int16Array, uint16: Uint16Array, uint32: Uint32Array, float32: Float32Array };
  let o = 8 + n;
  const a = {};
  for (const [key, type, size] of head.arrays) { const C = T[type]; a[key] = new C(buf.slice(o, o + size * C.BYTES_PER_ELEMENT)); o += size * C.BYTES_PER_ELEMENT; }
  // heights: residuals of a planar predictor, in steps above lo
  const { w, h } = head, r = a.z, q = new Float32Array(w * h);
  for (let i = 0, s = 0; i < w; i++) q[i] = s += r[i];
  for (let j = 1; j < h; j++) {
    const k = j * w;
    q[k] = q[k - w] + r[k];
    for (let i = 1; i < w; i++) q[k + i] = r[k + i] + q[k + i - 1] + q[k + i - w] - q[k + i - w - 1];
  }
  for (let k = 0; k < q.length; k++) q[k] = head.lo + q[k] * head.step;
  // bilinear height at world position (x, y)
  const at = (x, y) => {
    const gx = Math.min(w - 1.001, Math.max(0, (x - head.x0) / head.cell)), gy = Math.min(h - 1.001, Math.max(0, (y - head.y0) / head.cell));
    const i = gx | 0, j = gy | 0, u = gx - i, v = gy - j, k = j * w + i;
    return q[k] * (1 - u) * (1 - v) + q[k + 1] * u * (1 - v) + q[k + w] * (1 - u) * v + q[k + w + 1] * u * v;
  };
  let lo = Infinity, hi = -Infinity;
  for (const v of q) { if (v < lo) lo = v; if (v > hi) hi = v; }
  return { head, a, z: q, at, lo, hi };
};

/* ---------- state ---------- */
let D = null, net, mem, rand, view, ctxMap, ctxFg, low, lowCtx, img;
let theme = "dark", reduced = false, paused = false, ready = false, truthOn = false, ease = 1;
let clock = 0, last = 0, raf = 0, lastPaint = -1e9, lastFg = -1e9, lastStats = 0, busy = 0, busyFrom = 0, busyShare = NaN;
let N = 0, truthGrid, ones, evalBuf, knowBuf, prev, next, cur, covNext, visPrev, visNext, visCur, haloPrev, haloNext, haloCur, seen, evalIdx = 0, maps = 0, morphAt = -1e9, fadeAt = -1e9, nextLog = 4000;
let mid = 0, half = 1, loss = NaN, errMem = NaN, errPast = NaN, errAll = NaN, surprised = 0, fadeSteps = 0, fadedAt = 0;
const pick = new Int32Array(BATCH), surprises = [];

R7.design = (d) => (D = d);
// how well the latest map knows world point (x, y), from 0 (never seen, or forgotten) to 1. A design can steer its
// explorer by it. Off screen counts as known, so nobody steers there.
R7.known = (x, y) => {
  if (!maps) return 0;
  const [sx, sy] = view.toScreen(x, y), i = Math.round(sx / view.cell), j = Math.round(sy / view.cell);
  return i < 0 || j < 0 || i >= view.gw || j >= view.gh ? 1 : visNext[j * view.gw + i];
};

/* ---------- the view: the screen, its grid, and how world positions map onto it ---------- */
function fitView(w, h, dpr) {
  ease = w < PHONE ? EASE : 1;
  const f = D.fit(w, h); // { mpp: metres per css px, rot: radians, cx, cy: world point at the screen centre }
  const c = Math.cos(f.rot), s = Math.sin(f.rot);
  const cell = w < 600 ? 8 : 9, gw = Math.ceil(w / cell) + 1, gh = Math.ceil(h / cell) + 1;
  const toWorld = (sx, sy) => { const dx = (sx - w / 2) * f.mpp, dy = (sy - h / 2) * f.mpp; return [f.cx + dx * c - dy * s, f.cy + dx * s + dy * c]; };
  const toScreen = (x, y) => { const dx = (x - f.cx) / f.mpp, dy = (y - f.cy) / f.mpp; return [w / 2 + dx * c + dy * s, h / 2 - dx * s + dy * c]; };
  view = { w, h, dpr, cell, gw, gh, mpp: f.mpp, rot: f.rot, toWorld, toScreen };
  N = gw * gh;
  truthGrid = new Float32Array(N);
  ones = new Float32Array(N).fill(1);
  for (let j = 0; j < gh; j++) for (let i = 0; i < gw; i++) { const [x, y] = toWorld(i * cell, j * cell); truthGrid[j * gw + i] = D.truth(x, y); }
  evalBuf = new Float32Array(N); knowBuf = new Float32Array(N); prev = new Float32Array(N); next = new Float32Array(N); cur = new Float32Array(N);
  covNext = new Float32Array(N); visPrev = new Float32Array(N); visNext = new Float32Array(N); visCur = new Float32Array(N); seen = new Uint8Array(N);
  haloPrev = new Float32Array(N); haloNext = new Float32Array(N); haloCur = new Float32Array(N);
  evalIdx = 0; maps = 0;
  low = new OffscreenCanvas(gw, gh);
  lowCtx = low.getContext("2d");
  img = lowCtx.createImageData(gw, gh);
  for (const cv of [ctxMap.canvas, ctxFg.canvas]) { cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); }
  D.resize?.(view);
}

/* ---------- learning ---------- */
// the explorer sees value v at (x, y): check the network's guess first, then store it
function observe(x, y) {
  const v = (D.truth(x, y) - mid) / half;
  let e = 1;
  if (net.steps > 0) {
    e = Math.abs(net.forward(x, y) - v);
    if (maps > 0 && e > (D.surprise ?? 0.2) && clock - surprised > 0.12 && surprises.length < 16) { surprises.push({ x, y, t: clock }); surprised = clock; }
  }
  mem.add(x, y, v, e);
}

function learn(ms, frameMs) {
  if (mem.size < 2 * BATCH) return;
  const t0 = performance.now(), s0 = net.steps;
  do {
    for (let q = 0; q < BATCH; q++) pick[q] = mem.at(Math.floor(rand() * mem.size));
    const l = net.train(mem.xs, mem.ys, pick, BATCH);
    loss = Number.isNaN(loss) ? l : 0.97 * loss + 0.03 * l;
  } while (performance.now() - t0 < ms);
  fadeSteps += net.steps - s0; // weight decay for all the steps since the last time, twice a second
  if (clock - fadedAt >= FADE_S) { net.fade(fadeSteps); fadeSteps = 0; fadedAt = clock; }
  mem.refresh(net, Math.min(REFRESH, Math.ceil((mem.size * REREAD * frameMs) / 1000)));
  if (net.steps >= nextLog) {
    nextLog += 4000;
    console.log(`[background] step ${fmt(net.steps)} · loss ${loss.toFixed(4)} · memory ${fmt(mem.size)} of ${fmt(mem.cap)} tokens, keeps by ${mem.policy} · error ${pct(errMem)} where it remembers, ${pct(errPast)} on all it has seen, ${pct(errAll)} on the whole view`);
  }
}
const pct = (v) => (Number.isFinite(v) ? `${Math.round(100 * v)}%` : "n/a");

// a new map of what the network believes, a few rows at a time
function evaluate(ms) {
  if (mem.size < 2 * BATCH || net.steps < 50) return;
  const { gw, cell, toWorld } = view, t0 = performance.now();
  const [ox, oy] = toWorld(0, 0), [ax, ay] = toWorld(cell, 0), [bx, by] = toWorld(0, cell);
  const ex = ax - ox, ey = ay - oy, fx = bx - ox, fy = by - oy;
  while (evalIdx < N && performance.now() - t0 < ms) {
    const end = Math.min(N, evalIdx + 2 * gw);
    for (let k = evalIdx; k < end; k++) {
      const i = k % gw, j = (k / gw) | 0;
      evalBuf[k] = net.forward(ox + i * ex + j * fx, oy + i * ey + j * fy) * half + mid;
      knowBuf[k] = net.strength();
    }
    evalIdx = end;
  }
  if (evalIdx < N) return;
  evalIdx = 0;
  prev.set(cur); visPrev.set(visCur); haloPrev.set(haloCur);
  next.set(evalBuf);
  coverage(covNext);
  // drawn clearly where the memory holds observations or the network still knows the place; its guesses show
  // in a soft band around that
  const s0 = D.known ?? 0.25;
  for (let k = 0; k < N; k++) visNext[k] = Math.max(covNext[k], smooth(knowBuf[k] / s0));
  box(visNext, haloNext, view.gw, view.gh, D.haloRadius ?? 5);
  for (let k = 0; k < N; k++) haloNext[k] = smooth(Math.max(visNext[k], 2.5 * haloNext[k]));
  let sm = 0, sp = 0, sa = 0, nm = 0, np = 0;
  for (let k = 0; k < N; k++) {
    const e2 = (next[k] - truthGrid[k]) ** 2;
    sa += e2;
    if (covNext[k] >= 0.5) { seen[k] = 1; sm += e2; nm++; }
    if (seen[k]) { sp += e2; np++; }
  }
  const rel = (s, n) => (n ? Math.sqrt(s / n) / (2 * half) : NaN);
  errMem = rel(sm, nm); errPast = rel(sp, np); errAll = rel(sa, N);
  if (maps === 0) { prev.set(next); visPrev.set(visNext); haloPrev.set(haloNext); fadeAt = clock; }
  maps++;
  morphAt = clock;
}

// 1 where the memory holds observations close by, fading to 0 over a few cells
function coverage(c) {
  const { gw, gh, cell, toScreen } = view, tmp = new Float32Array(N);
  for (let q = 0; q < mem.size; q++) {
    const p = mem.at(q), [sx, sy] = toScreen(mem.xs[2 * p], mem.xs[2 * p + 1]), i = Math.round(sx / cell), j = Math.round(sy / cell);
    if (i >= 0 && i < gw && j >= 0 && j < gh) tmp[j * gw + i] += 1;
  }
  box(tmp, c, gw, gh, D.coverRadius ?? 2);
  const full = D.coverFull ?? 0.3; // observations per cell, after the blur, that count as fully remembered
  for (let k = 0; k < N; k++) c[k] = smooth(c[k] / full);
}
function box(src, dst, gw, gh, r) {
  const t = new Float32Array(src.length);
  for (let j = 0; j < gh; j++) {
    let s = 0;
    for (let i = 0; i <= r && i < gw; i++) s += src[j * gw + i];
    for (let i = 0; i < gw; i++) {
      t[j * gw + i] = s;
      const a = i - r, b = i + r + 1;
      if (a >= 0) s -= src[j * gw + a];
      if (b < gw) s += src[j * gw + b];
    }
  }
  const n = (2 * r + 1) * (2 * r + 1);
  for (let i = 0; i < gw; i++) {
    let s = 0;
    for (let j = 0; j <= r && j < gh; j++) s += t[j * gw + i];
    for (let j = 0; j < gh; j++) {
      dst[j * gw + i] = s / n;
      const a = j - r, b = j + r + 1;
      if (a >= 0) s -= t[a * gw + i];
      if (b < gh) s += t[b * gw + i];
    }
  }
}

/* ---------- drawing the map ---------- */
const SEG = [[], [[3, 2]], [[2, 1]], [[3, 1]], [[0, 1]], [[0, 1], [3, 2]], [[0, 2]], [[0, 3]], [[0, 3]], [[0, 2]], [[0, 3], [2, 1]], [[0, 1]], [[3, 1]], [[2, 1]], [[3, 2]], []];
// contour lines of field v at the given levels, split by the coverage: [where it knows, where it only guesses,
// the major levels where it knows]
function contours(v, cov, halo, levels) {
  const { gw, gh, cell } = view, near = new Path2D(), far = new Path2D(), major = new Path2D();
  for (let j = 0; j < gh - 1; j++) for (let i = 0; i < gw - 1; i++) {
    const k = j * gw + i, a = v[k], b = v[k + 1], c = v[k + gw + 1], d = v[k + gw];
    const lo = Math.min(a, b, c, d), hi = Math.max(a, b, c, d);
    if (hi - lo < 1e-3 || hi < levels[0] || lo > levels[levels.length - 1] || halo[k] + halo[k + 1] + halo[k + gw] + halo[k + gw + 1] < 1) continue;
    const known = cov[k] + cov[k + 1] + cov[k + gw] + cov[k + gw + 1] >= 2;
    const x0 = i * cell, y0 = j * cell;
    for (const L of levels) {
      if (L < lo || L > hi) continue;
      const path = !known ? far : D.major?.(L) ? major : near;
      for (const [e1, e2] of SEG[(a > L ? 8 : 0) | (b > L ? 4 : 0) | (c > L ? 2 : 0) | (d > L ? 1 : 0)]) {
        const p = edge(e1, L, a, b, c, d, x0, y0, cell), q = edge(e2, L, a, b, c, d, x0, y0, cell);
        path.moveTo(p[0], p[1]);
        path.lineTo(q[0], q[1]);
      }
    }
  }
  return [near, far, major];
}
const edge = (e, L, a, b, c, d, x0, y0, s) =>
  e === 0 ? [x0 + ((L - a) / (b - a)) * s, y0] : e === 1 ? [x0 + s, y0 + ((L - b) / (c - b)) * s] : e === 2 ? [x0 + ((L - d) / (c - d)) * s, y0 + s] : [x0, y0 + ((L - a) / (d - a)) * s];

// shaded relief of field v into the small image, one pixel per grid point; the browser scales it up smoothly.
// The ground colour runs from P.low to P.high with height; slopes that face the sun go toward P.lit and the others
// toward P.shadow, through a soft curve, so gentle ground still shows and steep ground never turns harsh.
function relief(v, cov, halo, P, sun) {
  const { gw, gh, cell, mpp } = view, data = img.data, k = D.exaggeration / (2 * cell * mpp);
  const ce = Math.cos(sun.el), Lx = ce * Math.sin(sun.az), Ly = -ce * Math.cos(sun.az), Lz = Math.sin(sun.el);
  const lo = D.range[0], span = D.range[1] - D.range[0], dim = sun.dim ?? 1, gain = P.gain * (0.55 + 0.45 * dim);
  const [l0, l1, l2] = P.low, [h0, h1, h2] = P.high, [s0, s1, s2] = P.shadow, [t0, t1, t2] = P.lit;
  for (let j = 0; j < gh; j++) {
    const ju = Math.max(0, j - 1) * gw, jd = Math.min(gh - 1, j + 1) * gw;
    for (let i = 0; i < gw; i++) {
      const p = j * gw + i, z = v[p], o = 4 * p, a = (P.remembered * cov[p] + P.imagined * halo[p] * (1 - cov[p])) * dim;
      if (a < 0.004) { data[o + 3] = 0; continue; }
      if (D.water?.(z)) { data[o] = P.water[0]; data[o + 1] = P.water[1]; data[o + 2] = P.water[2]; data[o + 3] = 255 * a * P.waterAlpha; continue; }
      const gx = (v[j * gw + Math.min(gw - 1, i + 1)] - v[j * gw + Math.max(0, i - 1)]) * k, gy = (v[jd + i] - v[ju + i]) * k;
      let d = ((Lz - gx * Lx - gy * Ly) / Math.sqrt(gx * gx + gy * gy + 1) - Lz) * gain;
      d = d / (1 + Math.abs(d));
      const f = Math.min(1, Math.max(0, (z - lo) / span));
      let r = l0 + (h0 - l0) * f, g = l1 + (h1 - l1) * f, b = l2 + (h2 - l2) * f;
      if (d < 0) { const m = -d * P.shade; r += (s0 - r) * m; g += (s1 - g) * m; b += (s2 - b) * m; }
      else { const m = d * P.light; r += (t0 - r) * m; g += (t1 - g) * m; b += (t2 - b) * m; }
      data[o] = r; data[o + 1] = g; data[o + 2] = b; data[o + 3] = 255 * a;
    }
  }
  lowCtx.putImageData(img, 0, 0);
}

function paintMap() {
  const { w, h, dpr } = view, g = ctxMap, P = D.palette(theme), sun = D.light ? D.light(clock) : { az: -Math.PI / 4, el: 0.7 };
  const t = smooth((clock - morphAt) / MORPH), fade = smooth((clock - fadeAt) / 0.8), dim = sun.dim ?? 1;
  let v = cur, cov = visCur, halo = haloCur;
  if (truthOn) { v = truthGrid; cov = halo = ones; }
  else for (let k = 0; k < N; k++) {
    cur[k] = prev[k] + (next[k] - prev[k]) * t;
    visCur[k] = visPrev[k] + (visNext[k] - visPrev[k]) * t;
    haloCur[k] = haloPrev[k] + (haloNext[k] - haloPrev[k]) * t;
  }
  relief(v, cov, halo, P, sun);
  g.setTransform(dpr, 0, 0, dpr, 0, 0);
  g.clearRect(0, 0, w, h);
  g.globalAlpha = truthOn ? 1 : fade;
  g.imageSmoothingEnabled = true;
  g.imageSmoothingQuality = "high";
  g.drawImage(low, 0, 0, view.gw * view.cell, view.gh * view.cell);
  const [near, far, major] = contours(v, cov, halo, D.levels);
  g.lineWidth = P.lineWidth ?? 0.8;
  g.setLineDash([2, 4]);
  g.strokeStyle = rgba(P.accent, P.farLine * dim);
  g.stroke(far);
  g.setLineDash([]);
  g.strokeStyle = rgba(P.ink, P.nearLine * dim);
  g.stroke(near);
  g.lineWidth = 1.5 * (P.lineWidth ?? 0.8);
  g.strokeStyle = rgba(P.ink, Math.min(1, 1.8 * P.nearLine) * dim);
  g.stroke(major);
  g.globalAlpha = 1;
  D.underlay?.(g, view, clock, P); // what changes slowly, such as the route so far: drawn here, ten times a second
}

function drawFg() {
  const { w, h, dpr } = view, g = ctxFg, P = D.palette(theme);
  g.setTransform(dpr, 0, 0, dpr, 0, 0);
  g.clearRect(0, 0, w, h);
  // a ring where the network's guess was far off when the explorer saw the place: a surprise
  for (let i = surprises.length - 1; i >= 0; i--) {
    const s = surprises[i], age = clock - s.t;
    if (age > 1.4) { surprises.splice(i, 1); continue; }
    const [x, y] = view.toScreen(s.x, s.y);
    g.strokeStyle = rgba(P.accent, 0.6 * (1 - age / 1.4));
    g.lineWidth = 1;
    g.beginPath();
    g.arc(x, y, 2 + 10 * smooth(age / 1.4), 0, 6.283);
    g.stroke();
  }
  // the permanent memory: faint dots where the memory keeps an important observation for good
  g.fillStyle = rgba(P.accent, P.keptAlpha ?? 0.4);
  for (let q = 0; q < mem.size; q++) {
    const s = mem.at(q);
    if (!mem.kept(s)) continue;
    const [x, y] = view.toScreen(mem.xs[2 * s], mem.xs[2 * s + 1]);
    g.fillRect(x - 0.7, y - 0.7, 1.4, 1.4);
  }
  D.overlay(g, view, clock, P);
}

/* ---------- the loop ---------- */
function schedule() {
  if (raf || paused || reduced) return;
  raf = requestAnimationFrame(frame);
}
function frame(now) {
  raf = 0;
  if (paused) { last = 0; return; }
  const t0 = performance.now(), dt = last ? Math.min(0.05, Math.max(0, (now - last) / 1000)) : 0, ms = dt * 1000;
  last = now;
  clock += dt;
  D.step(dt, observe);
  learn(Math.max(0.3, ms * (clock < WARM_S ? WARM_TRAIN : TRAIN / ease)), ms);
  evaluate(Math.max(0.2, (ms * EVAL) / ease));
  if (maps && now - lastPaint >= PAINT_MS * ease) { paintMap(); lastPaint = now; }
  if (now - lastFg >= FG_MS * ease) { drawFg(); lastFg = now; }
  busy += performance.now() - t0;
  if (now - lastStats >= STATS_MS) { post(now); lastStats = now; }
  schedule();
}
function post(now) {
  if (now - busyFrom >= 2000) { busyShare = busy / (now - busyFrom); busy = 0; busyFrom = now; }
  let kept = 0;
  for (let q = 0; q < mem.size; q++) if (mem.kept(mem.at(q))) kept++;
  self.postMessage({ type: "stats", weights: net.weights, steps: net.steps, loss, size: mem.size, cap: mem.cap, kept, policy: mem.policy, errMem, errPast, errAll, maps, busy: busyShare, status: D.status?.() ?? "" });
}

// with reduced motion: explore and learn for a while at once, draw one still picture, and stop
function still() {
  const t0 = performance.now();
  for (let s = 0; s < 45 && performance.now() - t0 < 4000; s += 0.05) { clock += 0.05; D.step(0.05, observe); learn(2, 50); }
  while (maps < 2) evaluate(1e9);
  morphAt = fadeAt = -1e9;
  paintMap();
  drawFg();
  post(performance.now());
}

function describe() {
  const km = (m) => (m >= 1000 ? `${m / 1000} km` : `${Math.round(m)} m`), lv = net.levels;
  const metres = (m) => (m >= 10 ? fmt(m) : String(+m.toFixed(1)));
  return `the network: x and y, looked up in grids of learned features at ${lv.length} scales, from ${km(lv[0])} down to ${km(lv[lv.length - 1])}, with ${net.feats} features at each grid point, then one layer of ${net.hidden} tanh units and one output, ${D.output}. ${fmt(net.weights)} weights, almost all in the grids. it trains with Adam at learning rate ${net.lr} on batches of ${BATCH} memories, with weight decay on the grids, so places it no longer trains on slowly fade. the explorer makes ${R7.config.rate} observations a second. in the memory, a spot is ${fmt(D.crowd)} m across, and the network still gets an observation wrong when it misses it by more than ${metres(D.keep * half * (D.unit ?? 1))} m. ${D.spec}`;
}

self.onmessage = async (e) => {
  const m = e.data;
  try {
    if (m.type === "init") {
      importScripts(`r7-${m.design}.js?v=${m.v}`);
      ctxMap = m.map.getContext("2d");
      ctxFg = m.fg.getContext("2d");
      theme = m.theme; reduced = m.reduced;
      await D.load?.();
      R7.config.rate = D.rate ?? 30;
      rand = rng(crypto.getRandomValues(new Uint32Array(1))[0]); // a new seed each visit, so the explorer's choices differ every time
      mid = (D.range[0] + D.range[1]) / 2; half = (D.range[1] - D.range[0]) / 2;
      net = Field({ ...D.net, bounds: D.bounds, seed: D.seed ?? 7 });
      mem = Memory(MAXMEM, { bounds: D.bounds, crowd: D.crowd, keep: D.keep ?? 0.03 });
      mem.setCap(m.cap);
      mem.setPolicy(m.policy);
      fitView(m.w, m.h, m.dpr);
      D.start(view, rand);
      for (let s = 0; s < (D.prewalk ?? 10); s += 0.05) D.step(0.05, observe); // the explorer has been out for a while before you arrive
      ready = true;
      self.postMessage({ type: "ready", spec: describe(), credit: D.credit ?? "" });
      if (reduced) still(); else schedule();
    } else if (!ready) {
      return;
    } else if (m.type === "size") {
      fitView(m.w, m.h, m.dpr);
      lastPaint = -1e9;
      if (reduced) still();
    } else if (m.type === "cap") {
      mem.setCap(m.cap);
    } else if (m.type === "policy") {
      mem.setPolicy(m.policy);
    } else if (m.type === "theme") {
      theme = m.theme;
      lastPaint = -1e9;
      if (reduced) { paintMap(); drawFg(); }
    } else if (m.type === "truth") {
      truthOn = m.on;
      lastPaint = -1e9;
      if (reduced) paintMap();
    } else if (m.type === "pause") {
      paused = true;
    } else if (m.type === "resume") {
      paused = false;
      schedule();
    }
  } catch (err) {
    self.postMessage({ type: "error", message: `${err.message}\n${err.stack}` });
    throw err;
  }
};
