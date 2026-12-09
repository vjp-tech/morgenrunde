/* Morgenrunde – Logik */
(function () {
"use strict";

const START = new Date(2026, 10, 24); // erster Tag: 24. November 2026
const COLORS = { R: "#d64034", B: "#3484cc", Y: "#f0be28", G: "#3c9650", O: "#ec7e24" };
const SECTIONS = ["gym", "math", "quiz", "english", "show", "diary"];
const TITLES = { extra: "Zusatzübung mit Zettel", gym: "Gehirngymnastik", math: "Kopfrechnen", quiz: "Lesen & Verstehen", english: "Englisch", show: "Die Gewinnleiter", diary: "Was war gestern?" };

/* ---------- Speicher ---------- */
const KEY = "morgenrunde-v1";
let state = {};
try { state = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { state = {}; }
state.days = state.days || {};
state.gymLevel = state.gymLevel || {};
state.diary = state.diary || {};
state.gymMode = state.gymMode || "sheet";
state.readCat = state.readCat || "geschichte";
state.readLvl = state.readLvl || "mittel";
state.showLvl = state.showLvl || "mittel";
state.font = state.font || 1;
if (state.sound === undefined) state.sound = true;
function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} }

/* ---------- Datum ---------- */
function midnight(d) { return new Date(d.getFullYear(), d.getMonth(), d.getDate()); }
function dkey(d) { return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
const params = new URLSearchParams(location.search);
let TODAY = midnight(new Date());
if (params.has("tag")) TODAY = new Date(START.getTime() + (+params.get("tag")) * 86400000);
const DKEY = dkey(TODAY);
const YDATE = new Date(TODAY.getTime() - 86400000);
const YKEY = dkey(YDATE);
const DI = Math.max(0, Math.round((TODAY - START) / 86400000));
function mod(a, n) { return ((a % n) + n) % n; }
const day = state.days[DKEY] = state.days[DKEY] || {};

/* ---------- Zufall (pro Tag gleich) ---------- */
function hash(s) { let h = 1779033703 ^ s.length; for (let i = 0; i < s.length; i++) { h = Math.imul(h ^ s.charCodeAt(i), 3432918353); h = h << 13 | h >>> 19; } return h >>> 0; }
function rng(seed) { let a = hash(String(seed)); return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function rint(r, a, b) { return a + Math.floor(r() * (b - a + 1)); }
function pick(r, arr) { return arr[Math.floor(r() * arr.length)]; }
function shuffle(arr, r) { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

/* ---------- Heutige Inhalte ---------- */
const HAND = window.EXERCISES[mod(DI, window.EXERCISES.length)];
const SHEET = window.SHEET_EXERCISES[mod(DI, window.SHEET_EXERCISES.length)];
let GYM = HAND, GSEC = "gym";
const CATS = { wissenschaft: "Wissenschaft", kultur: "Kunst & Kultur", geschichte: "Geschichte", geografie: "Geografie" };
const DIFFS = { leicht: "Leicht", mittel: "Mittel", schwer: "Schwer" };
let ART = null;
function pickArticle() {
  const list = window.ARTICLES.filter(t => t.cat === state.readCat);
  const topic = list[mod(DI, list.length)];
  ART = Object.assign({ subject: CATS[state.readCat] + " · " + DIFFS[state.readLvl] }, topic[state.readLvl]);
}
pickArticle();
const SENT = window.SENTENCES[mod(DI, window.SENTENCES.length)];
const YSENT = DI > 0 ? window.SENTENCES[mod(DI - 1, window.SENTENCES.length)] : null;
const yday = state.days[YKEY];
const MATH = makeMath();
const SHOW_STAGES = { leicht: [0, 0, 1, 1, 2], mittel: [0, 1, 2, 3, 4], schwer: [2, 3, 4, 5, 5] };
function showQuestions(lvl) {
  const seen = {};
  return SHOW_STAGES[lvl].map(st => { const k = seen[st] = (seen[st] || 0) + 1; const pool = window.QUIZ[st]; return { stage: st, q: pool[mod(DI + (k - 1) * 7, pool.length)] }; });
}
const PRIZES = ["100 €", "1.000 €", "10.000 €", "100.000 €", "1 Million €"];

/* ---------- Hilfen ---------- */
const $app = document.getElementById("app");
function esc(s) { return String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c])); }
const TESTSPEED = params.has("test") ? 0.05 : 1;
function sleep(ms) { return new Promise(res => setTimeout(res, ms * TESTSPEED)); }
function view(html, theme) { document.body.className = theme || ""; document.documentElement.className = theme || ""; $app.innerHTML = html; window.scrollTo(0, 0); }
function on(sel, fn) { document.querySelectorAll(sel).forEach(el => el.addEventListener("click", fn)); }
function fmt(n) { return String(n).replace(".", ","); }
function money(c) { return (c / 100).toFixed(2).replace(".", ",") + " €"; }
function applyFont() { const base = Math.min(window.innerWidth, window.innerHeight) >= 700 ? 21 : 18; document.documentElement.style.fontSize = (base * state.font) + "px"; }
applyFont();
window.addEventListener("resize", applyFont);

let audio = null;
function beep(freq, len) {
  if (!state.sound) return;
  try {
    audio = audio || new (window.AudioContext || window.webkitAudioContext)();
    const o = audio.createOscillator(), g = audio.createGain();
    o.frequency.value = freq || 660; o.type = "sine";
    g.gain.setValueAtTime(0.0001, audio.currentTime);
    g.gain.exponentialRampToValueAtTime(0.25, audio.currentTime + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, audio.currentTime + (len || 0.15));
    o.connect(g); g.connect(audio.destination); o.start(); o.stop(audio.currentTime + (len || 0.15) + 0.05);
  } catch (e) {}
}
let wake = null;
async function keepAwake(onOff) {
  try {
    if (onOff && navigator.wakeLock) wake = await navigator.wakeLock.request("screen");
    else if (wake) { await wake.release(); wake = null; }
  } catch (e) {}
}

function streak() {
  let n = 0, d = new Date(TODAY);
  const full = k => { const x = state.days[k]; return x && SECTIONS.every(s => x[s]); };
  if (!full(dkey(d))) d = new Date(d.getTime() - 86400000);
  while (full(dkey(d))) { n++; d = new Date(d.getTime() - 86400000); }
  return n;
}
function bindGo() { on("[data-go]", e => go(e.currentTarget.dataset.go)); }

let running = false;
function go(where) {
  keepAwake(false); running = false; document.onkeydown = null;
  if (where === "gym" || where === "extra") { GSEC = where; GYM = where === "extra" ? SHEET : HAND; LV = state.gymLevel[GYM.id] || "anf"; return gymIntro(); }
  if (where === "home") { GYM = HAND; GSEC = "gym"; return home(); }
  if (where === "diaryList") { calDay = null; calMonth = null; return diaryList(); }
  ({ gym: gymIntro, math: mathView, quiz: readChoose, english: englishView, show: showIntro, diary: diaryView })[where]();
}

/* Abschluss eines Abschnitts: immer "Wiederholen" und "Weiter" */
function finish(section, title, body, theme) {
  day[section] = true; save();
  const i = SECTIONS.indexOf(section);
  const after = i < 0 ? SECTIONS.find(s => !day[s]) : SECTIONS.slice(i + 1).concat(SECTIONS.slice(0, i)).find(s => !day[s]);
  const nextLabel = after ? `Weiter: ${TITLES[after]}` : "Zur Übersicht";
  view(`${backBar(TITLES[section])}
    <div class="finish">
      <h1>${title}</h1>
      ${body || ""}
      <button class="btn big" data-go="${after || "home"}">${nextLabel} ›</button>
      <button class="btn alt" id="again">↻ Diese Übung wiederholen</button>
    </div>`, theme);
  bindGo();
  document.getElementById("again").onclick = () => { resetSection(section); go(section); };
}
function resetSection(section) {
  if (section === "quiz") Object.assign(quiz, { order: null, removed: new Set(), wrong: new Set(), used50: false, usedText: false, done: false, msg: "" });
  if (section === "english") engChecked = true;
}

/* ---------- Startseite ---------- */
function home() {
  const h = new Date().getHours();
  const greet = h < 11 ? "Guten Morgen!" : h < 17 ? "Schönen Tag!" : "Guten Abend!";
  const date = TODAY.toLocaleDateString("de-AT", { weekday: "long", day: "numeric", month: "long" });
  const subs = { gym: GYM.title, math: "Eine Aufgabe", quiz: "Gebiet und Schwierigkeit wählen", english: "Ein Satz zum Mitsprechen", show: "5 Fragen bis zur Million · " + DIFFS[state.showLvl], diary: "Drei Dinge von gestern" };
  const allDone = SECTIONS.every(s => day[s]);
  const next = SECTIONS.find(s => !day[s]);
  const started = SECTIONS.some(s => day[s]);
  const st = streak();
  view(`
    <header class="top">
      <p class="eyebrow">${esc(date)}</p>
      <h1>${greet}</h1>
      <p class="lead">${allDone ? "Die Morgenrunde ist für heute geschafft." : "Deine Morgenrunde: sechs kleine Aufgaben, etwa 20 Minuten."}</p>
    </header>
    <div class="cards">
      ${SECTIONS.map((s, i) => `
        <button class="card ${day[s] ? "done" : ""} ${s === next ? "next" : ""}" data-go="${s}">
          <span class="num">${day[s] ? "✓" : i + 1}</span>
          <span class="ctext"><strong>${TITLES[s]}</strong><small>${esc(subs[s])}</small></span>
        </button>`).join("")}
      <button class="card extra ${day.extra ? "done" : ""}" data-go="extra">
        <span class="num">${day.extra ? "✓" : "+"}</span>
        <span class="ctext"><strong>Zusatz: Wenn du den Zettel hast</strong><small>Blatt ${SHEET.sheet} · ${esc(SHEET.title)} – freiwillig</small></span>
      </button>
    </div>
    ${allDone
      ? `<div class="donebox"><p class="big-ok">Geschafft!</p><p>Morgen wartet eine neue Runde auf dich.</p></div>`
      : `<button class="btn big" data-go="${next}">${started ? "Weiter" : "Los geht's"}</button>`}
    ${st > 0 ? `<p class="streak">${st === 1 ? "1 Tag" : st + " Tage"} in Folge geschafft</p>` : ""}
    <footer class="settings">
      <button class="mini" data-go="diaryList">Tagebuch</button>
      <span>Schrift</span>
      <button class="mini" id="fminus" aria-label="Schrift kleiner">A−</button>
      <button class="mini" id="fplus" aria-label="Schrift größer">A+</button>
      <button class="mini" id="snd">${state.sound ? "Ton an" : "Ton aus"}</button>
    </footer>`);
  bindGo();
  const setFont = d => { state.font = Math.min(1.5, Math.max(0.9, +(state.font + d).toFixed(2))); save(); applyFont(); };
  document.getElementById("fminus").onclick = () => setFont(-0.1);
  document.getElementById("fplus").onclick = () => setFont(0.1);
  document.getElementById("snd").onclick = e => { state.sound = !state.sound; save(); e.target.textContent = state.sound ? "Ton an" : "Ton aus"; beep(); };
}
function backBar(label) {
  return `<div class="bar"><button class="back" data-go="home">‹ Übersicht</button><span class="eyebrow">${esc(label)}</span></div>`;
}

/* ---------- Signale (SVG) ---------- */
function sigSVG(s, x, y, r) {
  if (s.t === "dot") return `<circle cx="${x}" cy="${y}" r="${r}" fill="${COLORS[s.c]}"/>`;
  if (s.t === "shape") {
    const c = COLORS[s.c];
    if (s.k === "circle") return `<circle cx="${x}" cy="${y}" r="${r * 0.92}" fill="${c}"/>`;
    if (s.k === "square") { const q = r * 0.8; return `<rect x="${x - q}" y="${y - q}" width="${2 * q}" height="${2 * q}" rx="${r * 0.12}" fill="${c}"/>`; }
    const p = [-90, 30, 150].map(a => (x + r * Math.cos(a * Math.PI / 180)).toFixed(1) + "," + (y + 0.12 * r + r * Math.sin(a * Math.PI / 180)).toFixed(1)).join(" ");
    return `<polygon points="${p}" fill="${c}"/>`;
  }
  if (s.t === "num") return `<circle cx="${x}" cy="${y}" r="${r}" fill="#5e6600"/><text x="${x}" y="${y}" font-size="${r * 1.25}" font-weight="700" fill="#fff" text-anchor="middle" dominant-baseline="central">${s.n}</text>`;
  if (s.t === "arrow") {
    const rot = { up: -90, right: 0, down: 90 }[s.d];
    return `<circle cx="${x}" cy="${y}" r="${r}" fill="#ece0d0"/><g transform="translate(${x} ${y}) rotate(${rot}) scale(${r / 10})"><rect x="-5.5" y="-1.2" width="8" height="2.4" rx="1.2" fill="#221a10"/><polygon points="6.2,0 0.5,-5 0.5,5" fill="#221a10"/></g>`;
  }
  return "";
}
function sigBox(s, size) { return `<svg class="sig" viewBox="0 0 40 40" width="${size}" height="${size}">${sigSVG(s, 20, 20, 17)}</svg>`; }
function actionText(l) { return l.both ? l.both.name : `Links: ${l.L.name} · Rechts: ${l.R.name}`; }

function legendHTML(ex, hl, compact) {
  const sz = compact ? 36 : 52;
  const part = (a, side) => `<span class="hand ${side}">
      ${side ? `<b class="lr">${side === "l" ? "L" : "R"}</b>` : ""}
      <img src="icons/${a.icon}.png" alt="" width="${sz}" height="${sz}" class="${side === "l" ? "mirror" : ""}">
      <span class="lname">${esc(a.name)}</span></span>`;
  return `<div class="legend ${compact ? "compact" : ""}">${ex.legend.map((l, i) => `
    <div class="lrow ${hl && hl.has(i) ? "hl" : ""}">
      ${sigBox(l.s, compact ? 34 : 42)}
      <div class="acts ${l.both ? "one" : ""}">
        ${l.both ? part(l.both, ex.two ? "" : "") : part(l.L, "l") + part(l.R, "r")}
      </div>
    </div>`).join("")}</div>`;
}

function makeSeq(n, len, r) {
  const seq = [];
  for (let i = 0; i < len; i++) {
    let c = Math.floor(r() * n);
    if (i >= 2 && seq[i - 1] === c && seq[i - 2] === c) c = (c + 1 + Math.floor(r() * (n - 1))) % n;
    seq.push(c);
  }
  return seq;
}
function circleSVG(ex, seq, cols, active) {
  const N = seq.length, R = 112, r = 21, cx = 150, cy = 150;
  const pts = seq.map((_, i) => { const a = (90 + i * 360 / N) * Math.PI / 180; return [cx + R * Math.cos(a), cy + R * Math.sin(a)]; });
  let out = `<svg viewBox="0 0 300 300" class="ring">`;
  out += `<polygon points="${pts.map(p => p.map(v => v.toFixed(1)).join(",")).join(" ")}" fill="none" stroke="#d8cfc2" stroke-width="2"/>`;
  seq.forEach((v, i) => {
    let s = ex.legend[v].s;
    if (cols) s = Object.assign({}, s, { c: cols[i] });
    const big = i === active;
    if (big) out += `<circle cx="${pts[i][0]}" cy="${pts[i][1]}" r="${r * 1.35 + 6}" fill="none" stroke="#221a10" stroke-width="3.5"/>`;
    out += `<g opacity="${active >= 0 && i < active ? 0.35 : 1}">${sigSVG(s, pts[i][0], pts[i][1], big ? r * 1.35 : r)}</g>`;
  });
  if (active >= 0) out += `<text x="150" y="158" text-anchor="middle" font-size="40" font-weight="700" fill="#a85f35">${active + 1}</text>`;
  return out + `</svg>`;
}

/* ---------- Gehirngymnastik ---------- */
const LEVELS = {
  anf: { name: "Anfänger", desc: "Ruhiges Tempo. Die Bewegung steht immer dabei.", circle: 3.2, beat: 2.2, show: 3, descBeat: "Ruhiges Tempo.", minutes: 1, descSheet: "1 Minute – nach 30 Sekunden Hände tauschen.", rate: 0.5, descVideo: "Video in halber Geschwindigkeit." },
  fort: { name: "Fortgeschritten", desc: "Etwas flotter. Die Bewegung steht nur in Runde 1 dabei.", circle: 2.4, beat: 1.6, show: 1, descBeat: "Etwas flotter.", minutes: 2, descSheet: "2 Minuten – nach einer Minute Hände tauschen.", rate: 0.7, descVideo: "Video etwas langsamer als normal." },
  profi: { name: "Profi", desc: "Zügig – und die Bewegung musst du dir von Anfang an merken.", circle: 1.7, beat: 1.1, show: 0, descBeat: "Zügiges Tempo.", minutes: 3, descSheet: "3 Minuten – zur Halbzeit Hände tauschen.", rate: 1, descVideo: "Video in normaler Geschwindigkeit." }
};
const ROUND_NAMES = ["Runde 1 von 3", "Runde 2 von 3", "Runde 3 von 3"];
const SPEEDS = { langsam: { name: "Langsam", rate: 0.6 }, mittel: { name: "Mittel", rate: 0.85 }, schnell: { name: "Schnell", rate: 1.1 } };
let SPD = state.speed || "mittel";
let usedVideo = false;
let LV = state.gymLevel[GYM.id] || "anf";

function usesVideo() { return (GYM.type === "beat" && GYM.video) || (GYM.type === "sheet" && state.gymMode === "video"); }

function videoBlock() {
  return `<div class="vwrap">
      <video id="gv" class="gymvideo" src="${GYM.video}#t=2.5" playsinline preload="metadata"></video>
      <p class="eyebrow">Tempo – jederzeit umstellbar</p>
      <div class="speeds">${Object.entries(SPEEDS).map(([k, v]) => `<button class="spd ${k === SPD ? "on" : ""}" data-spd="${k}">${v.name}</button>`).join("")}</div>
      <div class="row2 even vctl"><button class="btn big" id="vplay">▶ Übung starten</button><button class="btn alt" id="vfull">Vollbild</button></div>
      <p class="muted">Mach die Bewegung einfach mit, so wie im Video. Am Ende geht es von selbst weiter.</p>
    </div>`;
}

function bindVideo() {
  const v = document.getElementById("gv");
  if (!v) return;
  const play = document.getElementById("vplay");
  const setRate = () => { try { v.playbackRate = SPEEDS[SPD].rate; } catch (e) {} };
  setRate();
  v.addEventListener("loadedmetadata", setRate);
  v.addEventListener("ratechange", () => { if (Math.abs(v.playbackRate - SPEEDS[SPD].rate) > 0.01) setRate(); });
  on("[data-spd]", e => {
    SPD = e.currentTarget.dataset.spd; state.speed = SPD; save(); setRate();
    document.querySelectorAll(".spd").forEach(b => b.classList.toggle("on", b.dataset.spd === SPD));
  });
  const leave = async () => {
    try { screen.orientation.unlock(); } catch (e) {}
    try { if (document.fullscreenElement) await document.exitFullscreen(); } catch (e) {}
  };
  let started = false;
  play.onclick = async () => {
    if (v.paused) {
      if (!started) { started = true; v.currentTime = 0; }
      running = true; usedVideo = true; keepAwake(true);
      if (v.ended) v.currentTime = 0;
      if (params.has("test")) v.currentTime = Math.max(0, (v.duration || 40) - 1);
      try { await v.play(); setRate(); } catch (e) {}
      play.textContent = "Pause";
    } else { v.pause(); play.textContent = "▶ Weiter"; }
  };
  document.getElementById("vfull").onclick = async () => {
    try { await (v.requestFullscreen ? v.requestFullscreen() : v.webkitEnterFullscreen()); } catch (e) {}
    try { await screen.orientation.lock("landscape"); } catch (e) {}
  };
  v.addEventListener("ended", async () => { if (!running) return; await leave(); gymDone(); });
}

function gymIntro() {
  usedVideo = false;
  const levelBtns = Object.entries(LEVELS).map(([k, v]) => `<button class="lvl ${k === LV ? "on" : ""}" data-lv="${k}"><strong>${v.name}</strong><small>${GYM.type === "beat" ? v.descBeat : GYM.type === "sheet" ? (state.gymMode === "video" ? v.descVideo : v.descSheet) : v.desc}</small></button>`).join("");
  const modes = GYM.type === "sheet" ? `<p class="eyebrow">Wie möchtest du üben?</p>
       <div class="modes">
         <button class="mode ${state.gymMode === "sheet" ? "on" : ""}" data-mode="sheet"><strong>Mit Blatt ${GYM.sheet}</strong><small>ausgedruckt auf dem Tisch, mit Timer</small></button>
         <button class="mode ${state.gymMode === "video" ? "on" : ""}" data-mode="video"><strong>Am Bildschirm</strong><small>das Video zeigt dir jeden Punkt</small></button>
       </div>` : "";
  const top = GYM.type === "sheet"
    ? `${state.gymMode === "sheet" ? `<div class="sheetbadge">Du brauchst: <strong>Blatt ${GYM.sheet}</strong></div>` : ""}
       <ol class="steps">${GYM.steps.map((s, i) => i === 0 && state.gymMode === "video" ? "" : `<li>${esc(s)}</li>`).join("")}</ol>
       ${state.gymMode === "sheet" ? `<p class="eyebrow">So geht's – Video</p>
       <video class="howto" src="${GYM.video}" controls playsinline preload="metadata"></video>` : ""}`
    : GYM.type === "beat"
    ? `<ol class="steps">${GYM.steps.map(s => `<li>${esc(s)}</li>`).join("")}</ol>`
    : `<p class="lead">${esc(GYM.sub)}</p>${legendHTML(GYM)}`;
  view(`${backBar(TITLES[GSEC])}
    ${GSEC === "extra" ? `<div class="extrabanner">Wenn du den Zettel hast – <strong>Blatt ${GYM.sheet}</strong></div>` : ""}
    <h1>${esc(GYM.title)}</h1>
    ${modes}
    ${usesVideo() ? `<div class="split vsplit">
      <div class="pane-a">${videoBlock()}</div>
      <div class="pane-b">${top}</div>
    </div>` : `<div class="split">
      <div class="pane-a">${top}</div>
      <div class="pane-b">
        <p class="eyebrow" style="margin-top:18px">Wähle deine Stufe</p>
        <div class="levels">${levelBtns}</div>
        <p class="muted">${GYM.type === "sheet" ? (state.gymMode === "video" ? "Halte das Gerät am besten quer. Das Video startet groß, mach einfach mit." : "Der Timer läuft still und piepst am Ende.") : "Drei Runden, das Tempo bleibt gleich."}</p>
        <button class="btn big" id="start">Start</button>
      </div>
    </div>`}`);
  bindGo();
  on("[data-mode]", e => { state.gymMode = e.currentTarget.dataset.mode; save(); gymIntro(); });
  on("[data-lv]", e => { LV = e.currentTarget.dataset.lv; state.gymLevel[GYM.id] = LV; save(); document.querySelectorAll(".lvl").forEach(b => b.classList.toggle("on", b.dataset.lv === LV)); });
  bindVideo();
  const st = document.getElementById("start");
  if (st) st.onclick = () => { beep(520, 0.05); GYM.type === "sheet" ? (state.gymMode === "video" ? runVideo() : runTimer()) : GYM.type === "beat" ? runBeat() : runCircle(); };
}

async function countdown(el, label) {
  for (const n of [3, 2, 1]) {
    if (!running) return;
    el.innerHTML = `<div class="pill neutral">${esc(label)}</div><div class="count">${n}</div>`;
    beep(440, 0.08); await sleep(800);
  }
}

async function runCircle() {
  running = true; keepAwake(true);
  const L = LEVELS[LV], N = 12;
  for (let rd = 0; rd < 3; rd++) {
    const r = rng(DKEY + GYM.id + rd + Date.now());
    const seq = makeSeq(GYM.legend.length, N, r);
    const seq2 = GYM.two ? makeSeq(GYM.legend.length, N, r) : null;
    let cols = null;
    if (GYM.shapeColors) cols = seq.map(v => { const own = GYM.legend[v].s.c; const others = ["R", "B", "Y"].filter(c => c !== own); return r() < 0.75 ? pick(r, others) : own; });
    const step = L.circle * 1000;
    const show = rd < L.show;
    view(`<div class="run">
      <div class="runbar"><button class="back" id="stop">‹ Abbrechen</button><span>${ROUND_NAMES[rd]}</span></div>
      <div id="pill" class="pillwrap"></div>
      <div id="rings" class="${GYM.two ? "two" : ""}"></div>
      <div id="leg"></div></div>`);
    document.getElementById("stop").onclick = () => go(GSEC);
    const pill = document.getElementById("pill"), rings = document.getElementById("rings"), leg = document.getElementById("leg");
    const drawRings = a => {
      rings.innerHTML = GYM.two
        ? `<div><p class="side">Links</p>${circleSVG(GYM, seq, null, a)}</div><div><p class="side">Rechts</p>${circleSVG(GYM, seq2, null, a)}</div>`
        : circleSVG(GYM, seq, cols, a);
    };
    drawRings(-1); leg.innerHTML = legendHTML(GYM, null, true);
    await countdown(pill, ROUND_NAMES[rd]);
    for (let i = 0; i < N; i++) {
      if (!running) return;
      drawRings(i);
      if (show) {
        const l = GYM.legend[seq[i]];
        const txt = seq2 ? `Links: ${GYM.legend[seq[i]].both.name} · Rechts: ${GYM.legend[seq2[i]].both.name}` : actionText(l);
        const col = (!seq2 && l.s.t === "dot") ? COLORS[l.s.c] : "#a85f35";
        pill.innerHTML = `<div class="pill pop ${txt.length > 26 ? "long" : ""}" style="background:${col};color:${col === COLORS.Y ? "#221a10" : "#fff"}">${esc(txt)}</div>`;
        leg.innerHTML = legendHTML(GYM, new Set([seq[i]].concat(seq2 ? [seq2[i]] : [])), true);
      } else {
        pill.innerHTML = `<div class="pill neutral pop">${i + 1} von ${N}</div>`;
        leg.innerHTML = legendHTML(GYM, null, true);
      }
      beep(660, 0.07);
      await sleep(step);
    }
  }
  gymDone();
}

async function runBeat() {
  running = true; keepAwake(true);
  const L = LEVELS[LV], N = 12;
  for (let rd = 0; rd < 3; rd++) {
    const step = L.beat * 1000;
    view(`<div class="run">
      <div class="runbar"><button class="back" id="stop">‹ Abbrechen</button><span>${ROUND_NAMES[rd]}</span></div>
      <div id="pill" class="pillwrap"></div>
      <div id="beat" class="beat"></div>
      <ol class="steps small">${GYM.steps.map(s => `<li>${esc(s)}</li>`).join("")}</ol></div>`);
    document.getElementById("stop").onclick = () => go(GSEC);
    const pill = document.getElementById("pill"), beat = document.getElementById("beat");
    await countdown(pill, ROUND_NAMES[rd]);
    pill.innerHTML = `<div class="pill neutral">${ROUND_NAMES[rd]}</div>`;
    for (let i = 0; i < N; i++) {
      if (!running) return;
      const cue = GYM.cues[i % GYM.cues.length];
      beat.innerHTML = `<div class="beatdot pop ${i % 2 ? "alt" : ""}"><span>${esc(cue)}</span><small>${i + 1}</small></div>`;
      beep(cue === "Klatschen" ? 520 : 700, 0.08);
      await sleep(step);
    }
  }
  gymDone();
}

async function runTimer() {
  running = true; keepAwake(true);
  const total = (params.has("test") ? 0.1 : LEVELS[LV].minutes) * 60, R = 120, C = 2 * Math.PI * R;
  const t0 = Date.now();
  let paused = false, pausedAt = 0, pausedSum = 0;
  view(`<div class="run timer">
    <div class="runbar"><button class="back" id="stop">‹ Abbrechen</button><span>Blatt ${GYM.sheet}</span></div>
    <p class="tstate" id="tstate">Los geht's!</p>
    <div class="clock">
      <svg viewBox="0 0 280 280"><circle cx="140" cy="140" r="${R}" fill="none" stroke="#e4d9cb" stroke-width="16"/>
        <circle id="arc" cx="140" cy="140" r="${R}" fill="none" stroke="#5e6600" stroke-width="16" stroke-linecap="round"
          stroke-dasharray="${C}" stroke-dashoffset="0" transform="rotate(-90 140 140)"/></svg>
      <div class="ctime" id="ctime"></div>
    </div>
    <p class="muted center" id="thint">${esc(GYM.steps[1])}</p>
    <button class="btn alt" id="pause">Pause</button></div>`);
  document.getElementById("stop").onclick = () => go(GSEC);
  const pbtn = document.getElementById("pause");
  pbtn.onclick = () => {
    paused = !paused;
    if (paused) { pausedAt = Date.now(); pbtn.textContent = "Weiter"; }
    else { pausedSum += Date.now() - pausedAt; pbtn.textContent = "Pause"; }
  };
  const $t = document.getElementById("ctime"), $arc = document.getElementById("arc"), $st = document.getElementById("tstate");
  let swapped = false;
  while (running) {
    const el = paused ? (pausedAt - t0 - pausedSum) / 1000 : (Date.now() - t0 - pausedSum) / 1000;
    const left = Math.max(0, total - el);
    const sec = Math.ceil(left);
    $t.textContent = Math.floor(sec / 60) + ":" + String(sec % 60).padStart(2, "0");
    $arc.setAttribute("stroke-dashoffset", (C * (1 - left / total)).toFixed(1));
    if (!swapped && el >= total / 2) {
      swapped = true;
      $st.textContent = "Jetzt Hände tauschen!"; $st.classList.add("swap");
      document.getElementById("thint").textContent = "Die Hände wechseln ihre Aufgabe – weiter geht's.";
    } else if (!swapped) $st.textContent = paused ? "Pause" : "Los geht's!";
    if (left <= 0) break;
    await new Promise(r => setTimeout(r, 200));
  }
  if (!running) return;
  for (let i = 0; i < 3; i++) { beep(880, 0.3); await new Promise(r => setTimeout(r, 450)); }
  gymDone();
}

async function runVideo() {
  running = true; keepAwake(true);
  view(`<div class="run">
    <div class="runbar"><button class="back" id="stop">‹ Abbrechen</button><span>${esc(GYM.title)}</span></div>
    <video id="gv" class="gymvideo" src="${GYM.video}" playsinline></video>
    <div class="row2 even"><button class="btn alt" id="vpause">Pause</button><button class="btn alt" id="vfull">Vollbild</button></div>
    <p class="muted center">Mach bei jedem Punkt die passende Bewegung. Stufe: ${LEVELS[LV].name}.</p></div>`);
  const v = document.getElementById("gv");
  const full = async () => {
    try { await (v.requestFullscreen ? v.requestFullscreen() : v.webkitEnterFullscreen()); } catch (e) {}
    try { await screen.orientation.lock("landscape"); } catch (e) {}
  };
  const leave = async () => {
    try { screen.orientation.unlock(); } catch (e) {}
    try { if (document.fullscreenElement) await document.exitFullscreen(); } catch (e) {}
  };
  document.getElementById("stop").onclick = async () => { v.pause(); await leave(); go(GSEC); };
  document.getElementById("vpause").onclick = e => { if (v.paused) { v.play(); e.target.textContent = "Pause"; } else { v.pause(); e.target.textContent = "Weiter"; } };
  document.getElementById("vfull").onclick = full;
  v.playbackRate = LEVELS[LV].rate;
  v.addEventListener("ratechange", () => { if (v.playbackRate !== LEVELS[LV].rate) v.playbackRate = LEVELS[LV].rate; });
  v.addEventListener("ended", async () => { if (!running) return; await leave(); gymDone(); });
  if (params.has("test")) v.currentTime = Math.max(0, (v.duration || 80) - 1);
  full();
  try { await v.play(); v.playbackRate = LEVELS[LV].rate; } catch (e) {}
}

function gymDone() {
  running = false; keepAwake(false); beep(880, 0.25);
  const extraBtn = GSEC === "gym" && !day.extra ? `<button class="btn alt" data-go="extra">Zusatz: Wenn du den Zettel hast (Blatt ${SHEET.sheet})</button>` : "";
  const how = usedVideo ? `im Tempo <strong>${SPEEDS[SPD].name}</strong>` : `auf der Stufe <strong>${LEVELS[LV].name}</strong>`;
  const tipTxt = usedVideo ? "Lief es gut? Dann probier beim Wiederholen ein schnelleres Tempo." : "Lief es gut? Dann probier beim Wiederholen die nächste Stufe.";
  finish(GSEC, "Gut gemacht!", extraBtn + `<p class="lead">Du hast „${esc(GYM.title)}“ ${how} geschafft.${GYM.sheet && state.gymMode === "sheet" ? ` Leg Blatt ${GYM.sheet} wieder zu den anderen.` : ""}</p>
    <p class="muted">${tipTxt}</p>`);
}

/* ---------- Kopfrechnen ---------- */
function makeMath() {
  const r = rng(DKEY + "math");
  const type = mod(DI, 6);
  if (type === 0) {
    let a = rint(r, 14, 89); if (a % 10 === 0) a++;
    const b = rint(r, 3, 9), t = a - a % 10, u = a % 10;
    return { q: `${a} · ${b} = ?`, ans: a * b, hint: `Zerlege ${a} in ${t} und ${u}: Rechne ${t} · ${b} und ${u} · ${b} und zähle zusammen.`, sol: `${t} · ${b} = ${t * b}, ${u} · ${b} = ${u * b}, zusammen ${a * b}` };
  }
  if (type === 1) {
    let a, b; do { a = rint(r, 148, 789); b = rint(r, 136, 689); } while (a % 10 + b % 10 < 10 || a + b > 999);
    const h = b - b % 100;
    return { q: `${a} + ${b} = ?`, ans: a + b, hint: `Erst die Hunderter: ${a} + ${h} = ${a + h}. Dann den Rest dazu.`, sol: `${a} + ${h} = ${a + h}, dann + ${b - h} = ${a + b}` };
  }
  if (type === 2) {
    let a, b; do { a = rint(r, 512, 980); b = rint(r, 147, a - 120); } while (a % 10 >= b % 10);
    const h = b - b % 100;
    return { q: `${a} − ${b} = ?`, ans: a - b, hint: `In Schritten: zuerst ${a} − ${h} = ${a - h}, dann noch ${b - h} abziehen.`, sol: `${a} − ${h} = ${a - h}, dann − ${b - h} = ${a - b}` };
  }
  if (type === 3) {
    const opts = [[10, [130, 240, 370, 480, 650]], [20, [140, 260, 350, 480, 720]], [25, [120, 240, 360, 480, 640]], [15, [120, 160, 240, 280, 360]], [75, [120, 160, 240, 320, 480]]];
    const [p, bases] = pick(r, opts), base = pick(r, bases), res = base * p / 100;
    const hints = { 10: "10 % sind ein Zehntel.", 20: "20 % sind ein Fünftel – oder zweimal 10 %.", 25: "25 % sind ein Viertel.", 15: "15 % sind 10 % plus die Hälfte davon.", 75: "75 % sind drei Viertel." };
    return { q: `Wie viel sind ${p} % von ${base}?`, ans: res, hint: hints[p] + ` 10 % von ${base} sind ${base / 10}.`, sol: `${p} % von ${base} = ${fmt(res)}` };
  }
  if (type === 4) {
    const b = rint(r, 3, 9), q = rint(r, 13, 48), a = b * q, part = b * 10 * Math.floor(q / 10);
    return { q: `${a} : ${b} = ?`, ans: q, hint: `Zerlege ${a} in ${part} und ${a - part}. Teile beide Teile durch ${b}.`, sol: `${part} : ${b} = ${part / b}, ${a - part} : ${b} = ${(a - part) / b}, zusammen ${q}` };
  }
  const items = [["Semmeln", 45], ["Kipferl", 65], ["Joghurts", 79], ["Äpfel", 55], ["Briefmarken", 95]];
  const extra = [["ein Brot", 349], ["eine Butter", 289], ["einen Liter Milch", 139], ["ein Glas Honig", 599], ["eine Zeitung", 280]];
  const [it, p1] = pick(r, items), n = rint(r, 3, 6), [ex, p2] = pick(r, extra), tot = n * p1 + p2;
  return { q: `Du kaufst ${n} ${it} zu je ${money(p1)} und ${ex} um ${money(p2)}. Wie viel zahlst du?`, money: true, ans: tot / 100,
    hint: `Rechne zuerst ${n} · ${money(p1)} = ${money(n * p1)}.`, sol: `${n} · ${money(p1)} = ${money(n * p1)}, plus ${money(p2)} = ${money(tot)}` };
}

function mathView() {
  let input = "", tries = 0;
  const render = (msg, cls) => {
    view(`${backBar("Kopfrechnen")}
      <div class="split mathsplit">
        <div class="pane-a">
          <h1 class="mathq ${MATH.money ? "long" : ""}">${esc(MATH.q)}</h1>
          <div class="display ${cls || ""}">${input ? esc(input) : "&nbsp;"}${MATH.money ? " €" : ""}</div>
          <p class="msg">${msg || ""}</p>
        </div>
        <div class="pane-b">
          <div class="pad">
            ${["7", "8", "9", "4", "5", "6", "1", "2", "3", ",", "0", "⌫"].map(k => `<button class="key" data-k="${k}">${k}</button>`).join("")}
          </div>
          <div class="row2"><button class="btn alt" id="tip">Tipp</button><button class="btn" id="ok">Prüfen</button></div>
        </div>
      </div>`);
    bindGo();
    on("[data-k]", e => { const k = e.currentTarget.dataset.k; if (k === "⌫") input = input.slice(0, -1); else if (input.length < 8 && !(k === "," && input.includes(","))) input += k; render(); });
    document.getElementById("tip").onclick = () => render(`<span class="tip">${esc(MATH.hint)}</span>`);
    document.getElementById("ok").onclick = check;
  };
  const check = () => {
    if (!input) return;
    const val = parseFloat(input.replace(",", "."));
    const solution = MATH.money ? money(Math.round(MATH.ans * 100)) : fmt(MATH.ans);
    if (Math.abs(val - MATH.ans) < 0.001) { beep(880, 0.2); finish("math", "Richtig!", `<p class="lead">${esc(MATH.q.replace(" = ?", ""))} = <strong>${solution}</strong></p><p class="muted">${esc(MATH.sol)}</p>`); }
    else if (++tries < 2) { beep(220, 0.2); input = ""; render("Noch nicht ganz – probier es noch einmal. Der Tipp hilft vielleicht.", "bad"); }
    else { beep(220, 0.2); finish("math", "Fast!", `<p class="lead">Die Lösung ist <strong>${solution}</strong>.</p><p class="muted">${esc(MATH.sol)}</p>`); }
  };
  document.onkeydown = e => {
    if (!document.querySelector(".pad")) return;
    if (/^[0-9]$/.test(e.key)) document.querySelector(`[data-k="${e.key}"]`).click();
    else if (e.key === "," || e.key === ".") document.querySelector(`[data-k=","]`).click();
    else if (e.key === "Backspace") document.querySelector(`[data-k="⌫"]`).click();
    else if (e.key === "Enter") document.getElementById("ok").click();
  };
  render();
}

/* ---------- Lesen & Verstehen ---------- */
function articleHTML(markHint) {
  const words = ART.text.join(" ").split(/\s+/).length, mins = Math.max(1, Math.round(words / 90));
  return `<article class="post">
    <p class="eyebrow">${esc(ART.subject)}</p>
    <h1>${esc(ART.title)}</h1>
    <p class="muted">Lesezeit etwa ${mins === 1 ? "eine Minute" : mins + " Minuten"}</p>
    ${ART.text.map(p => {
      let h = esc(p);
      if (markHint && p.includes(ART.hint)) h = h.replace(esc(ART.hint), `<mark id="hintmark">${esc(ART.hint)}</mark>`);
      return `<p>${h}</p>`;
    }).join("")}
  </article>`;
}
function readChoose() {
  const btn = (key, label, cur, attr) => `<button class="choice ${key === cur ? "on" : ""}" data-${attr}="${key}">${label}</button>`;
  view(`${backBar("Lesen & Verstehen")}
    <h1>Worüber möchtest du heute lesen?</h1>
    <p class="eyebrow">Gebiet</p>
    <div class="choices2">${Object.entries(CATS).map(([k, v]) => btn(k, v, state.readCat, "cat")).join("")}</div>
    <p class="eyebrow">Schwierigkeit</p>
    <div class="choices3">${Object.entries(DIFFS).map(([k, v]) => btn(k, v, state.readLvl, "dif")).join("")}</div>
    <p class="muted">Leicht: kurzer, einfacher Text. Mittel: ein Text wie in der Zeitung. Schwer: länger, mit mehr Hintergrund.</p>
    <button class="btn big" id="read">Text lesen</button>`);
  bindGo();
  on("[data-cat]", e => { state.readCat = e.currentTarget.dataset.cat; save(); readChoose(); });
  on("[data-dif]", e => { state.readLvl = e.currentTarget.dataset.dif; save(); readChoose(); });
  document.getElementById("read").onclick = () => {
    pickArticle();
    Object.assign(quiz, { order: null, removed: new Set(), wrong: new Set(), used50: false, usedText: false, done: false, msg: "" });
    articleView();
  };
}
function articleView() {
  view(`${backBar("Lesen & Verstehen")}${articleHTML(false)}<button class="btn big" id="toq">Zur Frage</button><button class="btn alt" id="other">Anderes Gebiet wählen</button>`);
  document.getElementById("other").onclick = () => readChoose();
  bindGo();
  document.getElementById("toq").onclick = () => quizView();
}
const quiz = { order: null, removed: new Set(), wrong: new Set(), used50: false, usedText: false, done: false, msg: "" };
function quizView() {
  if (!quiz.order) quiz.order = shuffle([0, 1, 2, 3], rng(DKEY + "quiz"));
  const q = ART;
  view(`${backBar("Lesen & Verstehen")}
    <p class="eyebrow">Frage zum Text</p>
    <h1 class="qtitle">${esc(q.question)}</h1>
    <div class="answers">
      ${quiz.order.map((i, k) => {
        const cls = quiz.wrong.has(i) ? "wrong" : "";
        const hidden = quiz.removed.has(i) ? "gone" : "";
        return `<button class="ans ${cls} ${hidden}" data-a="${i}" ${quiz.wrong.has(i) || quiz.removed.has(i) ? "disabled" : ""}><b>${"ABCD"[k]}</b>${esc(q.answers[i])}</button>`;
      }).join("")}
    </div>
    <p class="msg">${quiz.msg || ""}</p>
    <div class="jokers">
      <button class="joker" id="j50" ${quiz.used50 ? "disabled" : ""}>50 : 50</button>
      <button class="joker" id="jtext" ${quiz.usedText ? "disabled" : ""}>Im Text nachsehen</button>
    </div>`);
  bindGo();
  on("[data-a]", e => {
    const i = +e.currentTarget.dataset.a;
    if (i === 0) { beep(880, 0.2); finish("quiz", "Richtig!", `<p class="lead">${esc(q.answers[0])}.</p><p class="muted">${esc(q.explain)}</p>`); }
    else if (quiz.wrong.size === 0 && quiz.removed.size === 0) { quiz.wrong.add(i); quiz.msg = "Leider nicht. Versuch es noch einmal!"; beep(220, 0.2); quizView(); }
    else { beep(220, 0.2); finish("quiz", "Knapp daneben", `<p class="lead">Richtig ist: <strong>${esc(q.answers[0])}</strong>.</p><p class="muted">${esc(q.explain)}</p>`); }
  });
  document.getElementById("j50").onclick = () => {
    quiz.used50 = true;
    const wrongs = shuffle([1, 2, 3].filter(i => !quiz.wrong.has(i)), rng(DKEY + "50"));
    wrongs.slice(0, Math.max(0, 2 - quiz.wrong.size)).forEach(i => quiz.removed.add(i));
    quizView();
  };
  document.getElementById("jtext").onclick = () => {
    quiz.usedText = true;
    view(`${backBar("Lesen & Verstehen")}<p class="muted">Die wichtige Stelle ist markiert.</p>${articleHTML(true)}<button class="btn big" id="backq">Zurück zur Frage</button>`);
    bindGo();
    document.getElementById("backq").onclick = () => quizView();
    const m = document.getElementById("hintmark"); if (m) m.scrollIntoView({ block: "center" });
  };
}

/* ---------- Englisch ---------- */
let engChecked = !(YSENT && yday && yday.english);
function ttsNote(msg) { const el = document.getElementById("ttsmsg"); if (el) el.innerHTML = msg; }
function speak(text, rate) {
  if (!("speechSynthesis" in window)) { ttsNote("Dieses Gerät kann leider nicht vorlesen."); return; }
  const synth = window.speechSynthesis;
  let done = false;
  const go = () => {
    if (done) return; done = true;
    const voices = synth.getVoices();
    const v = voices.find(x => /^en[-_]GB/i.test(x.lang)) || voices.find(x => /^en/i.test(x.lang));
    const u = new SpeechSynthesisUtterance(text);
    u.lang = v ? v.lang : "en-GB"; if (v) u.voice = v;
    u.rate = rate || 0.85;
    u.onerror = ev => { if (ev && (ev.error === "interrupted" || ev.error === "canceled")) return; ttsNote("Vorlesen hat nicht geklappt. Bitte prüfe, ob der Ton am Handy laut gestellt ist und eine englische Stimme installiert ist: <em>Einstellungen → Bedienungshilfen → Text-in-Sprache-Ausgabe</em>."); };
    if (voices.length && !v) ttsNote("Auf diesem Handy ist keine englische Stimme installiert. So geht's: <em>Einstellungen → Bedienungshilfen → Text-in-Sprache-Ausgabe → Sprachdaten installieren → Englisch</em>.");
    else ttsNote("");
    try { synth.resume(); } catch (e) {}
    if (synth.speaking || synth.pending) { synth.cancel(); setTimeout(() => synth.speak(u), 250); }
    else synth.speak(u);
  };
  if (synth.getVoices().length) go();
  else { synth.onvoiceschanged = () => { synth.onvoiceschanged = null; go(); }; setTimeout(go, 800); }
}
function englishView() {
  if (!engChecked) return englishCheck();
  const canSpeak = "speechSynthesis" in window;
  view(`${backBar("Englisch")}
    <div class="wordcard">
      <p class="eyebrow">Satz des Tages</p>
      <p class="en" lang="en">${esc(SENT.en)}</p>
      <p class="say"><span>So spricht man es:</span><br>${esc(SENT.say)}</p>
      <p class="meaning">${esc(SENT.de)}</p>
    </div>
    ${canSpeak ? `<div class="row2 even"><button class="btn" id="play">▶ Anhören</button><button class="btn alt" id="slow">▶ Langsam</button></div>` : ""}
    <p class="msg tip" id="ttsmsg"></p>
    <p class="muted">Hör dir den Satz an und sprich ihn dreimal laut nach. Die groß geschriebene Silbe wird betont. „dh“ und „th“: Zungenspitze leicht zwischen die Zähne. Morgen fragen wir nach!</p>
    <button class="btn big" id="got">Ich kann den Satz</button>`);
  bindGo();
  if (canSpeak) {
    document.getElementById("play").onclick = () => speak(SENT.en, 0.85);
    document.getElementById("slow").onclick = () => speak(SENT.en, 0.55);
  }
  document.getElementById("got").onclick = () => { beep(880, 0.2); finish("english", "Very good!", `<p class="lead" lang="en">„${esc(SENT.en)}“</p><p class="muted">${esc(SENT.de)}</p>`); };
}
function englishCheck() {
  const r = rng(DKEY + "ec");
  const others = shuffle(window.SENTENCES.filter(s => s !== YSENT), r).slice(0, 2).map(s => s.de);
  const opts = shuffle([YSENT.de].concat(others), r);
  const picked = new Set();
  const render = (msg, done) => {
    view(`${backBar("Englisch")}
      <p class="eyebrow">Erinnerst du dich?</p>
      <h1 class="qtitle">Was bedeutet der Satz von gestern?</h1>
      <p class="en small" lang="en">${esc(YSENT.en)}</p>
      <div class="answers">${opts.map((o, k) => {
        const cls = done && o === YSENT.de ? "right" : picked.has(k) ? "wrong" : "";
        return `<button class="ans ${cls}" data-o="${k}" ${done || picked.has(k) ? "disabled" : ""}>${esc(o)}</button>`;
      }).join("")}</div>
      <p class="msg">${msg || ""}</p>
      ${done ? `<button class="btn big" id="cont">Zum neuen Satz</button>` : ""}`);
    bindGo();
    if (done) { document.getElementById("cont").onclick = () => { engChecked = true; englishView(); }; return; }
    on("[data-o]", e => {
      const k = +e.currentTarget.dataset.o;
      if (opts[k] === YSENT.de) { beep(880, 0.2); render("<strong>Richtig!</strong> Gut gemerkt.", true); }
      else { picked.add(k); beep(220, 0.2); render(picked.size >= 2 ? "Kein Problem – jetzt sitzt er bestimmt." : "Nicht ganz. Noch ein Versuch!", picked.size >= 2); }
    });
  };
  render();
}

/* ---------- Die Gewinnleiter ---------- */
const SHOW = "show";
function ladder(level, won, mini) {
  const items = PRIZES.map((p, i) => `<li class="${i === level ? "cur" : ""} ${i < won ? "won" : ""}"><span>${i + 1}</span>${mini ? p.replace(" Million", " Mio.") : p}</li>`);
  return `<ol class="ladder ${mini ? "mini" : ""}">${(mini ? items : items.reverse()).join("")}</ol>`;
}
function showIntro() {
  view(`${backBar("Die Gewinnleiter")}
    <div class="stage">
      <p class="eyebrow gold">Quiz</p>
      <h1>Die Gewinnleiter</h1>
      <p class="lead">Fünf Fragen, jede ein bisschen schwerer. Wer alle fünf schafft, ist Millionär – zumindest heute Morgen.</p>
      <p class="eyebrow gold">Schwierigkeit</p>
      <div class="choices3">${Object.entries(DIFFS).map(([k, v]) => `<button class="choice ${k === state.showLvl ? "on" : ""}" data-sl="${k}">${v}</button>`).join("")}</div>
      ${ladder(-1, 0)}
      <p class="muted">Du hast drei Joker: <strong>50 : 50</strong>, <strong>Publikum</strong> und <strong>Telefon</strong>. Jeder Joker hilft einmal.</p>
      <button class="btn big gold" id="go">Los geht's</button>
    </div>`, SHOW);
  bindGo();
  on("[data-sl]", e => { state.showLvl = e.currentTarget.dataset.sl; save(); showIntro(); });
  document.getElementById("go").onclick = () => showQuestion({ level: 0, qs: showQuestions(state.showLvl), jokers: { fifty: true, aud: true, tel: true } });
}
function showQuestion(g) {
  const q = g.qs[g.level].q, stage = g.qs[g.level].stage;
  const r = rng(DKEY + "show" + state.showLvl + g.level);
  g.order = g.order || shuffle([0, 1, 2, 3], r);
  g.removed = g.removed || new Set();
  view(`<div class="stage">
    <div class="runbar"><button class="back" data-go="home">‹ Übersicht</button><span class="gold">Frage ${g.level + 1} · ${PRIZES[g.level]}</span></div>
    <div class="showgrid">
    <div class="ladderside">${ladder(g.level, g.level)}</div>
    <div class="showmain">
    <div class="laddertop">${ladder(g.level, g.level, true)}</div>
    <div class="qbox">${esc(q[0])}</div>
    <div class="answers show">${g.order.map((i, k) => `<button class="ans ${g.removed.has(i) ? "gone" : ""}" data-a="${i}" ${g.removed.has(i) ? "disabled" : ""}><b>${"ABCD"[k]}:</b> ${esc(q[i + 1])}</button>`).join("")}</div>
    <div id="help" class="help"></div>
    <div class="jokers three">
      <button class="joker" id="jf" ${g.jokers.fifty ? "" : "disabled"}>50 : 50</button>
      <button class="joker" id="ja" ${g.jokers.aud ? "" : "disabled"}>Publikum</button>
      <button class="joker" id="jt" ${g.jokers.tel ? "" : "disabled"}>Telefon</button>
    </div></div></div></div>`, SHOW);
  bindGo();
  const help = document.getElementById("help");
  document.getElementById("jf").onclick = () => {
    g.jokers.fifty = false;
    shuffle([1, 2, 3], r).slice(0, 2).forEach(i => g.removed.add(i));
    showQuestion(g);
  };
  document.getElementById("ja").onclick = e => {
    g.jokers.aud = false; e.currentTarget.disabled = true;
    const live = g.order.filter(i => !g.removed.has(i));
    const sure = 0.75 - stage * 0.07;
    let votes = live.map(i => i === 0 ? sure * 100 : (1 - sure) * 100 / (live.length - 1) * (0.5 + r()));
    const sum = votes.reduce((a, b) => a + b, 0); votes = votes.map(v => Math.round(v / sum * 100));
    help.innerHTML = `<p class="gold">Das Publikum hat abgestimmt:</p><div class="votes">${g.order.map((i, k) => {
      const j = live.indexOf(i); const v = j < 0 ? 0 : votes[j];
      return `<div class="vote"><div class="vbar"><span style="height:${v}%"></span></div><b>${"ABCD"[k]}</b><small>${v} %</small></div>`;
    }).join("")}</div>`;
  };
  document.getElementById("jt").onclick = e => {
    g.jokers.tel = false; e.currentTarget.disabled = true;
    const live = g.order.filter(i => !g.removed.has(i));
    const right = r() < 0.9 - stage * 0.09;
    const guess = right ? 0 : pick(r, live.filter(i => i !== 0));
    const letter = "ABCD"[g.order.indexOf(guess)];
    const sure = stage < 2 ? "Da bin ich mir ganz sicher" : stage < 4 ? "Ich glaube" : "Ehrlich gesagt rate ich, aber ich würde sagen";
    help.innerHTML = `<p class="phone">☎ Dein Telefonjoker sagt: „${sure} – es ist <strong>${letter}</strong>.“</p>`;
  };
  on("[data-a]", async e => {
    const btn = e.currentTarget, i = +btn.dataset.a;
    document.querySelectorAll("[data-a], .joker").forEach(b => b.disabled = true);
    btn.classList.add("locked"); beep(500, 0.3);
    await sleep(1500);
    const rightBtn = document.querySelector(`[data-a="0"]`);
    rightBtn.classList.add("right");
    if (i === 0) {
      beep(880, 0.3);
      await sleep(1200);
      if (g.level === 4) return showEnd(true, 5);
      g.level++; g.order = null; g.removed = null;
      showQuestion(g);
    } else {
      btn.classList.add("wrong"); beep(200, 0.4);
      await sleep(2200);
      showEnd(false, g.level);
    }
  });
}
function showEnd(all, won) {
  beep(all ? 990 : 440, 0.4);
  const title = all ? "Du bist Millionär!" : won > 0 ? `Gewonnen: ${PRIZES[won - 1]}` : "Diesmal leider nichts";
  const body = all ? `<p class="lead">Alle fünf Fragen richtig – großartig!</p>`
    : `<p class="lead">${won > 0 ? `Du hast ${won} ${won === 1 ? "Frage" : "Fragen"} richtig beantwortet.` : "Gleich die erste Frage war knifflig."}</p>`;
  finish("show", title, `<div class="stage inner">${ladder(-1, won)}</div>${body}`, SHOW);
}

/* ---------- Was war gestern? ---------- */
function diaryView() {
  const entry = state.diary[YKEY] || ["", "", ""];
  const yname = YDATE.toLocaleDateString("de-AT", { weekday: "long" });
  const ph = ["z. B. Ich habe meine Nachbarin getroffen", "z. B. Wir waren auf einer Geburtstagsfeier", "z. B. Ich war beim Arzt"];
  view(`${backBar("Was war gestern?")}
    <h1>Was hast du gestern gemacht?</h1>
    <p class="lead">Erinnere dich an ${esc(yname)} und nenne drei Dinge: Wen hast du getroffen? Was hast du erlebt? Wo warst du?</p>
    ${[0, 1, 2].map(i => `<label class="dlabel">${i + 1}.<textarea id="d${i}" rows="2" placeholder="${ph[i]}">${esc(entry[i] || "")}</textarea></label>`).join("")}
    <p class="muted">Tipp: Mit dem Mikrofon auf der Tastatur kannst du auch sprechen statt tippen.</p>
    <p class="msg" id="dmsg"></p>
    <button class="btn big" id="dsave">Speichern</button>
    <button class="btn alt" id="dcal">Frühere Tage ansehen</button>`);
  bindGo();
  document.getElementById("dcal").onclick = () => diaryList();
  document.getElementById("dsave").onclick = () => {
    const vals = [0, 1, 2].map(i => document.getElementById("d" + i).value.trim());
    if (vals.filter(Boolean).length < 3) { document.getElementById("dmsg").textContent = "Fällt dir noch etwas ein? Bitte alle drei Felder ausfüllen."; return; }
    state.diary[YKEY] = vals; save(); beep(880, 0.2);
    finish("diary", "Danke!", `<p class="lead">Deine Erinnerungen an gestern sind im Tagebuch gespeichert.</p>
      <ul class="dlist">${vals.map(v => `<li>${esc(v)}</li>`).join("")}</ul>
      <button class="btn alt" data-go="diaryList">Tagebuch mit allen Tagen öffnen</button>`);
  };
}
let calMonth = null, calDay = null;
function diaryList(dayKey) {
  if (!calMonth) calMonth = new Date(YDATE.getFullYear(), YDATE.getMonth(), 1);
  if (dayKey !== undefined) calDay = dayKey;
  const y = calMonth.getFullYear(), m = calMonth.getMonth();
  const first = (new Date(y, m, 1).getDay() + 6) % 7; // Montag = 0
  const days = new Date(y, m + 1, 0).getDate();
  const monthName = calMonth.toLocaleDateString("de-AT", { month: "long", year: "numeric" });
  let cells = "";
  for (let i = 0; i < first; i++) cells += `<span></span>`;
  for (let d = 1; d <= days; d++) {
    const k = dkey(new Date(y, m, d));
    const has = !!state.diary[k];
    const future = new Date(y, m, d) > YDATE;
    cells += `<button class="cday ${has ? "has" : ""} ${k === calDay ? "sel" : ""}" data-day="${k}" ${future ? "disabled" : ""}>${d}</button>`;
  }
  let detail = "";
  if (calDay) {
    const [yy, mm, dd] = calDay.split("-").map(Number);
    const label = new Date(yy, mm - 1, dd).toLocaleDateString("de-AT", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
    const e = state.diary[calDay];
    detail = `<div class="dentry"><p class="eyebrow">${esc(label)}</p>${e
      ? `<ul class="dlist">${e.map(v => `<li>${esc(v)}</li>`).join("")}</ul>`
      : `<p class="muted">Für diesen Tag gibt es keinen Eintrag.</p>`}</div>`;
  }
  const count = Object.keys(state.diary).length;
  view(`${backBar("Tagebuch")}
    <h1>Mein Tagebuch</h1>
    <p class="lead">Tippe auf einen Tag, um zu sehen, was du an diesem Tag gemacht hast.</p>
    <div class="cal">
      <div class="calhead"><button class="mini" id="prevm" aria-label="Voriger Monat">‹</button><strong>${esc(monthName)}</strong><button class="mini" id="nextm" aria-label="Nächster Monat">›</button></div>
      <div class="calgrid">${["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"].map(w => `<b>${w}</b>`).join("")}${cells}</div>
      <p class="muted"><span class="legdot"></span> Tage mit Eintrag · ${count} ${count === 1 ? "Eintrag" : "Einträge"} insgesamt</p>
    </div>
    ${detail}
    ${count ? `<button class="btn alt" id="allentries">Alle Einträge als Liste</button>` : ""}`);
  bindGo();
  document.getElementById("prevm").onclick = () => { calMonth = new Date(y, m - 1, 1); diaryList(); };
  document.getElementById("nextm").onclick = () => { calMonth = new Date(y, m + 1, 1); diaryList(); };
  on("[data-day]", e => { diaryList(e.currentTarget.dataset.day); const d = document.querySelector(".dentry"); if (d) d.scrollIntoView({ behavior: "smooth", block: "center" }); });
  const all = document.getElementById("allentries");
  if (all) all.onclick = () => {
    const keys = Object.keys(state.diary).sort().reverse();
    view(`<div class="bar"><button class="back" id="tocal">‹ Kalender</button><span class="eyebrow">Tagebuch</span></div>
      <h1>Alle Einträge</h1>
      ${keys.map(k => {
        const [y2, m2, d2] = k.split("-").map(Number);
        const label = new Date(y2, m2 - 1, d2).toLocaleDateString("de-AT", { weekday: "long", day: "numeric", month: "long" });
        return `<div class="dentry"><p class="eyebrow">${esc(label)}</p><ul class="dlist">${state.diary[k].map(v => `<li>${esc(v)}</li>`).join("")}</ul></div>`;
      }).join("")}`);
    document.getElementById("tocal").onclick = () => diaryList();
  };
}

/* ---------- Start ---------- */
save();
home();
try { if ("speechSynthesis" in window) speechSynthesis.getVoices(); } catch (e) {}
if ("serviceWorker" in navigator && location.protocol === "https:") {
  navigator.serviceWorker.register("sw.js").catch(() => {});
}
})();
