/* Round 6: Atlas's page with three additions.
   1. A tokens slider, small, in the bottom corner. It sets one budget: the home page shows only the text that fits in it
      (about four characters a token), and the world model in the background keeps only that many observations.
   2. A "what?" page that explains the background, with live numbers from it and a button that hides the text.
   3. The background is a real neural network: a small world model that learns an unknown landscape in the
      browser from what an explorer sees. Nothing is recorded or faked.
   Load after r5.js. A design calls R6.page(options), then builds its background with R6.explore2d or R6.explore1d. */
(function () {
  const S = window.SITE, K = window.KIT, R = window.R5, X = (window.R6 = {});
  const $ = (id) => document.getElementById(id);
  const fmt = (n) => Math.round(n).toLocaleString("en-US");
  const pct = (v) => (Number.isFinite(v) ? `${Math.round(100 * v)}%` : "n/a");
  X.fmt = fmt;
  X.pct = pct;
  X.smooth = (v) => (v <= 0 ? 0 : v >= 1 ? 1 : v * v * (3 - 2 * v));

  /* ---------- the network: random Fourier features, two tanh layers, one output, trained with Adam ---------- */
  X.net = ({ dim, freqs = 32, hidden = 32, sigma, lr = 0.003, seed = 1 }) => {
    const rand = K.rng(seed), F2 = 2 * freqs, H = hidden;
    const B = Float32Array.from({ length: freqs * dim }, () => K.gauss(rand) * sigma * 2 * Math.PI);
    const n = H * F2 + H + H * H + H + H + 1;
    const P = new Float32Array(n), G = new Float32Array(n), M = new Float32Array(n), V = new Float32Array(n);
    let o = 0;
    const cut = (k) => { const r = [P.subarray(o, o + k), G.subarray(o, o + k)]; o += k; return r; };
    const [W1, gW1] = cut(H * F2), [b1, gb1] = cut(H), [W2, gW2] = cut(H * H), [b2, gb2] = cut(H), [W3, gW3] = cut(H), [b3, gb3] = cut(1);
    for (const [W, fan] of [[W1, F2], [W2, H], [W3, H]]) for (let i = 0; i < W.length; i++) W[i] = K.gauss(rand) / Math.sqrt(fan);
    const phi = new Float32Array(F2), a1 = new Float32Array(H), a2 = new Float32Array(H), d1 = new Float32Array(H), d2 = new Float32Array(H);
    // x is a flat array of inputs and `at` the index of this sample's first coordinate
    const forward = (x, at) => {
      for (let k = 0; k < freqs; k++) {
        let s = 0;
        for (let j = 0; j < dim; j++) s += B[k * dim + j] * x[at + j];
        phi[k] = Math.sin(s);
        phi[k + freqs] = Math.cos(s);
      }
      for (let i = 0; i < H; i++) { let s = b1[i]; for (let k = 0, r = i * F2; k < F2; k++) s += W1[r + k] * phi[k]; a1[i] = Math.tanh(s); }
      for (let i = 0; i < H; i++) { let s = b2[i]; for (let k = 0, r = i * H; k < H; k++) s += W2[r + k] * a1[k]; a2[i] = Math.tanh(s); }
      let y = b3[0];
      for (let k = 0; k < H; k++) y += W3[k] * a2[k];
      return y;
    };
    let steps = 0;
    // one Adam step on the m samples xs[pick[q]], ys[pick[q]]; returns their mean squared error before the step
    const train = (xs, ys, pick, m) => {
      G.fill(0);
      let loss = 0;
      for (let q = 0; q < m; q++) {
        const s = pick[q], e = forward(xs, s * dim) - ys[s], g = (2 * e) / m;
        loss += e * e;
        gb3[0] += g;
        for (let k = 0; k < H; k++) { gW3[k] += g * a2[k]; d2[k] = g * W3[k] * (1 - a2[k] * a2[k]); }
        for (let i = 0; i < H; i++) { const di = d2[i]; gb2[i] += di; for (let k = 0, r = i * H; k < H; k++) gW2[r + k] += di * a1[k]; }
        for (let k = 0; k < H; k++) { let s = 0; for (let i = 0; i < H; i++) s += W2[i * H + k] * d2[i]; d1[k] = s * (1 - a1[k] * a1[k]); }
        for (let i = 0; i < H; i++) { const di = d1[i]; gb1[i] += di; for (let k = 0, r = i * F2; k < F2; k++) gW1[r + k] += di * phi[k]; }
      }
      steps++;
      const c1 = 1 - 0.9 ** steps, c2 = 1 - 0.999 ** steps, a = (lr * Math.sqrt(c2)) / c1;
      for (let i = 0; i < n; i++) {
        const g = G[i];
        M[i] = 0.9 * M[i] + 0.1 * g;
        V[i] = 0.999 * V[i] + 0.001 * g * g;
        P[i] -= (a * M[i]) / (Math.sqrt(V[i]) + 1e-8);
      }
      return loss / m;
    };
    return { forward, train, weights: n, dim, freqs, hidden, lr, get steps() { return steps; } };
  };

  /* ---------- the memory: the last `cap` observations; when it is full, the oldest one goes ---------- */
  X.memory = (dim, max) => {
    const xs = new Float32Array(max * dim), ys = new Float32Array(max);
    let start = 0, size = 0, cap = max;
    return {
      xs, ys,
      get size() { return size; },
      get cap() { return cap; },
      at: (q) => (start + q) % max, // the slot of the q-th oldest memory
      add(x, y, v) { // y is ignored in one dimension
        if (size === cap) { start = (start + 1) % max; size--; }
        const p = (start + size) % max;
        xs[p * dim] = x;
        if (dim === 2) xs[p * dim + 1] = y;
        ys[p] = v;
        size++;
      },
      setCap(c) {
        cap = Math.max(1, Math.min(max, Math.round(c)));
        while (size > cap) { start = (start + 1) % max; size--; } // forgetting starts with the oldest
      },
    };
  };

  /* ---------- the unknown world: smooth value noise ---------- */
  const hash = (x, y, s) => {
    let h = Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(s, 1442695041);
    h = Math.imul(h ^ (h >>> 13), 1274126177);
    return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
  };
  const noise = (x, y, s) => {
    const xi = Math.floor(x), yi = Math.floor(y), u = x - xi, v = y - yi, su = u * u * (3 - 2 * u), sv = v * v * (3 - 2 * v);
    const a = hash(xi, yi, s), b = hash(xi + 1, yi, s), c = hash(xi, yi + 1, s), d = hash(xi + 1, yi + 1, s);
    return a + (b - a) * su + (c - a) * sv + (a - b - c + d) * su * sv;
  };

  /* ---------- the simulation shared by both worlds ----------
     Every frame: the explorer moves and observes, the network trains for a fixed slice of time, and a slice of
     time goes to drawing a fresh map of its beliefs. A finished map comes with its coverage (1 where the memory
     holds observations nearby) and three errors against the true world, as a share of the world's height range:
     where it remembers now, on every place it has ever seen (this one grows when it forgets), and everywhere. */
  const U = 1000; // the network sees positions in units of 1000 px, the same on every screen
  const MAXMEM = 8192, BATCH = 16, TRAIN_MS = 0.6, WARM_MS = 5, WARM_S = 2, EVAL_MS = 0.35, PERIOD = 1.2, RATE = 30;
  X.config = { batch: BATCH, rate: RATE };
  const sim = (o) => {
    const { net, N, points, truth, ground, rng } = o;
    const mem = X.memory(net.dim, MAXMEM);
    mem.setCap(o.cap);
    const belief = new Float32Array(N), next = new Float32Array(N), cover = new Float32Array(N), seen = new Uint8Array(N);
    const pick = new Int32Array(BATCH);
    let lo = Infinity, hi = -Infinity;
    for (const v of truth) { lo = Math.min(lo, v); hi = Math.max(hi, v); }
    const s = { net, mem, truth, belief, cover, ground, clock: 0, maps: 0, loss: NaN, errMem: NaN, errPast: NaN, errAll: NaN, onMap: () => {} };
    let cursor = 0, lastMap = WARM_S - PERIOD, nextLog = 2000; // the first map comes after the warm-up
    s.setCap = (c) => mem.setCap(c);
    s.tick = (dt) => {
      s.clock += dt;
      o.walk(dt);
      if (mem.size >= 2 * BATCH) {
        const t0 = performance.now(), ms = s.clock < WARM_S ? WARM_MS : TRAIN_MS;
        do {
          for (let q = 0; q < BATCH; q++) pick[q] = mem.at(Math.floor(rng() * mem.size));
          const l = net.train(mem.xs, mem.ys, pick, BATCH);
          s.loss = Number.isNaN(s.loss) ? l : 0.97 * s.loss + 0.03 * l;
        } while (performance.now() - t0 < ms);
        if (net.steps >= nextLog) {
          nextLog += 2000;
          console.log(`[background] step ${fmt(net.steps)} · loss ${s.loss.toFixed(4)} · memory ${fmt(mem.size)} of ${fmt(mem.cap)} tokens · error ${pct(s.errMem)} where it remembers, ${pct(s.errPast)} on all it has seen, ${pct(s.errAll)} on the whole world`);
        }
      }
      if (cursor > 0 || s.clock - lastMap >= PERIOD) {
        const t0 = performance.now();
        while (cursor < N && performance.now() - t0 < EVAL_MS) for (let q = 0; q < 24 && cursor < N; q++, cursor++) next[cursor] = net.forward(points, cursor * net.dim);
        if (cursor === N) {
          cursor = 0;
          lastMap = s.clock;
          belief.set(next);
          o.cover(mem, cover);
          let sm = 0, sp = 0, sa = 0, nm = 0, np = 0;
          for (let k = 0; k < N; k++) {
            const e2 = (belief[k] - truth[k]) ** 2;
            sa += e2;
            if (cover[k] >= 0.5) { seen[k] = 1; sm += e2; nm++; }
            if (seen[k]) { sp += e2; np++; }
          }
          const rel = (sum, n) => (n ? Math.sqrt(sum / n) / (hi - lo) : NaN);
          s.errMem = rel(sm, nm);
          s.errPast = rel(sp, np);
          s.errAll = rel(sa, N);
          s.maps++;
          s.onMap();
        }
      }
    };
    s.stats = () => ({ weights: net.weights, steps: net.steps, loss: s.loss, size: mem.size, cap: mem.cap, errMem: s.errMem, errPast: s.errPast, errAll: s.errAll });
    s.label = () => (s.maps ? `memory ${fmt(mem.size)} tokens · error ${pct(s.errMem)} where it remembers, ${pct(s.errPast)} on all it has seen` : `memory ${fmt(mem.size)} tokens · the network is warming up`);
    return s;
  };
  // spread counts to the neighbours within r cells, then squash to 0..1: one observation is a faint memory, two a full one
  const spread = (c, gw, gh, r) => {
    const t = new Float32Array(c.length);
    for (let j = 0; j < gh; j++) for (let i = 0; i < gw; i++) {
      let sum = 0;
      for (let b = Math.max(0, j - r); b <= Math.min(gh - 1, j + r); b++) for (let a = Math.max(0, i - r); a <= Math.min(gw - 1, i + r); a++) sum += c[b * gw + a];
      t[j * gw + i] = Math.min(1, sum / 2);
    }
    c.set(t);
  };

  // A landscape the size of the window, seen from above. The explorer wanders and sees a disc around itself.
  X.explore2d = ({ w, h, cap, cell = 20, see = 70, speed = 32, seed = 7 }) => {
    const rng = K.rng(seed);
    const ground = (x, y) => 3 * (0.65 * noise(x / 330, y / 330, seed) + 0.35 * noise(x / 150 + 17.3, y / 150 + 5.1, seed) - 0.5);
    const gw = Math.ceil(w / cell) + 1, gh = Math.ceil(h / cell) + 1, N = gw * gh;
    const truth = new Float32Array(N), points = new Float32Array(2 * N);
    for (let j = 0; j < gh; j++) for (let i = 0; i < gw; i++) {
      const k = j * gw + i;
      truth[k] = ground(i * cell, j * cell);
      points[2 * k] = (i * cell) / U;
      points[2 * k + 1] = (j * cell) / U;
    }
    const me = { x: w * 0.5, y: h * 0.62, th: rng() * 6.283, turn: 0, trail: [], acc: 0, obs: 0, see };
    let s = null;
    const walk = (dt) => {
      me.turn = Math.max(-0.8, Math.min(0.8, me.turn * (1 - 0.4 * dt) + (rng() - 0.5) * 2 * dt));
      const m = Math.min(70, 0.18 * Math.min(w, h));
      if (me.x < m || me.x > w - m || me.y < m || me.y > h - m) {
        const want = Math.atan2(h / 2 - me.y, w / 2 - me.x);
        me.th += Math.atan2(Math.sin(want - me.th), Math.cos(want - me.th)) * 1.4 * dt;
      }
      me.th += me.turn * dt;
      me.x += Math.cos(me.th) * speed * dt;
      me.y += Math.sin(me.th) * speed * dt;
      me.acc += dt;
      if (me.acc > 0.1) { me.acc = 0; me.trail.push(me.x, me.y); if (me.trail.length > 160) me.trail.splice(0, 2); }
      for (me.obs += dt * RATE; me.obs >= 1; me.obs--) {
        const r = see * Math.sqrt(rng()), a = rng() * 6.283, x = me.x + r * Math.cos(a), y = me.y + r * Math.sin(a);
        s.mem.add(x / U, y / U, ground(x, y));
      }
    };
    const cover = (mem, c) => {
      c.fill(0);
      for (let q = 0; q < mem.size; q++) {
        const p = mem.at(q), i = Math.round((mem.xs[2 * p] * U) / cell), j = Math.round((mem.xs[2 * p + 1] * U) / cell);
        if (i >= 0 && i < gw && j >= 0 && j < gh) c[j * gw + i]++;
      }
      spread(c, gw, gh, 1);
    };
    s = sim({ net: X.net({ dim: 2, sigma: 3.2, seed }), N, points, truth, ground, rng, walk, cover, cap });
    for (let t = 0; t < 60; t += 0.05) walk(0.05); // the explorer has been walking for a minute before you arrive
    return Object.assign(s, { me, gw, gh, cell, w, h });
  };

  // A long strip of land seen from the side, `span` px wide. The explorer walks along it, turns now and then, and sees `see` px each way.
  X.explore1d = ({ span, cap, step = 6, see = 90, speed = 30, seed = 3 }) => {
    const rng = K.rng(seed);
    const ground = (x) => 3 * (0.6 * noise(x / 520, 0, seed) + 0.4 * noise(x / 200 + 7.7, 0, seed) - 0.5);
    const N = Math.ceil(span / step) + 1;
    const truth = Float32Array.from({ length: N }, (_, k) => ground(k * step)), points = Float32Array.from({ length: N }, (_, k) => (k * step) / U);
    const me = { x: span * 0.5, dir: 1, turnIn: 25 + 35 * rng(), obs: 0, see };
    let s = null;
    const walk = (dt) => {
      me.x += me.dir * speed * dt;
      me.turnIn -= dt;
      if (me.x < 2 * see) me.dir = 1;
      else if (me.x > span - 2 * see) me.dir = -1;
      else if (me.turnIn <= 0) me.dir = -me.dir;
      if (me.turnIn <= 0) me.turnIn = 25 + 35 * rng();
      for (me.obs += dt * RATE; me.obs >= 1; me.obs--) {
        const x = me.x + (2 * rng() - 1) * see;
        s.mem.add(x / U, 0, ground(x));
      }
    };
    const cover = (mem, c) => {
      c.fill(0);
      for (let q = 0; q < mem.size; q++) {
        const k = Math.round((mem.xs[mem.at(q)] * U) / step);
        if (k >= 0 && k < N) c[k]++;
      }
      spread(c, N, 1, 3);
    };
    s = sim({ net: X.net({ dim: 1, sigma: 2.4, seed }), N, points, truth, ground, rng, walk, cover, cap });
    for (let t = 0; t < 60; t += 0.05) walk(0.05); // the explorer has been walking for a minute before you arrive
    return Object.assign(s, { me, step, span, N });
  };

  /* ---------- the tokens slider ----------
     The slider sets a budget B in tokens. Every section starts as one line. Then, in a fixed order, the page adds
     back what still fits in B: the bio, the invitation, the blog line and the papers one at a time. It stops at the
     first thing that does not fit, so a bigger budget always shows more. The news always shows in full, in its own
     box that scrolls, outside the budget. */
  const tokens = (el) => el.textContent.replace(/\s+/g, " ").trim().length / 4;
  const tokensOf = (html) => { const d = document.createElement("div"); d.innerHTML = html; return tokens(d); };
  const alt = (base, html, cls = base.className) => {
    const e = document.createElement(base.tagName);
    e.className = cls;
    e.innerHTML = html;
    e.hidden = true;
    base.after(e);
    return e;
  };
  const show = (forms, want, fade) => {
    if (!want.hidden) return;
    for (const e of forms) e.hidden = e !== want;
    if (!fade) return; // the first state shows at once; only a change made with the slider fades in
    want.classList.remove("swap");
    void want.offsetWidth; // restart the fade
    want.classList.add("swap");
  };
  function slider() {
    const scholar = S.links.find((l) => l.label === "Scholar").href, post = S.posts.find((p) => p.blocks.length), ideas = S.posts.filter((p) => !p.blocks.length).length;
    const papers = $("papers"), bio = document.querySelector("#home .bio"), door = $("door"), teaser = $("teaser");
    const list = R.byYear(), paperHTML = list.map(R.paperItem);
    const forms = {
      bio: [alt(bio, `<p>I work on what models should remember.</p>`), alt(bio, `<p>I'm a PhD student at the University of Edinburgh and a visiting researcher at EPFL until December 2026.</p><p class="q">${K.esc(S.question)}</p>`), bio],
      door: [alt(door, `<p>From an underrepresented group? I'm happy to talk: <a href="mailto:${S.email}">email me</a>.</p>`), door],
      teaser: [alt(teaser, `<a href="#/post/${post.slug}">${K.esc(post.title)}</a>, and ${ideas} more on the way.`), teaser],
      papers: [alt(papers, `<p class="one">${list.length} papers on memory, world models, evaluation and multilingual NLP, all on <a href="${scholar}">Google Scholar</a>.</p>`, ""), alt(papers, `<div class="scroller" tabindex="0" aria-label="Newest papers, scrollable"><ul></ul></div><p class="hint"></p>`, ""), papers],
    };
    const part = forms.papers[1], partList = part.querySelector("ul"), partHint = part.querySelector(".hint"), partCheck = R.fade(part.querySelector(".scroller"));
    const cost = {
      fixed: ["#home .new", "#news h2", "#research h2", "#writing h2"].reduce((a, q) => a + tokens(document.querySelector(q)), 0),
      bio: forms.bio.map(tokens), door: forms.door.map(tokens), teaser: forms.teaser.map(tokens),
      papersOne: tokens(forms.papers[0]), papers: paperHTML.map(tokensOf), papersAll: tokens(papers),
    };
    const sum = (a, k) => a.slice(0, k).reduce((x, y) => x + y, 0);
    // st: bio 0..2, door 0..1, teaser 0..1, papers = how many items (0 is the one line; all papers is the full box with tabs)
    const total = (st) => cost.fixed + cost.bio[st.bio] + cost.door[st.door] + cost.teaser[st.teaser]
      + (st.papers === list.length ? cost.papersAll : st.papers ? sum(cost.papers, st.papers) : cost.papersOne);
    const ups = [["bio", 1], ["door", 1], ["teaser", 1], ["bio", 2]];
    for (let k = 1; k <= 8; k++) ups.push(["papers", k]);
    for (let k = 9; k <= list.length; k++) ups.push(["papers", k]);
    const none = { bio: 0, door: 0, teaser: 0, papers: 0 }, full = { bio: 2, door: 1, teaser: 1, papers: list.length };
    const lo = Math.ceil(total(none)), hi = Math.ceil(total(full));
    const input = $("tokens"), out = $("tokensOut");
    let now = { ...full, papers: -1 }, first = true;
    const apply = () => {
      const B = Math.round(Math.exp(Math.log(lo) + ((Math.log(hi) - Math.log(lo)) * Number(input.value)) / Number(input.max)));
      const st = { ...none };
      for (const [key, v] of ups) { const next = { ...st, [key]: v }; if (total(next) > B) break; Object.assign(st, next); }
      for (const key of ["bio", "door", "teaser"]) show(forms[key], forms[key][st[key]], !first);
      if (st.papers !== now.papers) {
        const k = st.papers, f = k === list.length ? 2 : k ? 1 : 0;
        show(forms.papers, forms.papers[f], !first);
        if (f === 1) { partList.innerHTML = paperHTML.slice(0, k).join(""); partHint.textContent = `${k === 1 ? "The newest" : `The newest ${k}`} of ${list.length} papers. Slide the tokens up for more.`; partCheck(); }
      }
      now = st;
      first = false;
      X.budget = B;
      X.pageTokens = total(st);
      out.value = fmt(B);
      dispatchEvent(new Event("r6budget"));
    };
    input.addEventListener("input", apply);
    apply();
  }

  /* ---------- the other pages under the same budget ----------
     The what? page, the blog and a post spend the same budget B. Headings, live numbers and buttons always stay. Then
     the other blocks come back in page order until the next one does not fit, and one line says how many are left. */
  const BLOCKS = "#work > :not(ul), #work ul.sel > li, .what > *, #blog > :not(ul, .shots), #blog ul.posts > li, #blog .shots > figure, #life > :not(.shots), #life .shots > figure, .post-head, .post-body > *, .post-foot";
  const ALWAYS = "h1, h2, .lede, .post-head, .post-foot, .live, .controls";
  function fitPages() {
    document.querySelectorAll(".more").forEach((e) => e.remove());
    for (const id of ["work", "what", "blog", "life", "post"]) {
      const el = $(id);
      if (!el || el.hidden) continue;
      const blocks = [...el.querySelectorAll(BLOCKS)];
      let used = blocks.filter((b) => b.matches(ALWAYS)).reduce((a, b) => a + tokens(b), 0), left = 0, cut = null;
      for (const b of blocks) {
        if (b.matches(ALWAYS)) continue;
        b.hidden = Boolean(cut) || used + tokens(b) > X.budget;
        if (b.hidden) { left++; cut ??= b; } else used += tokens(b);
      }
      if (!cut) continue;
      const more = document.createElement("p");
      more.className = "more";
      more.textContent = `${left} more ${left === 1 ? "part" : "parts"} at a bigger budget. Slide the tokens up to read ${left === 1 ? "it" : "them"}.`;
      cut.before(more);
    }
  }
  addEventListener("r6budget", fitPages);
  addEventListener("hashchange", () => setTimeout(fitPages));

  /* ---------- the what? page ---------- */
  let live = null;
  X.live = (stats) => (live = stats);
  function what(o) {
    const el = $("what");
    el.innerHTML = `<h2 class="page-title"><b>~/</b>what?</h2><div class="what">
      <p class="lede">what is going on in the background?</p>
      <p>${o.intro ?? "an explorer, the orange dot, walks through a world it has never seen. everything it sees goes into a memory. a small neural network trains on that memory right now, in your browser, and the background shows what the network believes the world looks like. it is a world model, just a very small one."}</p>
      <p>${o.view}</p>
      ${o.story ?? `<p>the memory has a budget, and the tokens slider in the bottom corner sets it. each page keeps only the text that fits, at about four characters a token. the network keeps only as many observations as the budget allows, one token each, and forgets the oldest first. slide it down and the map starts to forget. what falls out does not come back when you slide it up again.</p>
      <p class="live" id="live"></p>
      <p>nothing here is recorded or faked. the numbers above are live. the error compares the network's map with the true world, which the explorer never sees whole, as a share of ${o.range ?? "the world's height range"}. when the memory shrinks, the error on all it has seen goes up: that is the forgetting. open the browser console to watch it train.</p>
      <p>why? my research asks what a model should remember, and how it can keep that memory under a tight compute budget. this is a small picture of that question, for a model that has to explore.</p>`}
      <p class="small" id="spec"></p>
      <p class="small" id="credit"></p>
      <p class="controls"><button type="button" id="bare">hide the text</button><button type="button" id="truth" aria-pressed="false">show the true world</button></p>
    </div>`;
    const back = document.createElement("button");
    back.className = "back";
    back.type = "button";
    back.textContent = "bring the text back";
    back.hidden = true;
    document.body.append(back);
    const bare = (on) => { document.body.classList.toggle("bare", on); back.hidden = !on; };
    $("bare").onclick = () => bare(true);
    back.onclick = () => bare(false);
    addEventListener("hashchange", () => bare(false));
    X.truth = false;
    $("truth").onclick = () => {
      X.truth = !X.truth;
      $("truth").setAttribute("aria-pressed", String(X.truth));
      $("truth").textContent = X.truth ? "show what it believes" : "show the true world";
      dispatchEvent(new Event("r6truth"));
    };
    setInterval(() => {
      if (el.hidden || !live) return;
      const s = live();
      if (!s) return;
      $("live").innerHTML = (o.live ?? liveHTML)(s);
    }, 500);
  }
  const liveHTML = (s) => `network: <b>${fmt(s.weights)}</b> weights, <b>${fmt(s.steps)}</b> training steps so far, loss <b>${Number.isFinite(s.loss) ? s.loss.toFixed(4) : "n/a"}</b><br>memory: <b>${fmt(s.size)}</b> of <b>${fmt(s.cap)}</b> tokens<br>error: <b>${pct(s.errMem)}</b> where it remembers, <b>${pct(s.errPast)}</b> on all it has seen, <b>${pct(s.errAll)}</b> on the whole world<br>home page: <b>${fmt(X.pageTokens)}</b> tokens of text${Number.isFinite(s.busy) ? `<br>cost: about <b>${pct(s.busy)}</b> of one processor core, off the page's main thread` : ""}`;
  X.spec = (net, extra) => {
    $("spec").textContent = `the network: ${net.dim === 2 ? "x and y" : "x"}, then sines and cosines at ${net.freqs} random frequencies, two layers of ${net.hidden} tanh units, and one output, the height. ${fmt(net.weights)} weights, trained with Adam at learning rate ${net.lr} on batches of ${X.config.batch} memories. the explorer makes ${X.config.rate} observations a second. ${extra}`;
  };

  /* ---------- wiring ---------- */
  // o: { n, name, photo, papers, view: one paragraph on how this design draws the map,
  //      and optionally intro, range, story (the middle of the what? page, with a <p id="live">) and live (stats => html) }
  X.page = (o) => {
    R.page({ n: o.n, name: o.name, photo: o.photo, papers: o.papers, life: o.life ?? "inline", emoji: o.emoji });
    slider();
    what(o);
    setTimeout(fitPages);
  };
})();
