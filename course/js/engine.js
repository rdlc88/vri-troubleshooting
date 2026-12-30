/* ==========================================================
   Course engine. Reads window.COURSE (content/*.js) and renders
   one screen at a time. You shouldn't need to edit this file to
   change the story: edit the content files instead.
   ========================================================== */
(function () {
  "use strict";

  const C = window.COURSE;
  const STORE_KEY = "cnc.v1";
  const app = document.getElementById("app");

  /* ---------- helpers ---------- */
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const icon = (name, label) => `<svg class="icon" viewBox="0 0 24 24" ${label ? `role="img" aria-label="${esc(label)}"` : 'aria-hidden="true"'}>${(window.ICONS || {})[name] || ""}</svg>`;
  /* The ASL sign HELP (traced from a photo of the designer's own hands). Used wherever Moses can be asked. */
  const helpSign = `<span class="help-sign" aria-hidden="true"></span>`;
  const paras = arr => (arr || []).map(p => `<p>${esc(p)}</p>`).join("");
  const $ = sel => app.querySelector(sel);

  /* ---------- state + tracking ---------- */
  let state = { screen: null, done: [], events: [], dec: {}, badges: [], notice: {}, conf: {}, clinic: {} };
  try { state = Object.assign(state, JSON.parse(localStorage.getItem(STORE_KEY) || "{}")); } catch (e) {}
  state.dec = state.dec || {}; state.badges = state.badges || []; state.notice = state.notice || {}; state.conf = state.conf || {}; state.clinic = state.clinic || {};
  function save() { try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (e) {} }
  function track(type, data) {
    const ev = Object.assign({ type, screen: current && current.id, at: new Date().toISOString() }, data || {});
    state.events.push(ev);
    if (state.events.length > 500) state.events.shift();
    save();
    try { window.parent.postMessage({ source: "cnc-course", event: ev }, "*"); } catch (e) {}
  }
  window.CNC = { track, state: () => state, reset() { localStorage.removeItem(STORE_KEY); location.hash = ""; location.reload(); } };

  /* ---------- flatten course ---------- */
  const screens = [];
  C.acts.forEach(act => (act.chapters || []).forEach(ch => (ch.screens || []).forEach(s => {
    screens.push(Object.assign({ act, chapter: ch }, s));
  })));
  const byId = id => screens.find(s => s.id === id);
  const mainPath = screens.filter(s => !s.altOnly);
  let current = null;
  let menuOpen = false, mosesOpen = false;

  function nextOf(s) {
    if (s.next) return byId(s.next);
    const i = mainPath.indexOf(s);
    return i >= 0 ? mainPath[i + 1] : null;
  }
  function prevOf(s) {
    if (s.prev) return byId(s.prev);
    const i = mainPath.indexOf(s);
    return i > 0 ? mainPath[i - 1] : null;
  }
  function go(id) { if (id && byId(id)) location.hash = id; }

  /* ---------- chrome: top bar, menu, Moses ---------- */
  function actScreens(act) { return mainPath.filter(s => s.act === act); }

  function topbar(s) {
    if (s.type === "cover") return "";
    const list = actScreens(s.act);
    const n = Math.max(1, list.indexOf(s) + 1);
    const pct = Math.round((n / list.length) * 100);
    return `
      <header class="topbar">
        <button class="icon-btn" id="menu-btn" aria-label="Chapters" aria-expanded="${menuOpen}" aria-controls="menu">${icon("menu")}<span class="label">Chapters</span></button>
        <span class="title">${esc(C.title)}</span>
        <span class="title-m">${esc(s.act.hidden ? s.title : s.chapter.name)}</span>
        <span class="where">${esc(s.act.name)}, ${n} of ${list.length}</span>
        <span class="progress" role="progressbar" aria-label="Progress in ${esc(s.act.name)}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}"><span style="width:${pct}%"></span></span>
        <span class="spacer"></span>
        ${C.feedback && C.feedback.email ? `<a class="icon-btn" id="feedback-btn" aria-label="Feedback by email" href="mailto:${esc(C.feedback.email)}?subject=${encodeURIComponent(`Feedback: ${C.title}, "${s.title || s.id}"`)}&body=${encodeURIComponent(`Screen: ${s.title || s.id} (${s.id})\n\nMy feedback:\n`)}">${icon("pen-line")}<span class="label">Feedback</span></a>` : ""}
        <button class="icon-btn" id="moses-btn" aria-expanded="${mosesOpen}" aria-controls="moses" aria-label="Ask Moses for help">${helpSign}<span class="label">Ask Moses</span><span class="label-m">Help</span></button>
      </header>
      <div class="topbar-progress-mobile" aria-hidden="true"><span style="width:${pct}%"></span></div>`;
  }

  function menu(s) {
    if (s.type === "cover") return "";
    const items = C.acts.filter(act => !act.hidden).map(act => {
      const chapters = (act.chapters || []).map(ch => {
        const first = (ch.screens || []).find(x => !x.altOnly);
        const isCurrent = ch === s.chapter;
        const isDone = !isCurrent && first && state.done.includes(first.id);
        const locked = !first;
        const cls = isCurrent ? "current" : isDone ? "done" : "";
        const ic = isCurrent ? icon("circle", "Current") : isDone ? icon("circle-check", "Done") : locked ? icon("lock", "Not available yet") : icon("circle", "Not started");
        const note = locked ? `<span class="note">${esc(ch.note || "Coming soon")}</span>` : "";
        const attrs = isDone ? `data-go="${esc(first.id)}"` : `aria-disabled="true"`;
        return `<li><button class="item ${cls}" ${attrs} ${isCurrent ? 'aria-current="step"' : ""}>${ic}<span>${esc(ch.name)}</span>${note}</button></li>`;
      }).join("");
      return `<li><div class="act">${esc(act.name)}</div><ol>${chapters}</ol></li>`;
    }).join("");
    return `
      <nav class="menu ${menuOpen ? "open" : ""}" id="menu" aria-label="Chapters">
        <div class="panel-head"><h2>Chapters</h2><button class="icon-btn close" id="menu-close" aria-label="Close chapters">${icon("x")}</button></div>
        <ol>${items}</ol>
        <p class="note" style="margin-top:24px">Finished chapters can be revisited anytime.</p>
      </nav>`;
  }

  function moses(s) {
    if (!mosesOpen || s.type === "cover") return "";
    const hint = s.moses || C.moses.default;
    return `
      <div class="scrim" id="moses-scrim"></div>
      <aside class="moses" id="moses" role="dialog" aria-modal="true" aria-labelledby="moses-title">
        <div class="panel-head"><span></span><button class="icon-btn" id="moses-close" aria-label="Close">${icon("x")}</button></div>
        <div class="who"><img class="avatar" src="${IMG}moses.jpg" alt="" onerror="this.outerHTML='<span class=avatar aria-hidden=true>M</span>'"><div><h2 id="moses-title" style="font-size:20px;margin:0">Moses</h2><span class="note">Clinic manager and accessibility lead</span></div></div>
        <div class="hint">${paras([].concat(hint))}</div>
        <p class="note" style="margin-top:16px">${esc(C.moses.footer)}</p>
      </aside>`;
  }

  /* ---------- shared bits ---------- */
  function navButtons(s, opts) {
    opts = opts || {};
    const prev = prevOf(s), next = nextOf(s);
    const nextLabel = opts.nextLabel || s.nextLabel || "Next";
    const dark = opts.dark ? " on-night" : "";
    return `<div class="actions navbar">
      ${prev && !opts.noBack ? `<button class="btn secondary${dark}" data-go="${esc(prev.id)}">${icon("chevron-left")}Back</button>` : ""}
      ${next ? `<button class="btn${dark}" id="next-btn" data-go="${esc(next.id)}" ${opts.lockNext ? 'aria-disabled="true" disabled' : ""}>${esc(nextLabel)}${icon("arrow-right")}</button>` : ""}
      ${opts.extra || ""}
    </div>`;
  }
  function unlockNext() { const b = $("#next-btn"); if (b) { b.disabled = false; b.removeAttribute("aria-disabled"); } }

  /* A real signing video. Captions sit in the bar under the picture, so
     they never cover her hands. Nothing plays until the person asks. */
  function signVideo(v) {
    return `
      <figure class="signer" style="margin:0">
        <video id="sv" src="assets/video/${esc(v.file)}" poster="assets/video/${esc(v.still)}" preload="metadata" muted playsinline disablepictureinpicture aria-label="${esc(v.alt)}"></video>
        <button class="signer-bar" id="sv-btn" aria-label="Play: ${esc(v.label)}"><span class="signer-ic">${icon("play")}</span><span class="signer-text"><b>${esc(v.label)}</b><span>${esc(v.status)}</span></span></button>
        ${v.transcript ? `<details class="transcript"><summary>Transcript</summary><blockquote>${esc(v.transcript)}${v.draft ? '<span class="draft-flag">Draft text</span>' : ""}</blockquote></details>` : ""}
      </figure>`;
  }
  function wireVideo(s) {
    const el = $("#sv"), b = $("#sv-btn"), v = s.video;
    if (!el || !b) return;
    const ic = b.querySelector(".signer-ic"), tx = b.querySelector(".signer-text"), rest = tx.innerHTML;
    const face = (name, say) => { ic.innerHTML = icon(name); b.setAttribute("aria-label", `${say}: ${v.label}`); };
    const tr = el.addTextTrack("captions", "English", "en");
    tr.mode = "hidden";
    (v.captions || []).forEach(c => tr.addCue(new VTTCue(c.from, c.to, c.text)));
    tr.oncuechange = () => { const c = tr.activeCues && tr.activeCues[0]; if (c) tx.innerHTML = `<span class="signer-cc">${esc(c.text)}</span>`; };
    const toggle = () => { if (el.paused) { const p = el.play(); if (p) p.catch(() => {}); } else el.pause(); };
    b.onclick = toggle; el.onclick = toggle;
    el.onplay = () => { face("pause", "Pause"); track("video-play", { video: v.file }); };
    el.onpause = () => { if (!el.ended) face("play", "Play"); };
    el.onended = () => { track("video-end", { video: v.file }); tx.innerHTML = rest; face("rotate-ccw", "Replay"); el.load(); };
    el.onerror = () => { tx.innerHTML = "<b>The video didn't load.</b><span>Read the transcript below.</span>"; };
  }
  function archVideo(v) {
    if (v.file) return signVideo(v);
    const poster = v.poster ? firstFile({ file: v.poster }) : null;
    return `
      <figure style="margin:0">
        <div class="arch ${poster ? "has-poster" : ""}" role="img" aria-label="${esc(v.alt || v.label)}" ${poster ? `style="background-image:url('${IMG}${esc(poster)}')"` : ""}>
          <span class="play">${icon("play")}</span>
          <span class="what">${esc(v.label)}</span>
          <span class="status">${esc(v.status || "ASL video coming, with captions")}</span>
        </div>
        ${v.transcript ? `<details class="transcript" ${v.openTranscript ? "open" : ""}><summary>Transcript</summary><blockquote>${esc(v.transcript)}${v.draft ? '<span class="draft-flag">Draft text</span>' : ""}</blockquote></details>` : ""}
      </figure>`;
  }
  /* Scene picture at the top of an opening (night) screen */
  function hero(s) {
    return s.image ? `<figure class="pov-hero"><img src="${IMG}${esc(s.image.file)}" alt="${esc(s.image.alt)}" onerror="this.parentNode.hidden=true"></figure>` : "";
  }
  function imageSlot(text) {
    return `<div class="image-slot" role="img" aria-label="${esc(text)}">${icon("eye")}<b>Picture coming</b></div>`;
  }

  /* Scene image: shows assets/img/<file> when it exists, otherwise the placeholder. */
  const IMG = "assets/img/";
  function pic(img) {
    if (!img) return "";
    if (Array.isArray(img)) return img.map(pic).join("");
    return `<figure class="scene-pic"><img src="${IMG}${esc(img.file)}" alt="${esc(img.alt)}" onerror="this.onerror=null;this.hidden=true;this.nextElementSibling.hidden=false"><div hidden>${imageSlot(img.alt)}</div></figure>`;
  }

  /* VRI tablet, drawn in code. States: connected, frozen, glare, lost, backup.
     Uses interp-<id>.png and cam-sharai-return.png when they exist. */
  function vri(v, opts) {
    opts = opts || {};
    const st = v.state || "connected";
    const fb = f => `onerror="this.onerror=null;this.src='../assets/peeps/${f}'"`;
    const status = v.status || { connected: "Connected", connecting: "Connecting…", lagging: "Connected · weak signal", frozen: "Connected · video not updating", glare: "Connected", lost: "Connection lost", backup: "Connected · backup tablet" }[st];
    const cam = v.cam || "return";
    const wrapAttrs = opts.hotspots ? `role="group" aria-label="${esc(v.alt)}"` : `role="img" aria-label="${esc(v.alt)}"`;
    return `
      <div class="vri st-${st}" ${wrapAttrs}>
        <div class="vri-screen">
          <img class="vri-interp" src="${IMG}interp-${esc(v.interp)}.jpg" alt="" ${fb("terp.svg")}>
          <span class="vri-tag">ASL interpreter #${esc(v.interp)}</span>
          ${stateLayers(v, false)}
          <span class="vri-self ${v.chinUp ? "chin-up" : ""}"><img src="${IMG}cam-sharai-${esc(cam)}.jpg" alt="" ${fb("sharai-calm.svg")}></span>
          ${opts.hotspots || ""}
        </div>
        ${v.caption ? `<div class="vri-cc">${esc(v.caption)}</div>` : ""}
        <div class="vri-bar"><span class="dot"></span>${esc(status)}</div>
      </div>`;
  }

  function statusCard() {
    return `<div class="status-card" role="img" aria-label="Status card: Connection problem. We are pausing while we fix it.">${icon("octagon-pause")}<div><b>Connection problem.</b><span>We are pausing while we fix it.</span></div></div>`;
  }

  function cast(list) {
    if (!list) return "";
    return `<ul class="cast">${list.map(c => `<li><span class="avatar sm" aria-hidden="true">${esc(c.name[0])}</span><span><b>${esc(c.name)}</b> · ${esc(c.doing)}</span></li>`).join("")}</ul>`;
  }

  /* Time and place: one quiet line, not a chip row */
  function stamp(s) {
    return s.time ? `<p class="stamp">${icon("clock")}${esc(s.time)}${s.where ? `, ${esc(s.where)}` : ""}</p>` : "";
  }

  const BADGES = C.steps.map(x => x.name);
  function badgeStrip() {
    return `<div class="badges compact" aria-label="Badges earned: ${state.badges.length} of ${BADGES.length}"><span class="badge-count" aria-hidden="true">${icon("badge-check")}${state.badges.length} of ${BADGES.length} badges</span>${BADGES.map(b => {
      const on = state.badges.includes(b);
      return `<span class="badge ${on ? "" : "locked"}" title="${esc(b)}">${icon(on ? "badge-check" : "circle")}<span class="lbl">${esc(b)}</span><span class="sr-only">${on ? " (earned)" : " (not yet)"}</span></span>`;
    }).join("")}</div>`;
  }

  /* ==========================================================
     Picture system: ONE picture per screen.
     - HAS: picture files that exist (checked once at startup), so each
       screen knows whether to show the picture or its fallback.
     - VRI shots: content marks image.screen to place the tablet states
       (frozen, connecting, lost, weak signal) on the tablet screen
       inside the picture. SCREEN is the default box, in % of the picture.
     - Fallback when a picture is missing: the drawn tablet, or nothing.
     ========================================================== */
  const HAS = new Set();
  const SCREEN = { x: 52, y: 14, w: 40, h: 56 };
  function firstFile(img) { return img ? [].concat(img.file).find(f => HAS.has(f)) : null; }

  function stateLayers(v, onPhoto) {
    const st = v.state || "connected";
    return `
      ${st === "glare" && !onPhoto ? '<span class="vri-glare"></span>' : ""}
      ${st === "frozen" ? `${onPhoto ? '<span class="shot-dim"></span>' : ""}<span class="vri-paused">${icon("octagon-pause")}Video not updating</span>` : ""}
      ${v.caption && onPhoto ? `<span class="vri-caption">${esc(v.caption)}</span>` : ""}
      ${st === "lost" ? `<div class="vri-lost"><span class="spinner"></span><span>Reconnecting…</span><span class="vri-banner">${icon("wifi-off")}Connection lost</span></div>` : ""}
      ${st === "connecting" ? `<div class="vri-lost"><span class="spinner"></span><span>Connecting…</span>${v.waited ? `<span class="note" style="color:#D9CBB8">${esc(v.waited)}</span>` : ""}</div>` : ""}
      ${st === "lagging" ? `<span class="vri-glitch ${onPhoto ? "on-photo" : ""}" ${onPhoto ? "" : `style="background-image:url('${IMG}interp-${esc(v.interp)}.jpg')"`}></span><span class="vri-lag">${icon("wifi-off")}Video breaking up</span>` : ""}`;
  }

  function figure(s, opts) {
    opts = opts || {};
    const chipInner = opts.chip !== undefined ? opts.chip
      : (s.time ? `${icon("clock")}<span>${esc(s.time)}${s.where ? `, ${esc(s.where)}` : ""}</span>` : "");
    const chip = chipInner ? `<span class="fig-chip"${opts.chipId ? ` id="${opts.chipId}"` : ""}>${chipInner}</span>` : "";
    const img = opts.image || s.image;
    const file = firstFile(img);
    const v = opts.vri || s.vri;
    if (file) {
      let over = "";
      if (img.screen && v) {
        const b = Object.assign({}, SCREEN, typeof img.screen === "object" ? img.screen : {});
        over = `<div class="shot-screen st-${v.state || "connected"}" style="left:${b.x}%;top:${b.y}%;width:${b.w}%;height:${b.h}%">${stateLayers(v, true)}${opts.hotspots || ""}</div>`;
      }
      const group = opts.hotspots ? `role="group" aria-label="${esc(img.alt)}"` : "";
      return `<figure class="story-fig" ${group}><img src="${IMG}${esc(file)}" alt="${opts.hotspots ? "" : esc(img.alt)}">${over}${opts.overlay || ""}${chip}</figure>`;
    }
    if (v) return `<figure class="story-fig fallback">${vri(v, { hotspots: opts.hotspots })}${chip}</figure>`;
    if (opts.fallback) return `<figure class="story-fig fallback">${opts.fallback}${chip}</figure>`;
    return "";
  }

  /* Picture on top (phone) or left (desktop); text on a sheet. */
  function story(fig, sheet, opts) {
    opts = opts || {};
    if (!fig) return `<main id="main" class="col screen-enter">${opts.night ? `<div class="pov">${sheet}</div>` : sheet}</main>`;
    return `<main id="main" class="story ${opts.night ? "night" : ""} screen-enter">${fig}<div class="story-sheet ${opts.night ? "pov" : ""}">${sheet}</div></main>`;
  }

  function preloadPictures() {
    const files = new Set();
    const add = img => { if (img) [].concat(img).forEach(i => i && [].concat(i.file).forEach(f => f && files.add(f))); };
    screens.forEach(s => {
      add(s.image);
      if (s.effective) add(s.effective.image);
      if (s.video && s.video.poster) [].concat(s.video.poster).forEach(f => files.add(f));
    });
    return Promise.all([...files].map(f => new Promise(done => {
      const im = new Image(); const t = setTimeout(done, 4000);
      im.onload = () => { HAS.add(f); clearTimeout(t); done(); };
      im.onerror = () => { clearTimeout(t); done(); };
      im.src = IMG + f;
    })));
  }

  /* ---------- screen renderers ---------- */
  const R = {};

  R.cover = s => {
    const resumeId = state.screen && state.screen !== s.id && byId(state.screen) ? state.screen : null;
    return `
      <main id="main" class="wide front screen-enter">
        <div class="cover">
          ${archVideo(s.video)}
          <div>
            <p class="eyebrow">${esc(s.eyebrow)}</p>
            <h1 tabindex="-1">${esc(s.headline)}</h1>
            <p class="lede">${esc(s.lede)}</p>
            <div class="meta">${s.meta.map(m => `<span class="chip">${icon(m.icon)}${esc(m.text)}</span>`).join("")}</div>
            <div class="actions" style="margin-top:8px">
              ${resumeId ? `<button class="btn" data-go="${esc(resumeId)}">Resume${icon("arrow-right")}</button><button class="btn secondary" data-go="${esc(nextOf(s).id)}">Start over</button>`
                         : `<button class="btn" data-go="${esc(nextOf(s).id)}">Start${icon("arrow-right")}</button>`}
            </div>
            ${s.designer ? `<button class="designer-link" data-go="${esc(s.designer.go)}">${icon("hand")}<span><b>${esc(s.designer.label)}</b>${esc(s.designer.sub)}</span>${icon("chevron-right")}</button>` : ""}
            <p class="note" style="margin-top:20px">${esc(s.footnote)}</p>
            ${s.draftNote ? `<p class="draft-note">${icon("pen-line")}<span>${esc(s.draftNote)}</span></p>` : ""}
          </div>
        </div>
      </main>`;
  };

  /* ---------- Feel it: Sharai's week (night theme) ---------- */
  R.intro = s => story(figure(s), `
      <p class="eyebrow">${esc(s.eyebrow)}</p>
      <h2 tabindex="-1">${esc(s.headline)}</h2>
      ${paras(s.body)}
      <ul style="margin:0 0 12px;padding-left:20px">${s.list.map(x => `<li>${esc(x)}</li>`).join("")}</ul>
      <div class="actions">
        <button class="btn on-night" data-go="${esc(nextOf(s).id)}">${esc(s.startLabel)}${icon("arrow-right")}</button>
        <button class="btn quiet" data-go="${esc(s.textVersion)}">${icon("file-text")}${esc(s.textLabel)}</button>
      </div>`, { night: true });

  const phoneCall = s => `
    <div class="phone" role="img" aria-label="${esc(s.phoneAlt)}">
      <div class="bar"><span>2:31</span><span>VRS</span></div>
      <div class="screen-video"><img class="pv-interp" src="${IMG}interp-07462.jpg" alt="" onerror="this.remove()"><span class="label">Interpreter #07462</span><span class="self"><img src="${IMG}cam-sharai-thursday.jpg" alt="" onerror="this.remove()"></span></div>
    </div>`;
  R.vrsCall = s => story(figure(s, { fallback: phoneCall(s) }), `
      <h2 tabindex="-1">${esc(s.headline)}</h2>
      ${paras(s.body)}
      <div class="relay" id="relay" aria-live="polite"></div>
      <div id="relay-actions"><button class="btn on-night" id="relay-next">${esc(s.stepLabel)}${icon("arrow-right")}</button></div>
      <div id="relay-done" hidden>${paras(s.after)}${navButtons(s, { dark: true })}</div>`, { night: true });
  R.vrsCall.mount = s => {
    let i = 0;
    const box = $("#relay"), btn = $("#relay-next");
    function step() {
      const line = s.lines[i++];
      box.insertAdjacentHTML("beforeend", `<div class="line ${line.you ? "you" : ""} reveal"><span class="who">${esc(line.who)}</span>${esc(line.text)}</div>`);
      if (i >= s.lines.length) { $("#relay-actions").hidden = true; $("#relay-done").hidden = false; track("vrs-call-complete"); }
    }
    btn.onclick = step;
  };

  /* Waiting for a confirmation: one tap, then two days pass by themselves.
     The clock shows on the picture (or on the drawn phone if no picture). */
  const phoneLock = s => `
    <div class="phone" aria-hidden="true">
      <div class="bar"><span></span><span>●●●</span></div>
      <div class="lock"><span class="time" id="pw-time">${esc(s.checks[0].time)}</span><span class="day" id="pw-day">${esc(s.checks[0].day)}</span>
        <div class="notif">${icon("mail-x")}<span>No new messages</span></div></div>
    </div>`;
  R.phoneWait = s => story(
    figure(s, { chip: `${icon("hourglass")}<span id="pw-chip">${esc(s.checks[0].day)}, ${esc(s.checks[0].time)}</span>`, fallback: phoneLock(s) }), `
      <h2 tabindex="-1">${esc(s.headline)}</h2>
      ${paras(s.body)}
      <p class="sr-only" id="pw-live" aria-live="polite"></p>
      <ul class="wait-log" id="pw-log"></ul>
      <div class="actions" id="pw-actions"><button class="btn on-night" id="pw-check">${icon("rotate-ccw")}${esc(s.checkLabel)}</button></div>
      <div id="pw-done" hidden>${paras(s.after)}${navButtons(s, { dark: true })}</div>`, { night: true });
  R.phoneWait.mount = s => {
    const still = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
    const show = c => {
      const t = $("#pw-time"), d = $("#pw-day"), chip = $("#pw-chip");
      if (t) t.textContent = c.time; if (d) d.textContent = c.day; if (chip) chip.textContent = `${c.day}, ${c.time}`;
      if (c.result) $("#pw-log").insertAdjacentHTML("beforeend", `<li class="reveal"><span class="t">${esc(c.day)}, ${esc(c.time)}</span>${esc(c.result)}</li>`);
    };
    const finish = () => {
      $("#pw-live").textContent = `Two days pass. ${s.checks.filter(c => c.result).map(c => `${c.day}, ${c.time}: ${c.result}`).join(" ")}`;
      $("#pw-done").hidden = false; track("phone-wait-complete");
      const h = $("#pw-done p"); if (h) { h.setAttribute("tabindex", "-1"); h.focus({ preventScroll: true }); }
    };
    $("#pw-check").onclick = () => {
      $("#pw-actions").hidden = true;
      const rest = s.checks.slice(1);
      if (still) { rest.forEach(show); finish(); return; }
      rest.forEach((c, n) => setTimeout(() => { show(c); if (n === rest.length - 1) setTimeout(finish, 500); }, 650 * (n + 1)));
    };
  };

  R.frontDesk = s => story(
    figure(s, { fallback: `<div class="glass" role="img" aria-label="${esc(s.glassAlt)}">${esc(s.glassText)}</div>` }), `
      <div class="speech" aria-label="What you catch of Hannah's speech: almost nothing">${s.speech}</div>
      <h2 tabindex="-1">${esc(s.headline)}</h2>
      ${paras(s.body)}
      ${navButtons(s, { dark: true })}`, { night: true });

  R.notepad = s => story(figure(s), `
      <h2 tabindex="-1">${esc(s.headline)}</h2>
      ${paras(s.body)}
      <form class="notepad" id="np-form" autocomplete="off">
        <label for="np-name">${esc(s.prompt)}</label>
        <input id="np-name" name="np-name" type="text" maxlength="40" placeholder="${esc(s.placeholder)}">
        <div class="actions" style="margin-top:16px"><button class="btn" type="submit">${icon("pen-line")}${esc(s.slideLabel)}</button></div>
        <p class="note" id="np-error" role="alert" style="color:var(--terracotta);margin:8px 0 0"></p>
      </form>
      <div id="np-after" hidden aria-live="polite"></div>
      <div id="np-nav" hidden>${navButtons(s, { dark: true })}</div>`, { night: true });
  R.notepad.mount = s => {
    $("#np-form").onsubmit = e => {
      e.preventDefault();
      const input = $("#np-name");
      const v = input.value.trim();
      if (!v) { $("#np-error").textContent = s.emptyError; input.focus(); return; }
      $("#np-error").textContent = "";
      input.readOnly = true;
      e.submitter && (e.submitter.disabled = true);
      $("#np-after").innerHTML = paras(s.after);
      $("#np-after").hidden = false; $("#np-nav").hidden = false;
      track("notepad-written");
    };
    $("#np-name").addEventListener("input", () => { $("#np-error").textContent = ""; });
  };

  R.waiting = s => story(
    figure(s, { chip: `${icon("clock")}<span id="wt-chip">${esc(s.ticks[0].time)}</span>`, fallback: `<div class="clock-face" aria-hidden="true">${esc(s.ticks[0].time)}</div>` }), `
      <h2 tabindex="-1">${esc(s.headline)}</h2>
      ${paras(s.body)}
      <p class="sr-only" id="wt-live" aria-live="polite"></p>
      <ul class="wait-log" id="wt-log"></ul>
      <div class="actions" id="wt-actions"><button class="btn on-night" id="wt-btn">${icon("eye")}${esc(s.watchLabel)}</button></div>
      <div id="wt-done" hidden>${paras(s.after)}${navButtons(s, { dark: true })}</div>`, { night: true });
  R.waiting.mount = s => {
    let i = 1;
    $("#wt-btn").onclick = () => {
      const t = s.ticks[i];
      const chip = $("#wt-chip"); if (chip) chip.textContent = t.time;
      const face = app.querySelector(".clock-face"); if (face) face.textContent = t.time;
      $("#wt-log").insertAdjacentHTML("beforeend", `<li class="reveal"><span class="t">${esc(t.time)}</span>${esc(t.text)}</li>`);
      $("#wt-live").textContent = `${t.time}. ${t.text}`;
      i++;
      if (i >= s.ticks.length) { $("#wt-actions").hidden = true; $("#wt-done").hidden = false; track("waiting-complete"); }
    };
  };

  R.storyText = s => `
    <main id="main" class="col screen-enter">
      <p class="eyebrow">${esc(s.eyebrow)}</p>
      <h2 tabindex="-1">${esc(s.headline)}</h2>
      <div class="story-text">${s.parts.map(p => `<p class="time">${esc(p.time)}</p>${paras(p.text)}`).join("")}</div>
      ${navButtons(s)}
    </main>`;

  R.asl = s => `
    <main id="main" class="wide screen-enter">
      <div class="cover">
        ${archVideo(Object.assign({ openTranscript: true }, s.video))}
        <div>
          <p class="eyebrow">${esc(s.eyebrow)}</p>
          <h2 tabindex="-1">${esc(s.headline)}</h2>
          ${paras(s.body)}
          ${navButtons(s)}
        </div>
      </div>
    </main>`;

  R.pauseThink = s => `
    <main id="main" class="col screen-enter">
      <p class="eyebrow">${esc(s.eyebrow)}</p>
      <h2 tabindex="-1" class="sr-only">Pause and think</h2>
      <div class="pause-think">
        <p class="q">${esc(s.question)}</p>
        ${paras(s.body)}
        <label for="pt-text" class="note" style="display:block;margin:12px 0 6px">${esc(s.inputLabel)}</label>
        <textarea id="pt-text" rows="3" style="width:100%;font:inherit;padding:10px;border:1.5px solid var(--line);border-radius:10px;background:var(--cream)"></textarea>
      </div>
      ${navButtons(s)}
    </main>`;
  R.pauseThink.mount = s => {
    const nb = $("#next-btn");
    if (nb) nb.addEventListener("click", () => {
      const t = $("#pt-text").value.trim();
      track("reflection", { answered: !!t, length: t.length });
    }, { capture: true });
  };

  /* The point: the one message and the four moves (end of Feel it) */
  R.promise = s => `
    <main id="main" class="col screen-enter">
      <p class="eyebrow">${esc(s.eyebrow)}</p>
      <h2 tabindex="-1" class="message">${esc(C.message.line)}</h2>
      <p class="lede">${esc(C.message.sub)}</p>
      ${moves()}
      ${s.objective ? `<details class="objective-more"><summary>What you'll be able to do</summary><p>${esc(s.objective)}</p></details>` : ""}
      ${paras(s.body)}
      ${s.mosesIntro ? `<div class="moses-intro"><img src="${IMG}moses.jpg" alt="" onerror="this.hidden=true"><p><b>Meet Moses,</b> ${esc(s.mosesIntro)}</p>${helpSign}</div>` : ""}
      ${navButtons(s)}
    </main>`;

  /* ---------- Confidence: the same question before and after ---------- */
  const SCALE = ["Not at all", "A little", "Somewhat", "Mostly", "Completely"];
  R.confidence = s => {
    const v = state.conf[s.key];
    const before = state.conf.before;
    return `
    <main id="main" class="col screen-enter">
      <p class="eyebrow">${esc(s.eyebrow)}</p>
      <h2 tabindex="-1">${esc(s.headline)}</h2>
      <fieldset class="scale"><legend>${esc(C.confidence.question)}</legend>
        ${SCALE.map((l, i) => `<label class="scale-opt"><input type="radio" name="conf" value="${i + 1}" ${v === i + 1 ? "checked" : ""}><span class="n">${i + 1}</span><span class="l">${esc(l)}</span></label>`).join("")}
      </fieldset>
      <p class="note" id="conf-out" aria-live="polite">${s.key === "after" && before && v ? changeLine(before, v) : esc(s.note || "")}</p>
      ${navButtons(s)}
    </main>`;
  };
  function changeLine(b, a) {
    return a > b ? `Before: ${b} of 5. Now: ${a} of 5. That's the change this course is for.` : `Before: ${b} of 5. Now: ${a} of 5. Thanks for being honest. The card on the next screen helps.`;
  }
  R.confidence.mount = s => {
    app.querySelectorAll('input[name="conf"]').forEach(r => r.addEventListener("change", () => {
      const n = +r.value; state.conf[s.key] = n; save();
      track("confidence", { when: s.key, value: n });
      if (s.key === "after" && state.conf.before) $("#conf-out").textContent = changeLine(state.conf.before, n);
    }));
  };

  /* ---------- Keep it: your clinic card (stays on this device) ---------- */
  R.clinicCard = s => `
    <main id="main" class="col screen-enter">
      <p class="eyebrow">${esc(s.eyebrow)}</p>
      <h2 tabindex="-1">${esc(s.headline)}</h2>
      ${paras(s.body)}
      <form id="cc-form" class="cc-form" autocomplete="off">
        ${s.fields.map(f => `<label for="cc-${f.id}">${esc(f.label)}</label><input id="cc-${f.id}" data-f="${f.id}" type="text" maxlength="80" placeholder="${esc(f.placeholder)}" value="${esc(state.clinic[f.id] || "")}">`).join("")}
      </form>
      <section class="vri-card printable" aria-label="Your VRI card">
        <p class="kicker">${icon("octagon-pause")}When the video interpreter fails</p>
        <ol class="vri-card-steps">${C.steps.map(x => `<li><b>${esc(x.name)}</b> <span>${esc(x.card || x.line)}</span></li>`).join("")}</ol>
        <dl>${s.fields.map(f => `<div><dt>${esc(f.label)}</dt><dd id="cc-out-${f.id}">${esc(state.clinic[f.id] || "—")}</dd></div>`).join("")}</dl>
        <p class="note">${esc(C.message.line)}</p>
      </section>
      <p class="print-row"><button class="btn secondary" id="cc-print">${icon("file-text")}Print or save</button></p>
      <p class="note">${esc(s.privacy)}</p>
      ${navButtons(s)}
    </main>`;
  R.clinicCard.mount = s => {
    app.querySelectorAll("#cc-form input").forEach(i => i.addEventListener("input", () => {
      const k = i.getAttribute("data-f"); state.clinic[k] = i.value.trim(); save();
      $(`#cc-out-${k}`).textContent = state.clinic[k] || "—";
    }));
    $("#cc-form").onsubmit = e => e.preventDefault();
    $("#cc-print").onclick = () => { track("clinic-card", { filled: Object.values(state.clinic).filter(Boolean).length }); window.print(); };
  };

  /* ---------- Keep it: certificate ---------- */
  R.certificate = s => {
    const today = new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
    const name = state.learnerName || "";
    return `
    <main id="main" class="col screen-enter">
      <p class="eyebrow">${esc(s.eyebrow)}</p>
      <h2 tabindex="-1">${esc(s.headline)}</h2>
      <form id="ct-form" class="cc-form" autocomplete="off">
        <label for="ct-name">${esc(s.nameLabel)}</label>
        <input id="ct-name" type="text" maxlength="60" value="${esc(name)}" placeholder="First and last name">
      </form>
      <section class="certificate printable" aria-label="Certificate of completion">
        <span class="pause" aria-hidden="true"><i></i><i></i></span>
        <p class="kicker">Certificate of completion</p>
        <p class="cert-name" id="ct-out">${esc(name || "Your name")}</p>
        <p>completed</p>
        <p class="cert-course">${esc(C.title)}</p>
        <p class="cert-can-title">${esc(s.canTitle)}</p>
        <ul class="cert-can">${C.steps.map(x => `<li>${icon("check")}<span>${esc(x.can)}</span></li>`).join("")}</ul>
        <p class="cert-moves">${esc(s.length)}</p>
        <p class="cert-foot">${esc(today)}<br>${esc(s.studio)}</p>
      </section>
      <p class="note">${esc(s.note)}</p>
      <div class="actions navbar">
        <button class="btn" id="ct-print">${icon("file-text")}Print or save</button>
        <button class="btn secondary" data-go="${esc(screens[0].id)}">${icon("book-open")}Back to cover</button>
      </div>
    </main>`;
  };
  R.certificate.mount = s => {
    if (!state.completed) { state.completed = new Date().toISOString(); save(); track("course-complete", { badges: state.badges.length, confBefore: state.conf.before, confAfter: state.conf.after }); }
    $("#ct-name").addEventListener("input", e => { state.learnerName = e.target.value.trim(); save(); $("#ct-out").textContent = state.learnerName || "Your name"; });
    $("#ct-form").onsubmit = e => e.preventDefault();
    $("#ct-print").onclick = () => { track("certificate-print"); window.print(); };
  };

  function moves() {
    return `<ol class="moves">${C.steps.map((x, i) => `<li><span class="n" aria-hidden="true">${i + 1}</span><span><b>${esc(x.name)}</b>${esc(x.line)}</span></li>`).join("")}</ol>`;
  }

  /* Text with [clinic fill-ins]: escaped, and each [bracket] is marked so a
     clinic can see what to customize before launch. */
  const rich = t => esc(t).replace(/\[([^\]]+)\]/g, '<mark class="fill" title="Your clinic fills this in">$1</mark>');

  /* ---------- Learn it: the rule for one move ----------
     The rule (one line), up to 3 checks, what to say, an optional
     "not a substitute" line, and one ungraded quick check. */
  R.rule = s => `
    <main id="main" class="col lime screen-enter">
      <p class="eyebrow">${esc(s.eyebrow)}</p>
      <h2 tabindex="-1" class="rule">${esc(s.headline)}</h2>
      ${s.list ? `<p class="kicker">${esc(s.list.title)}</p><ul class="checks">${s.list.items.map(i => `<li>${icon("check")}<span>${rich(i)}</span></li>`).join("")}</ul>` : ""}
      ${s.say ? `<div class="say">${s.say.map(x => `<p class="to">${esc(x.to)}</p><blockquote>${rich(x.text)}</blockquote>`).join("")}</div>` : ""}
      ${s.showCard ? `<p class="kicker">The status card</p>${statusCard()}` : ""}
      ${s.note ? `<p class="not-sub">${icon("octagon-pause")}<span>${rich(s.note)}</span></p>` : ""}
      ${s.list && s.list.items.some(i => /\[[^\]]+\]/.test(i)) ? `<p class="note"><mark class="fill">Highlighted</mark> = your clinic's own contacts, filled in before launch.</p>` : ""}
      ${s.check ? checkBlock(s.check) : ""}
      ${navButtons(s)}
    </main>`;
  R.rule.mount = s => mountCheck(s);

  /* Ungraded quick check: commit to an answer first, then see why.
     Used on story moments (ask before teaching). Next unlocks after a pick. */
  function checkBlock(c) {
    return `
      <section class="check" aria-labelledby="qc-q">
        <p class="kicker">You decide (not graded)</p>
        <h3 id="qc-q">${esc(c.question)}</h3>
        <div class="choices">
          ${c.choices.map((x, i) => `<div class="qt-item"><button class="choice" data-i="${i}" aria-expanded="false" aria-controls="qt-fb-${i}"><span class="c-label">${esc(x.label)}</span></button>
            <div class="qt-fb ${x.best ? "good" : ""}" id="qt-fb-${i}" hidden><p><b class="verdict">${icon(x.best ? "check" : "rotate-ccw")}${x.best ? "That works." : "Not quite."}</b>${esc(x.feedback)}</p></div></div>`).join("")}
        </div>
      </section>`;
  }
  function mountCheck(s) {
    if (!s.check) return;
    app.querySelectorAll(".choice[data-i]").forEach(b => b.addEventListener("click", () => {
      const i = +b.getAttribute("data-i"), fb = $(`#qt-fb-${i}`);
      if (!fb.hidden) return;
      fb.hidden = false; fb.classList.add("reveal");
      b.classList.add("picked"); b.setAttribute("aria-expanded", "true");
      unlockNext(); const h = $("#qc-hint"); if (h) h.hidden = true;
      track("quick-check", { screen: s.id, choice: s.check.choices[i].label, best: !!s.check.choices[i].best });
    }));
  }

  /* ---------- Learn it: signs for the tech ----------
     Real ASL, signed by a Deaf signer on video. No drawn handshapes. */
  R.signs = s => `
    <main id="main" class="col lime screen-enter">
      <p class="eyebrow">${esc(s.eyebrow)}</p>
      <h2 tabindex="-1" class="rule">${esc(s.headline)}</h2>
      ${paras(s.body)}
      <ol class="sign-cards">${s.signs.map(x => `
        <li class="sign-card">
          <div class="sign-video" role="img" aria-label="Video placeholder: ${esc(x.gloss)} in ASL">${icon("play")}<span>Video coming</span></div>
          <div><b class="gloss">${esc(x.gloss)}</b><span>${esc(x.use)}</span></div>
        </li>`).join("")}</ol>
      <p class="not-sub">${icon("octagon-pause")}<span>${esc(s.note)}</span></p>
      ${navButtons(s)}
    </main>`;

  /* ---------- Learn it: summary and printable quick reference ---------- */
  R.summary = s => `
    <main id="main" class="col screen-enter">
      <p class="eyebrow">${esc(s.eyebrow)}</p>
      <h2 tabindex="-1" class="message">${esc(C.message.line)}</h2>
      ${moves()}
      <section class="quickref printable" aria-labelledby="qr-title">
        <p class="kicker">Quick reference</p>
        <h3 id="qr-title">${esc(s.card.title)}</h3>
        <ul>${s.card.items.map(i => `<li>${icon("octagon-pause")}<span>${rich(i)}</span></li>`).join("")}</ul>
        <p class="note">${rich(s.card.footer)}</p>
      </section>
      <p class="print-row"><button class="btn secondary" id="print-btn">${icon("file-text")}Print it</button></p>
      ${navButtons(s)}
    </main>`;
  R.summary.mount = s => { $("#print-btn").onclick = () => { track("print-quickref"); window.print(); }; };

  /* ---------- Prove it: story scenes ---------- */
  R.scene = s => {
    const msg = s.phoneText ? `<div class="fig-message" role="img" aria-label="Text message: ${esc(s.phoneText)}"><span class="from">Clinic ${esc((s.phoneDay || "").toLowerCase())}</span>${esc(s.phoneText)}</div>` : "";
    const phoneFallback = s.phoneText ? `<div class="phone" role="img" aria-label="Sharai's phone shows a text: ${esc(s.phoneText)}"><div class="bar"><span>10:14</span><span>●●●</span></div><div class="lock"><span class="time">10:14</span><span class="day">${esc(s.phoneDay || "")}</span><div class="notif text-msg">${icon("message-square-x")}<span>${esc(s.phoneText)}</span></div></div></div>` : "";
    const fig = figure(s, { overlay: msg, fallback: phoneFallback });
    const sheet = `
      ${s.bridge ? `<p class="bridge">${icon("eye")}<span>${esc(s.bridge)}</span></p>` : ""}
      <p class="eyebrow">${esc(s.eyebrow)}</p>
      ${fig ? "" : stamp(s)}
      <h2 tabindex="-1">${esc(s.headline)}</h2>
      ${paras(s.body)}
      ${s.chartNote ? `<div class="chart-note"><span class="note">Chart note, last visit</span>${esc(s.chartNote)}</div>` : ""}
      ${paras(s.after)}
      ${cast(s.cast)}
      ${s.takeaway ? `<p class="takeaway small">${esc(s.takeaway)}</p>` : ""}
      ${s.check ? checkBlock(s.check) : ""}
      ${navButtons(s, { lockNext: !!s.check })}`;
    return story(fig, sheet);
  };
  R.scene.mount = s => mountCheck(s);

  /* ---------- Prove it: tap what you notice ---------- */
  R.notice = s => {
    const found = state.notice[s.id] || [];
    const isOn = it => found.includes(it.id);
    const hot = s.items.filter(it => it.area).map(it =>
      `<button class="hot area-${esc(it.area)} ${isOn(it) ? "found" : ""}" data-item="${esc(it.id)}" aria-pressed="${isOn(it)}" aria-label="${esc(it.label)}"><span class="hot-dot" aria-hidden="true">+</span></button>`).join("");
    const tiles = s.items.filter(it => !it.area).map(it =>
      `<li><button class="tile ${isOn(it) ? "found" : ""}" data-item="${esc(it.id)}" aria-pressed="${isOn(it)}">${icon(it.icon || "eye")}<span>${esc(it.label)}</span></button></li>`).join("");
    const enough = found.filter(id => !s.items.find(i => i.id === id).decoy).length >= (s.min || 2);
    const sheet = `
      <div class="dec-top"><p class="eyebrow">${esc(s.eyebrow)}</p>${badgeStrip()}</div>
      <h2 tabindex="-1">${esc(s.headline)}</h2>
      ${paras(s.body)}
      <p class="ask-line">${icon("eye")}<b>${esc(s.ask)}</b></p>
      <p class="note">Tap the tablet screen, or the items below.</p>
      <ul class="tiles">${tiles}</ul>
      <p class="note" id="nt-count" aria-live="polite"></p>
      <ul class="notice-log" id="nt-log">${found.map(id => noteItem(s.items.find(i => i.id === id))).join("")}</ul>
      ${navButtons(s, { lockNext: !enough })}`;
    return story(figure(s, { hotspots: hot }), sheet);
  };
  function noteItem(it) {
    return `<li class="reveal ${it.decoy ? "decoy" : ""}"><b>${esc(it.label)}</b>${esc(it.note)}</li>`;
  }
  R.notice.mount = s => {
    const min = s.min || 2;
    const real = () => (state.notice[s.id] || []).filter(id => !s.items.find(i => i.id === id).decoy).length;
    const count = () => {
      const n = real();
      $("#nt-count").textContent = n >= min ? `You found ${n} things that matter. Keep looking, or continue.` : `Find at least ${min} things that could get in the way.`;
    };
    count();
    app.querySelectorAll("[data-item]").forEach(b => b.addEventListener("click", () => {
      const id = b.getAttribute("data-item");
      const list = state.notice[s.id] = state.notice[s.id] || [];
      if (list.includes(id)) return;
      list.push(id); save();
      const it = s.items.find(i => i.id === id);
      track("notice-find", { item: id, decoy: !!it.decoy });
      app.querySelectorAll(`[data-item="${id}"]`).forEach(x => { x.classList.add("found"); x.setAttribute("aria-pressed", "true"); });
      $("#nt-log").insertAdjacentHTML("beforeend", noteItem(it));
      count();
      if (real() >= min) unlockNext();
    }));
  };

  /* ---------- Prove it: decisions ----------
     Two choices: the effective one and one ineffective one. After each
     ineffective pick, the retry swaps in the next ineffective choice. */
  function decState(s) {
    let d = state.dec[s.id];
    if (!d) d = state.dec[s.id] = { wrongs: 0, tries: [], earned: false, pick: null, order: null };
    if (!d.order) {
      const w = "w" + (d.wrongs % s.ineffective.length);
      d.order = Math.random() < 0.5 ? ["e", w] : [w, "e"];
      save();
    }
    return d;
  }
  const choiceOf = (s, k) => k === "e" ? s.effective : s.ineffective[+k.slice(1)];

  /* Sharai's face carries the consequence. Faces are cropped from her
     character sheet: neutral, worried, unsure, relieved. */
  function reaction(mood, text) {
    const alt = { worried: "Sharai looks worried.", unsure: "Sharai looks unsure.", relieved: "Sharai smiles gently.", neutral: "Sharai waits." }[mood];
    return `<figure class="reaction"><img src="${IMG}sharai-${mood}.jpg" alt="${esc(alt)}" onerror="this.parentNode.hidden=true"><figcaption><b>Sharai</b>${esc(text || alt)}</figcaption></figure>`;
  }

  function decResult(s, d) {
    if (!d.pick) return "";
    const c = choiceOf(s, d.pick);
    if (d.pick === "e") return `
      <div class="result good reveal" tabindex="-1">
        <p class="verdict">${icon("check")}That works.</p>
        ${reaction("relieved", c.sharai)}
        <p class="eyebrow">What happens</p>
        ${c.statusCard ? statusCard() : ""}
        ${paras(c.consequence)}
        ${s.badge ? `<p class="earned">${icon("badge-check")}Badge earned: <b>${esc(s.badge)}</b></p>` : ""}
        <p class="feedback">${esc(c.feedback)}</p>
      </div>`;
    return `
      <div class="result reveal" tabindex="-1">
        <p class="verdict">${icon("rotate-ccw")}Not quite.</p>
        ${reaction(c.mood || "worried", c.sharai)}
        <p class="eyebrow">What happens</p>
        ${paras(c.consequence)}
        <p class="feedback">${esc(c.lesson)}</p>
        <div class="actions" style="margin-top:12px"><button class="btn" id="retry">${icon("rotate-ccw")}Try again</button></div>
      </div>`;
  }

  R.decision = s => {
    const d = decState(s);
    const after = d.pick === "e" && s.effective.vriAfter;
    const v = after ? Object.assign({}, s.vri, s.effective.vriAfter) : s.vri;
    const img = after && s.effective.image && firstFile(s.effective.image) ? s.effective.image : s.image;
    const btns = d.order.map(k => {
      const c = choiceOf(s, k);
      const picked = d.pick === k;
      return `<button class="choice ${picked ? "picked" : ""}" data-k="${k}" ${d.pick ? "disabled" : ""} aria-pressed="${picked}">
        <span class="c-label">${esc(c.label)}</span>${c.detail ? `<span class="c-detail">${esc(c.detail)}</span>` : ""}</button>`;
    }).join("");
    const sheet = `
      <div class="dec-top"><p class="eyebrow">${esc(s.eyebrow)}</p>${badgeStrip()}</div>
      <h2 tabindex="-1">${esc(s.headline)}</h2>
      ${paras(s.setup)}
      <h3 id="ask" tabindex="-1" class="ask-line">What do you do?</h3>
      <div class="choices" role="group" aria-labelledby="ask">${btns}</div>
      <div id="dec-result">${decResult(s, d)}</div>
      ${navButtons(s, { lockNext: !d.earned })}`;
    return story(figure(s, { vri: v, image: img }), sheet);
  };
  R.decision.mount = s => {
    const d = decState(s);
    app.querySelectorAll(".choice").forEach(b => b.addEventListener("click", () => {
      if (d.pick) return;
      const k = b.getAttribute("data-k");
      const ok = k === "e";
      d.pick = k;
      d.tries.push({ choice: k, effective: ok });
      if (ok) { d.earned = true; if (s.badge && !state.badges.includes(s.badge)) state.badges.push(s.badge); }
      else d.wrongs++;
      save();
      track("decision", { decision: s.id, badge: s.badge, choice: choiceOf(s, k).label, effective: ok, attempt: d.tries.length });
      if (ok) track("badge-earned", { badge: s.badge });
      render();
      const r = $("#dec-result .result"); if (r) { r.focus({ preventScroll: true }); r.scrollIntoView({ block: "nearest", behavior: "smooth" }); }
    }));
    const rt = $("#retry");
    if (rt) rt.onclick = () => {
      d.pick = null; d.order = null; save();
      track("decision-retry", { decision: s.id });
      render();
      const a = $("#ask"); if (a) { a.focus({ preventScroll: true }); a.scrollIntoView({ block: "center", behavior: "smooth" }); }
    };
  };

  /* ---------- Prove it: results ---------- */
  R.results = s => {
    const decs = screens.filter(x => x.type === "decision" && x.badge);
    const rows = decs.map(x => {
      const d = state.dec[x.id];
      const tries = d ? d.tries.length : 0;
      const firstOk = d && d.earned ? d.tries.findIndex(t => t.effective) + 1 : 0;
      const how = !d || !d.earned ? "Not finished" : firstOk === 1 ? "First try" : `On try ${firstOk}`;
      return `<tr><th scope="row">${esc(x.title)}</th><td>${d && d.earned ? `<span class="badge">${icon("badge-check")}${esc(x.badge)}</span>` : `<span class="badge locked">${esc(x.badge)}</span>`}</td><td>${esc(how)}</td></tr>`;
    }).join("");
    return `
      <main id="main" class="col screen-enter">
        <p class="eyebrow">${esc(s.eyebrow)}</p>
        <h2 tabindex="-1">${esc(s.headline)}</h2>
        ${paras(s.body)}
        <table class="results"><thead><tr><th scope="col">Decision</th><th scope="col">Badge</th><th scope="col">Result</th></tr></thead><tbody>${rows}</tbody></table>
        ${s.note ? `<p class="note">${esc(s.note)}</p>` : ""}
        <div class="card" style="margin-top:20px"><p style="margin:0"><strong>${esc(s.nextTitle)}</strong></p><p class="note" style="margin:4px 0 0">${esc(s.nextText)}</p></div>
        <p class="print-row" style="margin-top:24px"><button class="btn secondary" id="replay">${icon("rotate-ccw")}Replay the return visit</button></p>
        ${navButtons(s)}
      </main>`;
  };
  R.results.mount = s => {
    $("#replay").onclick = () => {
      screens.filter(x => x.type === "decision").forEach(x => delete state.dec[x.id]);
      screens.filter(x => x.type === "notice").forEach(x => delete state.notice[x.id]);
      state.badges = [];
      save(); track("replay-prove-it");
      go(s.replay);
    };
  };

  /* ---------- render ---------- */
  function render() {
    const id = decodeURIComponent(location.hash.slice(1));
    const s = byId(id) || screens[0];
    const changed = current !== s;
    current = s;
    if (changed) {
      menuOpen = false; mosesOpen = false;
      if (s.type !== "cover") state.screen = s.id; // keep the place for Resume
      if (!state.done.includes(s.id)) state.done.push(s.id);
      save();
      track("view");
    }
    const r = R[s.type];
    app.innerHTML = `
      <a class="skip-link" href="#main">Skip to content</a>
      ${topbar(s)}
      <div class="shell ${s.type === "cover" ? "" : "with-menu"}">
        ${menu(s)}
        ${r ? r(s) : `<main id="main" class="col"><p>Unknown screen type: ${esc(s.type)}</p></main>`}
      </div>
      ${menuOpen ? '<div class="scrim" id="menu-scrim"></div>' : ""}
      ${moses(s)}`;
    if (!changed) { const m = app.querySelector("main.screen-enter"); if (m) m.classList.remove("screen-enter"); }
    document.title = `${s.title || s.headline || C.title} · ${C.title}`;
    wire();
    if (s.video) wireVideo(s);
    if (r && r.mount) r.mount(s);
    if (changed) {
      window.scrollTo(0, 0);
      const h = app.querySelector("main h1, main h2");
      if (h) { h.setAttribute("tabindex", "-1"); h.focus({ preventScroll: true }); }
    }
  }

  function wire() {
    app.querySelectorAll("[data-go]").forEach(b => b.addEventListener("click", e => {
      if (b.disabled) return;
      go(b.getAttribute("data-go"));
    }));
    /* The address after # picks the screen, so the skip link moves focus itself */
    const sk = $(".skip-link"), mn = $("#main");
    if (sk && mn) sk.onclick = e => { e.preventDefault(); mn.setAttribute("tabindex", "-1"); mn.focus(); mn.scrollIntoView(); };
    const mb = $("#menu-btn");
    if (mb) mb.onclick = () => { menuOpen = !menuOpen; mosesOpen = false; render(); if (menuOpen) { const c = $("#menu-close"); (c && getComputedStyle(c).display !== "none" ? c : $("#menu .item")).focus(); } };
    const mc = $("#menu-close"); if (mc) mc.onclick = () => { menuOpen = false; render(); $("#menu-btn").focus(); };
    const ms = $("#menu-scrim"); if (ms) ms.onclick = () => { menuOpen = false; render(); };
    const ob = $("#moses-btn");
    if (ob) ob.onclick = () => { mosesOpen = true; menuOpen = false; track("ask-moses"); render(); $("#moses-close").focus(); };
    const oc = $("#moses-close"); if (oc) oc.onclick = () => { mosesOpen = false; render(); $("#moses-btn").focus(); };
    const os = $("#moses-scrim"); if (os) os.onclick = () => { mosesOpen = false; render(); $("#moses-btn").focus(); };
  }

  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && (menuOpen || mosesOpen)) {
      const which = mosesOpen ? "#moses-btn" : "#menu-btn";
      menuOpen = false; mosesOpen = false; render();
      const b = $(which); if (b) b.focus();
    }
  });
  window.addEventListener("hashchange", render);
  preloadPictures().then(render);
})();
