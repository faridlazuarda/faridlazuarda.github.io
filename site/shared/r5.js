/* Round 5 frame: Rollout's look with a header (photo, name, role, email, pages), light and dark themes,
   a paper list that scrolls inside its own box (five styles), and separate pages for writing and life.
   A design calls R5.page(options), then draws its own background with R5.colors() for the palette. */
(function () {
  const S = window.SITE, K = window.KIT, R = (window.R5 = {});
  const $ = (id) => document.getElementById(id);
  const root = document.documentElement;
  const BASE = document.currentScript.src;

  /* ---------- theme ---------- */
  // The page's head sets data-theme before the first paint: the saved choice, else the system's.
  R.dark = () => root.dataset.theme === "dark";
  let themeBtn = null;
  const paintThemeButton = () => {
    themeBtn.textContent = R.dark() ? "☼ light" : "☾ dark";
    themeBtn.setAttribute("aria-label", R.dark() ? "Switch to the light theme" : "Switch to the dark theme");
  };
  R.setTheme = (t) => {
    root.dataset.theme = t;
    try { localStorage.setItem("r5-theme", t); } catch (e) { console.warn("theme not saved:", e.message); } // storage can be off in private windows
    paintThemeButton();
    dispatchEvent(new Event("r5theme"));
  };
  const hex = (h) => {
    if (!/^#[0-9a-f]{6}$/i.test(h)) throw new Error(`palette colours must be #rrggbb, got "${h}"`);
    const n = parseInt(h.slice(1), 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  };
  // The current theme's colours, for canvases. c.a(name, alpha) and c.mix(a, b, t) give CSS colour strings.
  R.colors = () => {
    const cs = getComputedStyle(root), c = {};
    for (const k of ["bg", "ink", "strong", "muted", "line", "accent"]) c[k] = cs.getPropertyValue(`--${k}`).trim();
    c.rgb = (k) => hex(c[k] ?? k);
    c.a = (k, a) => `rgba(${c.rgb(k).join(",")},${a})`;
    c.mix = (a, b, t) => { const x = c.rgb(a), y = c.rgb(b); return `rgb(${x.map((v, i) => Math.round(v + (y[i] - v) * t)).join(",")})`; };
    return c;
  };

  /* ---------- the name, typed out as in Rollout ---------- */
  const FUTURES = [" is a PhD student at Edinburgh", " works on memory in world models", " asks what a model should remember", " is visiting EPFL until December", " is writing about refreshable memory"];
  R.type = (el) => {
    if (K.reduced) { el.textContent = FUTURES[0]; return; }
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    (async () => {
      for (let i = 0; ; i++) {
        const f = FUTURES[i % FUTURES.length];
        for (let j = 1; j <= f.length; j++) { el.textContent = f.slice(0, j); await wait(38); }
        await wait(2600);
        for (let j = f.length; j >= 0; j -= 2) { el.textContent = f.slice(0, j); await wait(14); }
      }
    })();
  };

  /* ---------- the photo ---------- */
  // Four ways to draw it: "dither" (1-bit Floyd-Steinberg, like ljvmiranda921's), "develop" (out of noise,
  // then dithered), "halftone" (dots) and "plain" (greyscale). A click or tap flips to the real photo, and it stays until the next one.
  const floyd = (G, n) => {
    const e = Float32Array.from(G), bits = new Uint8Array(n * n);
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
      const i = y * n + x, b = e[i] > 0.5 ? 1 : 0, err = e[i] - b;
      bits[i] = b;
      if (x + 1 < n) e[i + 1] += (err * 7) / 16;
      if (y + 1 < n) {
        if (x > 0) e[i + n - 1] += (err * 3) / 16;
        e[i + n] += (err * 5) / 16;
        if (x + 1 < n) e[i + n + 1] += err / 16;
      }
    }
    return bits;
  };
  R.photo = (box, mode) => {
    const bits = box.querySelector(".bits"), real = box.querySelector(".real"), src = new Image();
    box.classList.toggle("plain", mode === "plain");
    box.classList.toggle("dots", mode === "halftone");
    box.addEventListener("click", () => box.classList.toggle("show"));
    let size = 0;
    const crop = (g, n) => { const side = src.width * 0.62; g.drawImage(src, src.width * 0.18, src.height * 0.15, side, side, 0, 0, n, n); };
    const greys = (n) => {
      const c = document.createElement("canvas");
      c.width = c.height = n;
      const g = c.getContext("2d");
      crop(g, n);
      const d = g.getImageData(0, 0, n, n).data, out = new Float32Array(n * n);
      for (let i = 0; i < out.length; i++) {
        const v = (0.2126 * d[4 * i] + 0.7152 * d[4 * i + 1] + 0.0722 * d[4 * i + 2]) / 255;
        out[i] = Math.min(1, Math.max(0, (v - 0.5) * 1.35 + 0.52));
      }
      return out;
    };
    const dpr = () => Math.min(2, window.devicePixelRatio || 1);
    const paintReal = () => { real.width = real.height = Math.round(size * dpr()); crop(real.getContext("2d"), real.width); };
    // ink where the photo is light on a dark page, and where it is dark on a light page, so it stays a positive
    const paintBits = (G) => {
      bits.width = bits.height = size;
      const g = bits.getContext("2d"), img = g.createImageData(size, size), px = new Uint32Array(img.data.buffer);
      const [r, gr, b] = R.colors().rgb("ink"), on = ((255 << 24) | (b << 16) | (gr << 8) | r) >>> 0, want = R.dark() ? 1 : 0, B = floyd(G, size);
      for (let i = 0; i < B.length; i++) if (B[i] === want) px[i] = on; // ABGR in memory on little-endian machines
      g.putImageData(img, 0, 0);
    };
    const paintDots = () => {
      const k = dpr(), cell = 4, m = Math.floor(size / cell), G = greys(m), dark = R.dark();
      bits.width = bits.height = Math.round(size * k);
      const g = bits.getContext("2d");
      g.setTransform(k, 0, 0, k, 0, 0);
      g.fillStyle = R.colors().ink;
      g.beginPath();
      for (let y = 0; y < m; y++) for (let x = 0; x < m; x++) {
        const v = G[y * m + x], rad = cell * 0.64 * Math.sqrt(dark ? v : 1 - v), cx = x * cell + cell / 2, cy = y * cell + cell / 2;
        if (rad > 0.3) { g.moveTo(cx + rad, cy); g.arc(cx, cy, rad, 0, 6.283); }
      }
      g.fill();
    };
    const develop = () => {
      const G = greys(size), noise = Float32Array.from(G, () => Math.random()), t0 = performance.now();
      const frame = (now) => {
        const s = Math.min(1, (now - t0) / 1800), e = s * s * (3 - 2 * s);
        paintBits(G.map((v, i) => noise[i] + (v - noise[i]) * e));
        if (s < 1) requestAnimationFrame(frame);
      };
      requestAnimationFrame(frame);
    };
    const draw = (first) => {
      size = Math.round(box.clientWidth);
      paintReal();
      if (mode === "plain") return;
      if (mode === "halftone") paintDots();
      else if (mode === "develop" && first && !K.reduced) develop();
      else paintBits(greys(size));
    };
    src.onload = () => {
      draw(true);
      addEventListener("r5theme", () => draw(false));
      new ResizeObserver(() => { if (Math.round(box.clientWidth) !== size) draw(false); }).observe(box);
    };
    src.src = S.photo;
  };

  /* ---------- papers ---------- */
  const byYear = () => S.papers.map((p, i) => ({ p, i })).sort((a, b) => b.p.year - a.p.year || a.i - b.i).map((x) => x.p);
  const title = (p) => (p.url ? `<a class="paper-title" href="${p.url}">${K.esc(p.title)}</a>` : `<span class="paper-title">${K.esc(p.title)}</span>`);
  const extra = (p) => [p.soon && "coming soon", p.url && `<a href="${p.url}">paper</a>`, p.code && `<a href="${p.code}">code</a>`].filter(Boolean).join(" · ");
  const item = (p) =>
    `<li class="paper"><span class="paper-venue">${K.esc(p.venue)} ${p.year}</span>${title(p)}<div class="paper-authors">${K.authors(p, 6)}</div>${extra(p) ? `<div class="paper-extra">${extra(p)}</div>` : ""}</li>`;
  // The fade at the bottom of a box says "there is more". It goes away at the end.
  const fade = (sc) => {
    const check = () => sc.classList.toggle("at-end", sc.scrollTop + sc.clientHeight >= sc.scrollHeight - 4);
    sc.addEventListener("scroll", check, { passive: true });
    check();
    return check;
  };
  R.papers = (box, style) => {
    const list = byYear(), n = list.length;
    if (style === "scroll") {
      box.innerHTML = `<div class="scroller" tabindex="0" aria-label="All papers, scrollable"><ul>${list.map(item).join("")}</ul></div><p class="hint">${n} papers, newest first. Scroll inside the box.</p>`;
      fade(box.querySelector(".scroller"));
    } else if (style === "strip") {
      box.innerHTML = `<div class="strip" tabindex="0" aria-label="All papers, scroll sideways"><ol>${list
        .map((p) => `<li class="card"><span class="paper-venue">${K.esc(p.venue)} ${p.year}</span>${title(p)}<div class="paper-authors">${K.authors(p, 3)}</div></li>`)
        .join("")}</ol></div><p class="hint"><button type="button" data-d="-1" aria-label="Scroll back">←</button><button type="button" data-d="1" aria-label="Scroll on">→</button>${n} papers, newest first</p>`;
      const strip = box.querySelector(".strip");
      box.querySelectorAll(".hint button").forEach((b) => (b.onclick = () => strip.scrollBy({ left: Number(b.dataset.d) * 488, behavior: "smooth" })));
    } else if (style === "years") {
      const years = [...new Set(list.map((p) => p.year))];
      box.innerHTML = `<div class="scroller years" tabindex="0" aria-label="All papers by year, scrollable">${years
        .map((y) => `<section><h3>${y}</h3><ul>${list.filter((p) => p.year === y).map(item).join("")}</ul></section>`)
        .join("")}</div><p class="hint">${n} papers from ${years.at(-1)} to ${years[0]}. Scroll inside the box.</p>`;
      fade(box.querySelector(".scroller"));
    } else if (style === "topics") {
      const tabs = [["all", "all"], ["memory", "memory"], ["world", "world models"], ["eval", "evaluation"], ["multi", "multilingual"]];
      const count = (k) => (k === "all" ? n : list.filter((p) => p.topic === k).length);
      box.innerHTML = `<div class="tabs" role="tablist">${tabs
        .map(([k, label]) => `<button type="button" role="tab" data-k="${k}" aria-selected="${k === "all"}">${label} ${count(k)}</button>`)
        .join("")}</div><div class="scroller" tabindex="0" aria-label="Papers, scrollable"><ul></ul></div>`;
      const ul = box.querySelector("ul"), sc = box.querySelector(".scroller"), check = fade(sc);
      const show = (k) => {
        ul.innerHTML = list.filter((p) => k === "all" || p.topic === k).map(item).join("");
        sc.scrollTop = 0;
        check();
        box.querySelectorAll(".tabs button").forEach((b) => b.setAttribute("aria-selected", String(b.dataset.k === k)));
      };
      box.querySelectorAll(".tabs button").forEach((b) => (b.onclick = () => show(b.dataset.k)));
      show("all");
    } else if (style === "compact") {
      box.innerHTML = `<div class="scroller compact" tabindex="0" aria-label="All papers, scrollable"><ul>${list
        .map((p) => `<li><details><summary><span class="yr">${p.year}</span><span class="t">${K.esc(p.title)}</span></summary><div class="info">${K.authors(p, 8)}<br>${K.esc(p.venue)} ${p.year}${p.url ? ` · <a href="${p.url}">paper</a>` : ""}${extra(p) ? ` · ${extra(p)}` : ""}</div></details></li>`)
        .join("")}</ul></div><p class="hint">${n} papers, newest first. Click a title for authors and links.</p>`;
      fade(box.querySelector(".scroller"));
    } else throw new Error(`unknown paper style ${style}`);
  };
  Object.assign(R, { byYear, paperItem: item, fade }); // for the tokens slider of round 6

  /* ---------- blog and life ---------- */
  // Ideas that are not written yet show only their title: the ManyWorlds summaries quote findings that are not public.
  const postRow = (p) =>
    p.blocks.length
      ? `<li><span class="when">${K.date(p.date).toLowerCase()}</span><div><a class="post-title" href="#/post/${p.slug}">${K.esc(p.title)}</a><p class="post-summary">${K.esc(p.summary)}</p><div class="post-meta"><span>${K.minutes(p)} min read</span>${p.tags.map((t) => `<span>#${t}</span>`).join("")}</div></div></li>`
      : `<li class="is-idea"><span class="when">soon</span><div><span class="post-title">${K.esc(p.title)}</span><div class="post-meta"><span>not written yet</span></div></div></li>`;
  const SHOTS = [["matterhorn", "Matterhorn"], ["night-sky", "Night sky"], ["kyoto-lantern", "Kyoto"], ["diving", "Diving"], ["arjuno", "Arjuno, East Java"], ["cherry-blossoms", "Cherry blossoms, Japan"]];
  const HOBBIES = [["photography", "mountains, night skies and streets"], ["diving", "scuba"], ["hiking", "Arjuno in East Java, 3,339 m"], ["tennis", ""], ["food", "wherever I travel"]];
  R.lifeHTML = () =>
    `<p class="lede">Outside research I take photos, dive, hike, play tennis, and look for good food wherever I travel. All photos here are mine.</p><div class="shots">${SHOTS
      .map(([f, cap]) => `<figure><img src="${new URL(`hobbies/${f}.jpg`, BASE).href}" alt="${cap}" loading="lazy"><figcaption>${cap}</figcaption></figure>`)
      .join("")}</div><dl class="hobbies">${HOBBIES.map(([k, v]) => `<dt>${k}</dt><dd>${v || "&nbsp;"}</dd>`).join("")}</dl>`;
  // like ljvmiranda921.github.io/research: what the research is about, in the words of the about page, then selected papers
  R.researchHTML = () => {
    const scholar = S.links.find((l) => l.label === "Scholar").href, sel = S.papers.filter((p) => p.selected);
    return `<h2 class="page-title"><b>~/</b>research</h2>${S.bio.slice(1, 3).map((b) => `<p>${b}</p>`).join("")}<h2 class="page-title sub"><b>~/</b>selected papers</h2><p class="lede">${sel.length} papers that reflect what I work on now. All ${S.papers.length} are on <a href="${scholar}">Google Scholar</a>.</p><ul class="sel">${sel.map(R.paperItem).join("")}</ul>`;
  };
  R.blogHTML = (withLife) => {
    const written = S.posts.filter((p) => p.blocks.length), ideas = S.posts.filter((p) => !p.blocks.length);
    const lede = `${written.length} post${written.length === 1 ? "" : "s"} so far, ${ideas.length} more on the way.`;
    return `<h2 class="page-title"><b>~/</b>blog</h2><p class="lede">${lede}</p><ul class="posts">${[...written, ...ideas].map(postRow).join("")}</ul>${
      withLife ? `<h2 class="page-title sub"><b>~/</b>life</h2>${R.lifeHTML()}` : ""
    }`;
  };

  /* ---------- pages: #/ about, #/blog, #/life, #/what, #/post/<slug> ---------- */
  R.route = () => {
    // the research page lives in <main id="work">, because the home page already has a section with id "research"
    const views = [["home", "home"], ["research", "work"], ["blog", "blog"], ["life", "life"], ["what", "what"], ["post", "post"]].map(([v, id]) => [v, $(id)]).filter(([, el]) => el);
    let first = true;
    const go = () => {
      const h = location.hash, m = h.match(/^#\/post\/([\w-]+)/);
      const post = m && S.posts.find((x) => x.slug === m[1] && x.blocks.length);
      const view = post ? "post" : h === "#/blog" ? "blog" : h === "#/research" && $("work") ? "research" : h === "#/life" && $("life") ? "life" : h === "#/what" && $("what") ? "what" : "home";
      for (const [v, el] of views) el.hidden = v !== view;
      document.body.dataset.view = view;
      const here = view === "post" ? "blog" : view;
      document.querySelectorAll(".pages a[data-view]").forEach((a) => (a.dataset.view === here ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current")));
      if (post) $("post").innerHTML = K.articleHTML(post).replace('<a href="#/">← back home</a>', '<a href="#/blog">← back to the blog</a>');
      if (!first) window.scrollTo(0, 0);
      first = false;
    };
    addEventListener("hashchange", go);
    go();
  };

  /* ---------- wiring ---------- */
  // Glyphs from the icon fonts the current site already loads: Academicons (google-scholar) and Font Awesome brands.
  const ICONS = {
    Scholar: ["Google Scholar", 344, 384, "M324 43Q330 44 330 53V182Q330 185 328.5 187.5Q327 190 324.5 191.5Q322 193 319 193H315Q313 193 310.5 191.5Q308 190 306.5 187.5Q305 185 305 182V53Q305 43 311 43V26L254 72Q255 73 255 74Q256 75 256 75Q264 89 264 109Q264 124 258.5 136.5Q253 149 246 156.5Q239 164 231.5 170.5Q224 177 218.5 184Q213 191 213 198Q213 205 220 212.5Q227 220 237 228Q246 235 256 244Q266 252 272.5 266Q279 280 279 296Q279 318 268 335.5Q257 353 239 363.5Q221 374 201 379Q181 384 161 384Q148 384 135 382Q122 380 109 375Q96 370 86 362.5Q76 355 69.5 343.5Q63 332 63 317Q63 300 72.5 285.5Q82 271 98 261Q126 244 184 240Q171 223 171 208Q171 200 175 190Q168 191 161 191Q129 191 107.5 170.5Q86 150 86 118Q86 115 86 112H0L130 0H344L324 15ZM200 253Q196 252 190 252Q175 252 161 255Q147 258 133.5 263.5Q120 269 111.5 280.5Q103 292 103 308Q103 322 110.5 333.5Q118 345 130 351.5Q142 358 155 361Q169 365 182 365Q210 365 229.5 352.5Q249 340 249 314Q249 309 247.5 304Q246 299 244.5 295Q243 291 239 286Q235 282 232 279Q230 276 224 271Q218 266 216.5 265Q215 264 208 259Q201 254 200 253ZM224 131Q224 114 218 95Q212 76 198.5 61Q185 46 167 46Q147 46 136.5 60.5Q126 75 126 95Q126 113 131.5 131Q137 149 150.5 163.5Q164 178 182 178Q202 178 213 164.5Q224 151 224 131Z"],
    GitHub: ["GitHub", 496, 483, "M166 389Q165 393 161 393Q155 393 155 389Q156 386 160 386Q165 386 166 389ZM135 385Q134 388 139 390Q144 391 145 388Q146 384 141 383Q136 382 135 385ZM179 383Q174 384 174 388Q175 391 180 391Q185 389 185 386Q184 383 179 383ZM245 0Q138 2 70 70Q2 138 0 244Q1 329 47 393Q93 457 170 483Q188 484 187 471Q187 467 187 456Q187 433 187 410Q185 410 168 412Q150 413 130 408Q110 402 102 380Q102 378 94 364Q86 351 74 343Q72 342 66 335Q59 329 76 328Q77 327 90 332Q103 336 114 354Q132 381 153 381Q175 381 187 375Q191 351 203 341Q159 339 126 319Q93 300 91 230Q91 210 97 197Q102 184 114 172Q112 166 110 148Q108 130 117 104Q135 101 159 115Q184 128 186 131Q186 131 186 131Q216 122 249 122Q281 122 312 131Q312 130 325 122Q337 114 353 108Q369 101 381 104Q390 130 388 148Q386 166 383 172Q395 184 402 197Q409 210 409 230Q408 278 392 301Q375 323 349 331Q323 339 294 341Q310 352 311 387Q311 424 311 453Q311 466 311 471Q310 484 328 483Q404 457 450 393Q495 329 496 244Q495 174 462 119Q428 64 372 32Q315 1 245 0ZM97 345Q95 347 98 350Q101 353 103 351Q105 349 102 346Q100 343 97 345ZM86 337Q86 339 89 341Q92 342 93 340Q94 338 91 336Q88 335 86 337ZM119 372Q117 375 120 379Q124 382 127 380Q128 377 125 373Q121 370 119 372ZM107 358Q105 360 107 364Q110 367 113 366Q115 364 113 360Q110 356 107 358Z"],
    X: ["X", 460, 416, "M362 0H433H362H433L279 176L460 416H318L207 271L80 416H9L174 228L0 0H145L246 133L362 0ZM337 374H377H337H377L124 40H82L337 374Z"],
    AToM: ["AToM", 240, 240, "M131.94 29.28A91.5 91.5 0 0 1 157.95 203.26L145.09 175.05A60.5 60.5 0 0 0 127.9 60.02ZM135.1 210.25A91.5 91.5 0 0 1 31.83 144.45L61.7 136.17A60.5 60.5 0 0 0 129.98 179.67ZM28.5 120.79A91.5 91.5 0 0 1 55.87 54.74L77.6 76.85A60.5 60.5 0 0 0 59.5 120.53ZM74.95 40.36A91.5 91.5 0 0 1 108.06 29.28L112.1 60.02A60.5 60.5 0 0 0 90.21 67.34ZM120 89A31 31 0 1 1 120 151A31 31 0 1 1 120 89Z"], // the mark of atom-llm.github.io/assets/icon.svg in one colour: the dot and its four arcs
    LinkedIn: ["LinkedIn", 448, 448, "M416 0H32H416H32Q18 0 9 9Q0 19 0 32V416Q0 429 9 439Q18 448 32 448H416Q430 448 439 439Q448 429 448 416V32Q448 19 439 9Q430 0 416 0ZM135 384H69H135H69V170H136V384ZM102 141Q86 141 75 130Q64 119 64 103Q64 86 75 75Q86 64 102 64Q119 64 129 75Q140 86 141 103Q140 119 129 130Q119 141 102 141ZM384 384H318H384H318V280Q319 260 313 242Q308 225 283 223Q258 224 250 240Q243 256 244 278V384H177V170H241V199H242Q248 186 264 176Q280 165 305 165Q354 166 370 194Q386 223 384 267V384Z"],
  };
  // o: { n, name, photo: dither|develop|halftone|plain, papers: scroll|strip|years|topics|compact, life: page|inline }
  R.page = (o) => {
    $("role").textContent = S.role;
    const mail = $("mail");
    mail.href = `mailto:${S.email}`;
    mail.textContent = S.email;
    if ($("cv")) $("cv").href = S.links.find((l) => l.label === "CV").href;
    if (o.life !== "page") document.querySelector('.pages a[data-view="life"]').remove();
    themeBtn = $("theme");
    paintThemeButton();
    themeBtn.onclick = () => R.setTheme(R.dark() ? "light" : "dark");
    R.photo($("me"), o.photo);
    R.type($("ghost"));

    if (!S.news[0].html.includes(S.papers[0].title)) throw new Error("the newest news item should announce the newest paper");
    $("new").href = S.papers[0].url;
    $("newWhen").textContent = `${S.papers[0].venue.toLowerCase()}, ${K.date(S.news[0].date).toLowerCase()}`;
    $("bio").innerHTML = K.bioShortHTML();
    $("q").textContent = S.question;
    $("door").innerHTML = `<p>${K.noEmoji(S.bio[3])}</p>`;
    $("links").innerHTML = S.links
      .filter((l) => l.label !== "Email" && l.label !== "CV")
      .map((l) => {
        if (!ICONS[l.label]) throw new Error(`no icon for the ${l.label} link`);
        const [name, w, h, d] = ICONS[l.label];
        return `<a href="${l.href}" aria-label="${name}" title="${name}"><svg viewBox="0 0 ${w} ${h}" aria-hidden="true"><path d="${d}"/></svg></a>`;
      })
      .join("");
    // all the news, in a box that scrolls like the papers
    const newsList = $("newsList"), newsBox = document.createElement("div");
    newsBox.className = "scroller news-box";
    newsBox.tabIndex = 0;
    newsBox.setAttribute("aria-label", "All news, scrollable");
    newsList.replaceWith(newsBox);
    newsBox.append(newsList);
    K.renderNews(newsList, { limit: S.news.length, emoji: o.emoji });
    fade(newsBox);
    R.papers($("papers"), o.papers);
    const post = S.posts.find((p) => p.blocks.length);
    $("teaser").innerHTML = `latest: <a href="#/post/${post.slug}">${K.esc(post.title)}</a> <span class="when">${K.date(post.date).toLowerCase()}</span> · <a href="#/blog">all posts</a>`;

    $("blog").innerHTML = R.blogHTML(o.life === "inline");
    if ($("work")) $("work").innerHTML = R.researchHTML();
    if ($("talkBio")) $("talkBio").innerHTML = `<figure><img src="${new URL("me.jpg", BASE).href}" alt="Photo of Farid Adilazuarda" width="120" height="120"><a href="${new URL("me.jpg", BASE).href}" download="Farid_Adilazuarda.jpg">download photo</a></figure><p>${K.esc(S.bioTalk)}</p>`;
    if (o.life === "page") $("life").innerHTML = `<h2 class="page-title"><b>~/</b>life</h2>${R.lifeHTML()}`;
    else $("life").remove();
    R.route();
    K.tag(o.n, o.name);
  };
})();
