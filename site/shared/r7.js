/* Round 7 page side. Starts the background worker (r7-worker.js), hands it the two canvases, and passes on what
   it needs to know: the window size, the theme, the token budget, the memory rule and the truth switch on the
   what? page, and whether the tab is visible. It puts the worker's numbers in the label and on the what? page.
   Load after r6.js. A design calls R7.page({ n, name, photo, papers, design, intro, view, range }). */
(function () {
  const K = window.KIT, R = window.R5, X = window.R6, $ = (id) => document.getElementById(id), fmt = X.fmt, pct = X.pct;
  const BASE = document.currentScript.src; // the worker sits next to this file, wherever the page is
  const V = 21; // bump when a worker file changes, so the browser does not use an old copy
  const HIST = 240; // points in the error chart on the what? page, one each half second: two minutes
  const hist = [];

  /* the middle of the what? page: what the background is for */
  const story = (o) => `<p class="live" id="live"></p>
      <p>the background joins my two lines of research in one small model.</p>
      <p>the first is world models, and how to test them. a world model should predict what the world will show, and the fair test is to compare what it believes with what is really there. this network takes that test all the time. before each observation goes into the memory, it guesses what the explorer will find there, and a ring marks a guess that was far off. the errors above compare its whole map with the true world, which the explorer never sees whole, as a share of ${o.range}. the button at the bottom shows you that true world.</p>
      <p>the second is memory under a budget: what should a model keep, and what can it let go? the tokens slider in the bottom corner sets one budget for two things: the text of every page, at about four characters a token, and the network's memory, at one token for each observation. when the memory is full, the oldest observation goes first, but the important ones stay, as a permanent memory. an observation is important while it is the last one the memory holds of its spot, or while the network still gets it wrong. the memory is re-read all the time to decide this, much as RefMem reassesses every entry of its memory and keeps it or evicts it for good. the faint dots on the map are the important observations it keeps.</p>
      <p class="controls" id="rule"><span>when the memory is full:</span><button type="button" data-policy="permanent" aria-pressed="true">keep the important ones</button><button type="button" data-policy="oldest" aria-pressed="false">forget the oldest, always</button></p>
      <p>try the second rule at the minimum budget, and watch the chart. the network then trains only on the last moment of the walk, so what it learned before drifts away, and the error on all it has seen ends up higher than with the first rule: that is forgetting. what falls out does not come back when you switch back, or slide the budget up again.</p>
      <p>mars, the deep sea floor, a cave: places nobody has fully mapped, where a model would have to explore for a very long time and keep what matters. that is where i hope this goes, one day.</p>
      <p>nothing here is recorded or faked. the numbers are live. open the browser console to watch it train.</p>`;

  /* the live numbers, with a small chart of the error on all it has seen */
  const chart = () => {
    const v = hist.filter(Number.isFinite);
    if (v.length < 2) return "";
    const W = 240, H = 32, top = Math.max(0.05, ...v), dx = W / (HIST - 1);
    const pts = hist.map((e, i) => `${(W - (hist.length - 1 - i) * dx).toFixed(1)},${(H - (Number.isFinite(e) ? e / top : 0) * H).toFixed(1)}`).join(" ");
    return `<svg class="spark" viewBox="0 0 ${W} ${H}" role="img" aria-label="the error on all it has seen, over the last two minutes"><line x1="0" y1="${H}" x2="${W}" y2="${H}"/><polyline points="${pts}"/></svg>the error on all it has seen, the last two minutes, on a scale from 0 to ${pct(top)}<br>`;
  };
  const live = (s) => `network: <b>${fmt(s.weights)}</b> weights, <b>${fmt(s.steps)}</b> training steps so far, loss <b>${Number.isFinite(s.loss) ? s.loss.toPrecision(2) : "n/a"}</b><br>`
    + `memory: <b>${fmt(s.size)}</b> of <b>${fmt(s.cap)}</b> tokens${s.policy === "permanent" ? `, <b>${fmt(s.kept)}</b> of them important, so they stay` : ", the oldest goes first"}<br>`
    + `error: <b>${pct(s.errMem)}</b> where it remembers, <b>${pct(s.errPast)}</b> on all it has seen, <b>${pct(s.errAll)}</b> on the whole world<br>`
    + chart()
    + `home page: <b>${fmt(X.pageTokens)}</b> tokens of text${Number.isFinite(s.busy) ? `<br>cost: about <b>${pct(s.busy)}</b> of one processor core, off the page's main thread` : ""}`;

  const R7 = (window.R7 = {
    policy: "permanent", // when the memory is full: "permanent" (the oldest goes, but the important ones stay) or "oldest"
    setPolicy(p) { R7.policy = p; },
    page(o) {
      X.page({ ...o, story: story(o), live });
      R7.run(o.design);
      const rule = [...document.querySelectorAll("#rule button")];
      for (const b of rule) b.onclick = () => {
        R7.setPolicy(b.dataset.policy);
        for (const c of rule) c.setAttribute("aria-pressed", String(c === b));
      };
    },
    run(design) {
      const map = $("bg"), fg = $("fg"), label = $("label");
      if (!map.transferControlToOffscreen || !window.DecompressionStream) {
        console.warn("[background] this browser has no OffscreenCanvas or DecompressionStream, so the page stays plain");
        label.textContent = "the live background needs a newer browser";
        return;
      }
      const size = () => { const r = map.getBoundingClientRect(); return { w: r.width, h: r.height, dpr: Math.min(2, devicePixelRatio || 1) }; };
      const worker = new Worker(new URL(`r7-worker.js?v=${V}`, BASE));
      const a = map.transferControlToOffscreen(), b = fg.transferControlToOffscreen();
      let s0 = size(), key = `${Math.round(s0.w)}x${Math.round(s0.h)}x${s0.dpr}`, stats = null, timer = 0;
      worker.postMessage({ type: "init", design, v: V, map: a, fg: b, ...s0, theme: R.dark() ? "dark" : "light", cap: X.budget, policy: R7.policy, reduced: K.reduced }, [a, b]);
      const fail = (msg) => { console.error("[background]", msg); label.textContent = "the background stopped with an error, see the console"; };
      worker.onerror = (e) => fail(e.message);
      worker.onmessage = (e) => {
        const m = e.data;
        if (m.type === "ready") {
          $("spec").textContent = m.spec;
          if (m.credit) $("credit").textContent = `data: ${m.credit}`;
        } else if (m.type === "stats") {
          stats = R7.last = m; // R7.last: the latest numbers, for checking from the console
          hist.push(m.maps ? m.errPast : NaN);
          if (hist.length > HIST) hist.shift();
          label.textContent = m.maps ? m.status : `${m.status} · the network is warming up`;
        } else if (m.type === "error") fail(m.message);
      };
      X.live(() => stats);
      addEventListener("r6budget", () => worker.postMessage({ type: "cap", cap: X.budget }));
      addEventListener("r5theme", () => worker.postMessage({ type: "theme", theme: R.dark() ? "dark" : "light" }));
      addEventListener("r6truth", () => worker.postMessage({ type: "truth", on: X.truth }));
      R7.setPolicy = (p) => { R7.policy = p; worker.postMessage({ type: "policy", policy: p }); };
      addEventListener("resize", () => {
        clearTimeout(timer);
        timer = setTimeout(() => {
          const s = size(), k = `${Math.round(s.w)}x${Math.round(s.h)}x${s.dpr}`;
          if (k !== key) { key = k; worker.postMessage({ type: "size", ...s }); }
        }, 150);
      });
      document.addEventListener("visibilitychange", () => worker.postMessage({ type: document.hidden ? "pause" : "resume" }));
    },
  });
})();
