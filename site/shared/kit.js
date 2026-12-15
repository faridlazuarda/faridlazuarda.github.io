/* Shared helpers for the design prototypes: formatting, rendering, routing, animation. */
(function () {
  const S = window.SITE;
  const K = (window.KIT = {});
  const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  // Paths are resolved against this file (in shared/), so pages at any folder depth find them.
  const BASE = document.currentScript.src;
  const HOME = new URL("../index.html", BASE).href;
  S.photo = new URL(S.photo, BASE).href;

  // Every link that leaves this page opens in a new tab: papers, profiles, news, the CV and the gallery. Links between
  // the page's own sections (#/blog, #/what and so on) and email links stay as they are.
  document.addEventListener("click", (e) => {
    const a = e.target.closest?.("a[href]");
    if (!a) return;
    const u = new URL(a.href, location.href);
    if (/^https?:$/.test(u.protocol) && !(u.origin === location.origin && u.pathname === location.pathname)) { a.target = "_blank"; a.rel = "noopener"; }
  }, true);

  K.esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  K.date = (iso, style = "mon") => {
    const [y, m, d] = iso.split("-").map(Number);
    if (style === "iso") return iso;
    if (style === "year") return String(y);
    if (style === "day" && d) return `${d} ${MONTHS[m - 1]} ${y}`;
    return `${MONTHS[m - 1]} ${y}`;
  };
  K.noEmoji = (html) =>
    html
      .replace(/[\p{Extended_Pictographic}\u{1F1E6}-\u{1F1FF}\u{E0020}-\u{E007F}️‍]/gu, "")
      .replace(/\s+([.!,])/g, "$1")
      .trim();
  K.topicLabel = (t) => S.topics[t].label;
  K.isMe = (a) => a.replace("*", "").trim() === S.name;

  /* ---------- papers ---------- */
  K.authors = (p, max = 8) => {
    const mark = (a) => (K.isMe(a) ? `<b class="me">${K.esc(a)}</b>` : K.esc(a));
    const A = p.authors;
    if (A.length <= max) return A.map(mark).join(", ");
    const i = A.findIndex(K.isMe);
    // a paper I lead: me, how many others, then the last two, usually the senior authors
    const n = A.length - 3;
    if (i === 0) return `${mark(A[0])}, +${n} author${n === 1 ? "" : "s"}, ${A.slice(-2).map(mark).join(", ")}`;
    const head = A.slice(0, 3).map(mark);
    if (i >= 3) head.push("…", mark(A[i]));
    return `${head.join(", ")} and ${A.length - (i >= 3 ? 4 : 3)} more`;
  };
  K.papers = ({ selected = false, topic = null, limit = 99 } = {}) =>
    S.papers.filter((p) => (!selected || p.selected) && (!topic || p.topic === topic)).slice(0, limit);
  K.paperHTML = (p, o = {}) => {
    const title = p.url
      ? `<a class="paper-title" href="${p.url}">${K.esc(p.title)}</a>`
      : `<span class="paper-title">${K.esc(p.title)}</span>`;
    const venue = `<span class="paper-venue">${K.esc(p.venue)} ${p.year}</span>`;
    const extra = [
      p.note && `<span class="paper-note">${K.esc(p.note)}</span>`,
      p.soon && `<span class="paper-soon">coming soon</span>`,
      p.code && `<a class="paper-code" href="${p.code}">code</a>`,
    ]
      .filter(Boolean)
      .join(" ");
    return `<li class="paper" data-topic="${p.topic}">${o.venueLast ? "" : venue}<div class="paper-main">${title}<div class="paper-authors">${K.authors(p, o.max)}</div>${extra ? `<div class="paper-extra">${extra}</div>` : ""}</div>${o.venueLast ? venue : ""}</li>`;
  };
  K.renderPapers = (el, o = {}) => {
    el.innerHTML = K.papers(o).map((p) => K.paperHTML(p, o)).join("");
  };

  /* ---------- news ---------- */
  K.newsHTML = (n, o = {}) =>
    `<li class="news-item"><time>${K.date(n.date, o.dateStyle || "mon")}</time><span class="news-text">${o.emoji ? n.html : K.noEmoji(n.html)}</span>${o.place !== false && n.place ? `<span class="news-place">${n.place}</span>` : ""}</li>`;
  K.renderNews = (el, o = {}) => {
    el.innerHTML = S.news.slice(0, o.limit || 6).map((n) => K.newsHTML(n, o)).join("");
  };

  /* ---------- writing ---------- */
  K.words = (post) =>
    post.blocks
      .map((b) => (b.html || b.text || b.caption || "").replace(/<[^>]+>/g, " "))
      .join(" ")
      .split(/\s+/)
      .filter(Boolean).length;
  K.minutes = (post) => Math.max(1, Math.round(K.words(post) / 220));
  K.postHTML = (p, o = {}) => {
    const live = p.blocks.length > 0;
    const title = live
      ? `<a class="post-title" href="#/post/${p.slug}">${K.esc(p.title)}</a>`
      : `<span class="post-title">${K.esc(p.title)}</span>`;
    const meta = [K.date(p.date), live ? `${K.minutes(p)} min read` : "not written yet"];
    if (o.tags !== false) meta.push(...p.tags.map((t) => `#${t}`));
    return `<li class="post-item${live ? "" : " is-idea"}" data-status="${p.status}">${title}<div class="post-meta">${meta.map((m) => `<span>${m}</span>`).join("")}<span class="post-status">${p.status === "sample" ? "sample post" : "idea"}</span></div>${o.summary === false ? "" : `<p class="post-summary">${K.esc(p.summary)}</p>`}</li>`;
  };
  K.renderPosts = (el, o = {}) => {
    el.innerHTML = S.posts.map((p) => K.postHTML(p, o)).join("");
  };
  K.linksHTML = (sep = "") => S.links.map((l) => `<a href="${l.href}">${l.label}</a>`).join(sep);
  // The short bio, with the people and places linked as in the long bio.
  K.bioShortHTML = () => {
    let h = K.esc(S.bioShort);
    for (const [, href, text] of S.bio[0].matchAll(/<a href="([^"]+)">([^<]+)<\/a>/g)) h = h.replace(text, `<a href="${href}">${text}</a>`);
    return h;
  };
  // Fills the standard parts of a simple page, by element id: links, news, papers, writing, footer, cv.
  K.fill = (o = {}) => {
    const $ = (id) => document.getElementById(id);
    if ($("cv")) $("cv").href = S.links.find((l) => l.label === "CV").href;
    if ($("links")) $("links").innerHTML = K.linksHTML(o.sep ?? "");
    if ($("newsList")) K.renderNews($("newsList"), { limit: o.news ?? 6, dateStyle: o.dateStyle });
    if ($("postList")) K.renderPosts($("postList"), { tags: o.tags, summary: o.summary });
    if ($("foot")) $("foot").innerHTML = K.noEmoji(S.bio[3]);
    const list = $("paperList"), btn = $("allBtn");
    if (list) {
      let all = false;
      const draw = () => K.renderPapers(list, { selected: !all, max: o.max ?? 6, venueLast: o.venueLast });
      draw();
      if (btn) btn.onclick = () => { all = !all; draw(); btn.textContent = all ? o.less ?? "selected papers only" : o.more ?? "all papers"; };
    }
  };

  /* ---------- toy refresh simulation (RefMem-style lifelines) ---------- */
  // Each step one token arrives. Every W tokens, every live token is re-assessed against the latest
  // query: score = importance x (1 + boost near the query row). The top B(n) survive, B grows like
  // sqrt(n), so memory grows sub-linearly. A toy rule for pictures, not the paper's learned policy.
  K.RefreshSim = function ({ rows, W = 24, c = 3.2, rng = K.rng(3) }) {
    const sim = { t: 0, rows, W, live: [], dead: [], queryRow: rows / 2 };
    const free = Array.from({ length: rows }, (_, i) => i);
    const budget = () => Math.min(rows - W - 2, Math.floor(c * Math.sqrt(sim.t + 1)));
    sim.step = () => {
      sim.t += 1;
      if (sim.t % W === 0) {
        const sigma = rows / 10;
        const scored = sim.live.map((k) => {
          const d = (k.row - sim.queryRow) / sigma;
          return [k.imp * (1 + 2.5 * Math.exp(-d * d)), k];
        });
        scored.sort((a, b) => b[0] - a[0]);
        const keep = budget();
        scored.slice(keep).forEach(([, k]) => {
          k.died = sim.t;
          free.push(k.row);
          sim.dead.push(k);
        });
        sim.live = scored.slice(0, keep).map(([, k]) => k);
        sim.lastBoundary = sim.t;
      }
      const slot = Math.floor(rng() * free.length);
      const row = free.splice(slot, 1)[0];
      sim.live.push({ born: sim.t, died: null, row, imp: Math.pow(rng(), 2.2) });
    };
    sim.prune = (oldest) => {
      sim.dead = sim.dead.filter((k) => k.died >= oldest);
    };
    return sim;
  };
  K.lifelinesSVG = (w = 640, h = 190, seed = 11) => {
    const rows = 38;
    const sim = K.RefreshSim({ rows, W: 12, c: 2.6, rng: K.rng(seed) });
    const T = 150;
    for (let i = 0; i < T; i++) {
      sim.queryRow = rows * (0.5 + 0.35 * Math.sin(i / 23));
      sim.step();
    }
    const x = (t) => 8 + ((w - 16) * t) / T;
    const y = (r) => 10 + ((h - 30) * r) / rows;
    let out = "";
    for (let b = sim.W; b <= T; b += sim.W)
      out += `<line x1="${x(b)}" y1="6" x2="${x(b)}" y2="${h - 18}" stroke="var(--fig-grid,#cfd5df)" stroke-dasharray="2 3"/>`;
    sim.dead.forEach((k) => {
      out += `<line x1="${x(k.born)}" y1="${y(k.row)}" x2="${x(k.died)}" y2="${y(k.row)}" stroke="var(--fig-evicted,#aab1bd)" stroke-width="1.4"/>`;
      out += `<line x1="${x(k.died)}" y1="${y(k.row) - 2.5}" x2="${x(k.died)}" y2="${y(k.row) + 2.5}" stroke="var(--fig-evicted,#aab1bd)"/>`;
    });
    sim.live.forEach((k) => {
      out += `<line x1="${x(k.born)}" y1="${y(k.row)}" x2="${x(T)}" y2="${y(k.row)}" stroke="var(--fig-kept,#3451e0)" stroke-width="1.6"/>`;
    });
    out += `<text x="${x(T)}" y="${h - 4}" text-anchor="end" font-size="11" fill="currentColor">now</text>`;
    out += `<text x="${x(0)}" y="${h - 4}" font-size="11" fill="currentColor">kept ${sim.live.length} of ${T} tokens</text>`;
    return `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="Token lifelines under a refresh rule">${out}</svg>`;
  };

  /* ---------- post view ---------- */
  K.blockHTML = (b) => {
    if (b.t === "p") return `<p>${b.html}</p>`;
    if (b.t === "h2") return `<h2>${b.html}</h2>`;
    if (b.t === "side") return `<aside class="sidenote">${b.html}</aside>`;
    if (b.t === "math") return `<div class="math">${b.html}</div>`;
    if (b.t === "code") return `<pre class="code"><code>${K.esc(b.text)}</code></pre>`;
    if (b.t === "quote") return `<blockquote>${b.html}</blockquote>`;
    if (b.t === "figure") return `<figure class="fig">${K.lifelinesSVG()}<figcaption>${b.caption}</figcaption></figure>`;
    throw new Error(`unknown block ${b.t}`);
  };
  K.articleHTML = (p, o = {}) =>
    `<article class="post"><header class="post-head"><p class="post-kicker">${o.kicker || "Sample post, written from the RefMem paper to show how writing looks in this design"}</p><h1>${K.esc(p.title)}</h1><div class="post-meta"><span>${K.date(p.date, "day")}</span><span>${K.minutes(p)} min read</span>${p.tags.map((t) => `<span>#${t}</span>`).join("")}</div></header><div class="post-body">${p.blocks.map(K.blockHTML).join("")}</div><footer class="post-foot"><a href="#/">← back home</a></footer></article>`;
  K.route = ({ home, post, render }) => {
    const go = () => {
      const m = location.hash.match(/^#\/post\/([\w-]+)/);
      const p = m && S.posts.find((x) => x.slug === m[1] && x.blocks.length);
      home.hidden = !!p;
      post.hidden = !p;
      document.body.dataset.view = p ? "post" : "home";
      if (p) {
        post.innerHTML = render ? render(p) : K.articleHTML(p);
        window.scrollTo(0, 0);
      } else if (/^#[\w-]+$/.test(location.hash)) {
        document.querySelector(location.hash)?.scrollIntoView();
      }
    };
    window.addEventListener("hashchange", go);
    go();
  };

  /* ---------- canvas helpers ---------- */
  K.rng = (seed = 1) => () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  K.reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  K.fit = (canvas) => {
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const r = canvas.getBoundingClientRect();
    canvas.width = Math.max(1, Math.round(r.width * dpr));
    canvas.height = Math.max(1, Math.round(r.height * dpr));
    const ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { ctx, w: r.width, h: r.height, dpr };
  };
  // Runs step(dt, seconds) every frame while the canvas is on screen and the tab is visible.
  // dt comes from consecutive frame timestamps only: inside an iframe a frame's timestamp can lag
  // performance.now() by tens of milliseconds, which made dt negative and froze the gallery previews.
  K.animate = (canvas, step) => {
    let visible = true;
    let raf = 0;
    let last = 0;
    const frame = (now) => {
      raf = 0;
      if (!visible || document.hidden) { last = 0; return; }
      const dt = last ? Math.min(0.05, Math.max(0, (now - last) / 1000)) : 0;
      last = now;
      step(dt, now / 1000);
      if (!K.reduced) kick();
      else last = 0; // with reduced motion each frame is a one-off redraw, so it moves nothing
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(frame);
    };
    new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) kick();
    }).observe(canvas);
    document.addEventListener("visibilitychange", kick);
    kick();
    return { kick };
  };

  /* ---------- round 3 helpers: the log voice, the tiny world, the portrait, the looped field ---------- */
  // Time since the PhD began (1 Sep 2025), written into el every second.
  K.runClock = (el) => {
    const start = new Date("2025-09-01T09:00:00");
    const pad = (v) => String(v).padStart(2, "0");
    const tick = () => {
      const now = new Date();
      let y = now.getFullYear() - start.getFullYear(), m = now.getMonth() - start.getMonth(), d = now.getDate() - start.getDate();
      if (d < 0) { m -= 1; d += new Date(now.getFullYear(), now.getMonth(), 0).getDate(); }
      if (m < 0) { y -= 1; m += 12; }
      el.textContent = `${y}y ${m}m ${d}d ${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
    };
    tick();
    setInterval(tick, 1000);
  };
  // News as log lines: accepted papers and awards are EVAL, the rest INFO.
  K.logHTML = (limit = 8) =>
    S.news.slice(0, limit).map((n) => {
      const w = /accepted|award/i.test(n.html);
      return `<li><time>${n.date}</time><span class="lv${w ? " w" : ""}">${w ? "EVAL" : "INFO"}</span><span>${K.noEmoji(n.html)}</span></li>`;
    }).join("");
  // Papers per year as a tiny bar chart, with its label.
  K.sparkHTML = (color) => {
    const years = [...new Set(S.papers.map((p) => p.year))].sort();
    const counts = years.map((y) => S.papers.filter((p) => p.year === y).length), max = Math.max(...counts);
    const bars = counts.map((c, i) => `<rect x="${i * 11}" y="${18 - (18 * c) / max}" width="8" height="${(18 * c) / max}" rx="1.5" fill="${color}"><title>${years[i]}: ${c}</title></rect>`).join("");
    return `<svg width="${years.length * 11}" height="18" aria-hidden="true">${bars}</svg>papers per year, ${years[0]} to ${years.at(-1)}`;
  };
  // Balls in a box that bounce off the walls: the tiny world of the rollout designs.
  K.balls = (n, w, h, rng, lo = 40, hi = 95, rMin = 3, rMax = 6) =>
    Array.from({ length: n }, () => {
      const a = rng() * 6.283, sp = lo + rng() * (hi - lo), r = rMin + rng() * (rMax - rMin);
      return { x: r + rng() * (w - 2 * r), y: r + rng() * (h - 2 * r), vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, r };
    });
  K.advance = (s, dt, w, h) => {
    s.x += s.vx * dt; s.y += s.vy * dt;
    if (s.x < s.r) { s.x = 2 * s.r - s.x; s.vx = Math.abs(s.vx); }
    if (s.x > w - s.r) { s.x = 2 * (w - s.r) - s.x; s.vx = -Math.abs(s.vx); }
    if (s.y < s.r) { s.y = 2 * s.r - s.y; s.vy = Math.abs(s.vy); }
    if (s.y > h - s.r) { s.y = 2 * (h - s.r) - s.y; s.vy = -Math.abs(s.vy); }
  };
  K.gauss = (rng) => Math.sqrt(-2 * Math.log(1 - rng())) * Math.cos(2 * Math.PI * rng());
  // Floyd-Steinberg to one bit, in place. L holds grey levels (0 black, 1 white), n wide and m high.
  K.dither = (L, n, m) => {
    for (let y = 0; y < m; y++) for (let x = 0; x < n; x++) {
      const i = y * n + x, o = L[i] > 0.5 ? 1 : 0, e = L[i] - o;
      L[i] = o;
      if (x + 1 < n) L[i + 1] += (e * 7) / 16;
      if (y + 1 < m) { if (x) L[i + n - 1] += (e * 3) / 16; L[i + n] += (e * 5) / 16; if (x + 1 < n) L[i + n + 1] += e / 16; }
    }
    return L;
  };
  // Paints one-bit levels onto a canvas of the same size, in two colours given as [r, g, b].
  K.paintBits = (canvas, L, on, off) => {
    const g = canvas.getContext("2d"), img = g.createImageData(canvas.width, canvas.height), d = img.data;
    for (let i = 0; i < L.length; i++) {
      const c = L[i] > 0.5 ? on : off, j = i * 4;
      d[j] = c[0]; d[j + 1] = c[1]; d[j + 2] = c[2]; d[j + 3] = 255;
    }
    g.putImageData(img, 0, 0);
  };
  // The portrait as n x n grey levels centred near 0 (the darkroom crop), handed to done().
  K.portrait = (n, done) => {
    const img = new Image();
    img.onload = () => {
      const c = document.createElement("canvas");
      c.width = c.height = n;
      const g = c.getContext("2d"), side = img.width * 0.62;
      g.drawImage(img, img.width * 0.18, img.height * 0.15, side, side, 0, 0, n, n);
      const p = g.getImageData(0, 0, n, n).data, x0 = new Float32Array(n * n);
      for (let i = 0; i < n * n; i++) x0[i] = ((p[i * 4] * 0.3 + p[i * 4 + 1] * 0.59 + p[i * 4 + 2] * 0.11) / 255 - 0.5) * 1.3 + 0.08;
      done(x0);
    };
    img.src = S.photo;
  };
  // Box blur of radius r on an n x n image, run twice so it looks soft. Returns a new array.
  K.blur = (src, n, r) => {
    if (r < 1) return Float32Array.from(src);
    let a = Float32Array.from(src), b = new Float32Array(src.length);
    for (let pass = 0; pass < 4; pass++) {
      const horiz = pass % 2 === 0;
      for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
        let s = 0, c = 0;
        for (let k = -r; k <= r; k++) {
          const xx = horiz ? x + k : x, yy = horiz ? y : y + k;
          if (xx >= 0 && xx < n && yy >= 0 && yy < n) { s += a[yy * n + xx]; c++; }
        }
        b[y * n + x] = s / c;
      }
      [a, b] = [b, a];
    }
    return a;
  };
  // A text mask on a grid of cols x rows cells, cellW x cellH pixels each: 1 where the text covers a cell.
  K.textMask = (text, cols, rows, cellW, cellH, weight, family) => {
    const m = document.createElement("canvas");
    m.width = cols;
    m.height = rows;
    const g = m.getContext("2d"), k = cellW / cellH;
    g.setTransform(1, 0, 0, k, 0, 0);
    let size = (rows / k) * 0.92;
    g.font = `${weight} ${size}px ${family}`;
    const tw = g.measureText(text).width;
    if (tw > cols * 0.9) { size *= (cols * 0.9) / tw; g.font = `${weight} ${size}px ${family}`; }
    g.fillStyle = "#fff";
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.fillText(text, cols / 2, rows / k / 2);
    const d = g.getImageData(0, 0, cols, rows).data, T = new Float32Array(cols * rows);
    for (let i = 0; i < T.length; i++) T[i] = d[i * 4 + 3] / 255;
    return T;
  };
  // The looped field from round 1: one shared update, applied again and again, pulls noise toward a target.
  K.LoopField = (T, cols, rows, rng) => {
    const f = { T, X: new Float32Array(T.length), loop: 0 };
    for (let i = 0; i < T.length; i++) f.X[i] = rng();
    f.next = () => {
      const X = f.X, B = new Float32Array(X.length);
      for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
        let s = 0, n = 0;
        for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) {
          const rr = r + dr, cc = c + dc;
          if (rr >= 0 && rr < rows && cc >= 0 && cc < cols) { s += X[rr * cols + cc]; n++; }
        }
        B[r * cols + c] = s / n;
      }
      const Y = new Float32Array(X.length);
      for (let i = 0; i < X.length; i++) Y[i] = X[i] + 0.2 * (T[i] - X[i]) + 0.16 * (B[i] - X[i]);
      return Y;
    };
    f.update = () => { f.X = f.next(); f.loop += 1; };
    f.perturb = (a) => { for (let i = 0; i < f.X.length; i++) f.X[i] = f.X[i] * (1 - a) + rng() * a; f.loop = 0; };
    f.err = () => {
      let e = 0;
      for (let i = 0; i < f.X.length; i++) e += Math.abs(Math.max(0, Math.min(1, f.X[i])) - T[i]);
      return e / f.X.length;
    };
    return f;
  };

  /* ---------- round 4 helpers: the live part as a full-window background ---------- */
  // Standard wiring of a design's home page: bio, question, newest paper link, lists, routing and the tag.
  K.page = (n, name, o = {}) => {
    const $ = (id) => document.getElementById(id);
    $("bio").innerHTML = K.bioShortHTML();
    $("q").textContent = S.question;
    if ($("new")) $("new").href = S.papers[0].url;
    K.fill(o);
    K.route({ home: $("home"), post: $("post") });
    K.tag(n, name);
  };
  // The text column's left and right edge, in viewport pixels.
  K.column = () => {
    const p = document.querySelector(".page"), r = p.getBoundingClientRect(), s = getComputedStyle(p);
    return [r.left + parseFloat(s.paddingLeft), r.right - parseFloat(s.paddingRight)];
  };
  // Where the reader points: the mouse, or a finger until two seconds after it lifts. x is null otherwise.
  K.pointer = () => {
    const p = { x: null, y: null, at: -1e9 };
    const set = (x, y) => { p.x = x; p.y = y; p.at = performance.now(); };
    addEventListener("mousemove", (e) => set(e.clientX, e.clientY), { passive: true });
    for (const ev of ["touchstart", "touchmove"]) addEventListener(ev, (e) => set(e.touches[0].clientX, e.touches[0].clientY), { passive: true });
    addEventListener("touchend", () => setTimeout(() => { if (performance.now() - p.at > 1900) p.x = p.y = null; }, 2000));
    document.addEventListener("mouseout", (e) => { if (!e.relatedTarget) p.x = p.y = null; });
    return p;
  };
  // Fits the background canvas now and whenever its size really changes, then calls fn(view).
  // The canvas is 100lvh tall, so a phone's address bar sliding in and out does not reset the picture.
  K.watchSize = (canvas, fn) => {
    let key = "";
    const check = () => {
      const r = canvas.getBoundingClientRect(), k = `${Math.round(r.width)}x${Math.round(r.height)}`;
      if (k !== key) { key = k; fn(K.fit(canvas)); }
    };
    addEventListener("resize", check);
    check();
  };

  /* ---------- prototype tag (hidden inside the gallery) ---------- */
  K.tag = (n, name) => {
    if (window.top !== window || !n) return; // no tag on the real site, which passes no design number
    const a = document.createElement("a");
    a.href = HOME;
    a.textContent = `Design ${n} · ${name} · all designs`;
    a.style.cssText =
      "position:fixed;right:12px;bottom:12px;z-index:99;font:12px/1.2 system-ui,sans-serif;padding:7px 10px;border-radius:8px;background:rgba(20,20,20,.82);color:#fff;text-decoration:none";
    document.body.appendChild(a);
  };
})();
