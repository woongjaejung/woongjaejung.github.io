// Story view: one scroll progress value p (0..1) drives every transform.
// QA hooks: ?p=<0..1>  ?screenshot=1  ?reducedMotion=1  ?lang=en|ko

const Q = new URLSearchParams(location.search);
const SHOT = Q.get("screenshot") === "1";
const P_FORCED = Q.has("p") ? clamp(Number(Q.get("p")) || 0, 0, 1) : null;
const REDUCED = Q.get("reducedMotion") === "1" || matchMedia("(prefers-reduced-motion: reduce)").matches;
const FINE = matchMedia("(pointer: fine)").matches && !REDUCED && !SHOT;
const OVERSCAN = 1.12;
const LAYER_DIR = "assets/story/layers/";

// Visible alpha bounds (fractions of the 16:9 frame, from inspect-alpha) and
// the outward direction each cutout may travel (never inward, so cut edges stay offscreen).
// pan: on portrait screens, which horizontal point of the frame sits at the viewport centre.
// v3: six scenes. Boxes of the stage B layers were measured with inspect-alpha (>5% alpha).
const SCENES = [
  { id: "s1", span: [0, 0.2], pan: 0.5, mid: { box: [0, 0.629, 0.373, 1], dir: [-1, 1], tuck: 0.035 }, near: { box: [0.484, 0, 1, 0.558], dir: [1, -1], tuck: 0.09 } },
  { id: "s2", span: [0.13, 0.4], pan: 0.33, mid: { box: [0, 0.661, 0.465, 1], dir: [-1, 1] }, near: { box: [0.697, 0, 1, 0.323], dir: [1, -1] } },
  // near: flow cell at the bottom centre, covering the grey box painted on the plate
  { id: "s3", span: [0.33, 0.6], pan: 0.7, mid: { box: [0.628, 0.616, 1, 1], dir: [1, 1], amp: 0.5 }, near: { box: [0.2349, 0.5051, 0.5195, 1], dir: [0, 1] } },
  // RAG scene: copy in the left half; mid = answer panel and beams (right), near = paper fragments on the top/right/bottom edges
  { id: "s4", span: [0.53, 0.77], pan: 0.5, mid: { box: [0.4706, 0.0917, 1, 0.8486], dir: [1, 0], amp: 0.5 }, near: { box: [0.2719, 0, 1, 1], dir: [1, 0] } },
  // mid: four GPU cards bottom right, streams rising into a graph
  { id: "s5", span: [0.71, 0.93], pan: 0.4, mid: { box: [0.4958, 0.0667, 1, 1], dir: [1, 1], amp: 0.5 }, near: { box: [0.515, 0, 1, 0.462], dir: [1, -1], tuck: 0.04 } },
  // mid: small helix over rooftops bottom left, opposite the plate's helix
  { id: "s6", span: [0.88, 1], pan: 0.8, mid: { box: [0, 0.5731, 0.3635, 1], dir: [-1, 1] }, near: { box: [0, 0, 0.203, 1], dir: [-1, 0] } },
];

// Transitions: the seam between abutting scenes is always hidden inside the wipe band's solid spine.
// band = solid span of the wipe image along the travel axis (fractions of the frame).
// Axes: down, left, down, left, up (never the same axis three times in a row).
const TRANSITIONS = [
  { from: 0, to: 1, start: 0.13, end: 0.2, axis: "down", wipe: "w1", band: [0.4694, 0.5741] },
  { from: 1, to: 2, start: 0.33, end: 0.4, axis: "left", wipe: "w2", band: [0.3833, 0.6161] },
  { from: 2, to: 3, start: 0.53, end: 0.6, axis: "down", wipe: "w3", band: [0.475, 0.5699] },
  { from: 3, to: 4, start: 0.71, end: 0.77, axis: "left", wipe: "w4", band: [0.3661, 0.6302] },
  { from: 4, to: 5, start: 0.88, end: 0.93, axis: "up", wipe: "w5", band: [0.3884, 0.5949] },
];
// Title fade and the ink switch follow the timeline instead of fixed numbers.
const COVER_FADE = [0.075, 0.125];
const LAST = TRANSITIONS[TRANSITIONS.length - 1];
// data-ink flips a quarter of the way into the transition that brings in the finale (S6),
// the same relative point as v2 (0.875 inside 0.86-0.92).
const INK_AT = LAST.start + 0.25 * (LAST.end - LAST.start);

const AMP = { zoom: 0.035, mid: 0.018, near: 0.045 };
const POINTER = { scene: -4, mid: 7, near: 14 };

let copy = null, content = null, repos = null;
let lang = "en";
const els = { scenes: [], wipes: [] };
let vw = innerWidth, vh = innerHeight, fw = 0, fh = 0;
let pTarget = 0, pCur = 0, ptrX = 0, ptrY = 0, ptrCurX = 0, ptrCurY = 0;

function clamp(v, a, b) { return Math.min(b, Math.max(a, v)); }
function smooth(a, b, x) { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); }
function ease(t) { return 0.5 - Math.cos(Math.PI * t) / 2; }
function get(obj, path) { return path.split(".").reduce((o, k) => (o == null ? o : o[k]), obj); }
function tr(path) { const v = get(copy, path); return v ? (v[lang] ?? v.en ?? "") : ""; }
// Content from data/content.json may carry en/em dashes; the story view uses plain hyphens.
function clean(s) { return String(s ?? "").replace(/\s*[\u2013\u2014]\s*/g, " - "); }
function pick(f) { return clean(f && typeof f === "object" ? (f[lang] ?? f.en) : f); }
function readLang() { try { return localStorage.getItem("lang"); } catch { return null; } }
function writeLang(v) { try { localStorage.setItem("lang", v); } catch { /* private mode */ } }

/* ---------- build ---------- */

function img(name, cls, eager) {
  const el = document.createElement("img");
  el.className = `layer ${cls}`;
  el.alt = "";
  el.draggable = false;
  // Phones get the 1920 copy even on 3x screens to keep the download small.
  el.sizes = "(max-width: 900px) 640px, max(112vw, 199.1vh)";
  el.dataset.srcset = `${LAYER_DIR}${name}-1920.webp 1920w, ${LAYER_DIR}${name}-3840.webp 3840w`;
  el.dataset.src = `${LAYER_DIR}${name}-1920.webp`;
  if (eager) arm(el);
  return el;
}
function arm(el) {
  if (el.dataset.armed) return;
  el.dataset.armed = "1";
  el.srcset = el.dataset.srcset;
  el.src = el.dataset.src;
}

function build() {
  SCENES.forEach((s, i) => {
    const section = document.getElementById(s.id);
    const frame = section.querySelector(".frame");
    const eager = SHOT || i === 0;
    const scene = img(`${s.id}-scene`, "z-scene", eager);
    const mid = img(`${s.id}-mid`, "z-mid", eager);
    const near = img(`${s.id}-near`, "z-near", eager);
    frame.prepend(scene);
    frame.append(mid, near);
    els.scenes.push({ section, frame, scene, mid, near, copy: section.querySelector(".copy"), title: section.querySelector(".cover-title") });
  });
  const wrap = document.getElementById("wipes");
  TRANSITIONS.forEach((t) => {
    const div = document.createElement("div");
    div.className = "wipe";
    const im = img(t.wipe, "", SHOT);
    im.className = "";
    div.append(im);
    wrap.append(div);
    els.wipes.push({ div, img: im });
  });
}

/* ---------- copy ---------- */

function renderCopy() {
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-k]").forEach((el) => { const v = tr(el.dataset.k); if (v) el.textContent = v; });
  document.querySelectorAll("[data-k-aria]").forEach((el) => { const v = tr(el.dataset.kAria); if (v) el.setAttribute("aria-label", v); });

  const list = document.getElementById("repo-list");
  list.textContent = "";
  const byName = new Map((repos || []).map((r) => [r.name, r]));
  for (const r of copy.ai.repos) {
    const src = byName.get(r.name);
    if (!src) continue; // only repos that exist in data/repos.json
    const li = document.createElement("li");
    const a = document.createElement("a");
    a.href = src.html_url;
    a.target = "_blank";
    a.rel = "noopener";
    a.textContent = r.name;
    const p = document.createElement("p");
    p.textContent = r[lang] ?? r.en;
    li.append(a, p);
    list.append(li);
  }

  // S4 button: the address comes from data/repos.json at runtime; hidden if the repo is not listed.
  const ragLink = document.getElementById("rag-link");
  const ragRepo = byName.get(copy.rag?.repo);
  if (ragRepo?.html_url) { ragLink.href = ragRepo.html_url; ragLink.hidden = false; }
  else { ragLink.removeAttribute("href"); ragLink.hidden = true; }

  const c = content.contact;
  document.getElementById("email-link").href = `mailto:${c.email}`;
  for (const l of c.links) {
    const id = l.label === "GitHub" ? "github-link" : l.label === "LinkedIn" ? "linkedin-link" : null;
    if (id) document.getElementById(id).href = l.url;
  }
  renderResume();
  renderPapers();
}

function entry(when, what, where, href) {
  const li = document.createElement("li");
  const a = document.createElement("span");
  a.className = "when"; a.textContent = when;
  const b = document.createElement(href ? "a" : "span");
  b.className = "what"; b.textContent = what;
  if (href) { b.href = href; b.target = "_blank"; b.rel = "noopener"; }
  const c = document.createElement("span");
  c.className = "where"; c.textContent = where;
  li.append(a, b, c);
  return li;
}

function renderResume() {
  const body = document.getElementById("resume-body");
  body.textContent = "";
  const section = (title, items) => {
    const h = document.createElement("h3"); h.textContent = title;
    const ul = document.createElement("ul"); ul.className = "entries";
    items.forEach((i) => ul.append(i));
    body.append(h, ul);
  };
  section(tr("ui.experience"), content.experience.map((e) => entry(clean(e.period), pick(e.title), `${pick(e.org)}. ${pick(e.summary)}`)));
  section(tr("ui.education"), content.education.map((e) => entry(clean(e.period), pick(e.degree), pick(e.school))));
  section(tr("ui.publications"), content.publications.map((p) => entry(p.year, clean(p.title), `${p.venue}. ${p.authors === "First author" ? tr("ui.first_author") : tr("ui.co_author")}`, p.link)));
  const h = document.createElement("h3"); h.textContent = tr("ui.skills");
  const tags = document.createElement("div"); tags.className = "tags";
  content.skills.forEach((s) => { const t = document.createElement("span"); t.textContent = s.name; tags.append(t); });
  body.append(h, tags);
}

function renderPapers() {
  const ul = document.getElementById("papers-body");
  ul.textContent = "";
  content.publications.forEach((p) => ul.append(entry(p.year, clean(p.title), `${p.venue}. ${p.authors === "First author" ? tr("ui.first_author") : tr("ui.co_author")}`, p.link)));
}

/* ---------- layout & render ---------- */

function layout() {
  vw = innerWidth; vh = innerHeight;
  const cover = Math.max(vw, (vh * 16) / 9) * OVERSCAN;
  fw = cover; fh = (cover * 9) / 16;
  document.documentElement.style.setProperty("--fw", `${fw}px`);
  document.documentElement.style.setProperty("--fh", `${fh}px`);
  render(pCur, true);
}

function sceneOffsets(p) {
  // returns per scene: {on, x, y, opacity}
  const st = SCENES.map(() => ({ on: false, x: 0, y: 0, o: 1 }));
  let active = -1;
  if (p < TRANSITIONS[0].start) active = 0;
  for (let i = 0; i < TRANSITIONS.length; i++) {
    const T = TRANSITIONS[i];
    if (p > T.start && p < T.end) {
      const t = ease((p - T.start) / (T.end - T.start));
      const a = st[T.from], b = st[T.to];
      a.on = b.on = true;
      if (REDUCED) { b.o = t; }
      else if (T.axis === "down") { a.y = -t * vh; b.y = (1 - t) * vh; }
      else if (T.axis === "up") { a.y = t * vh; b.y = -(1 - t) * vh; }
      else { a.x = -t * vw; b.x = (1 - t) * vw; }
      return { st, trans: i, t };
    }
    const next = TRANSITIONS[i + 1];
    if (p >= T.end && (!next || p <= next.start)) active = T.to;
  }
  if (p === TRANSITIONS[0].start) active = 0;
  if (active >= 0) st[active].on = true;
  return { st, trans: -1, t: 0 };
}

function render(p, force) {
  const { st, trans, t } = sceneOffsets(p);
  const px = FINE ? ptrCurX : 0, py = FINE ? ptrCurY : 0;
  const frameLeft = (vw - fw) / 2, frameTop = (vh - fh) / 2;

  const portrait = vw < vh * 0.9;
  SCENES.forEach((s, i) => {
    const e = els.scenes[i], o = st[i];
    e.section.classList.toggle("on", o.on);
    if (!o.on) return;
    // Portrait screens see a narrow slice of the 16:9 frame: pan it to the planned copy pocket.
    const room = (fw - vw) / 2;
    const pan = portrait ? clamp((0.5 - s.pan) * fw, -room, room) : 0;
    e.frame.style.setProperty("--pan", `${pan}px`);
    if (!e.scene.dataset.armed) [e.scene, e.mid, e.near].forEach(arm);
    e.section.style.transform = `translate3d(${o.x}px, ${o.y}px, 0)`;
    e.section.style.opacity = o.o < 1 ? String(o.o) : "";
    const u = REDUCED ? 0.5 : clamp((p - s.span[0]) / (s.span[1] - s.span[0]), 0, 1);
    const zoom = REDUCED ? 1 : 1 + AMP.zoom * u;
    e.scene.style.transform = `translate3d(${px * POINTER.scene}px, ${py * POINTER.scene}px, 0) scale(${zoom})`;
    for (const k of ["mid", "near"]) {
      const cfg = s[k];
      // tuck: fixed outward offset that keeps a cutout clear of the copy on short 16:9 screens
      const amp = (REDUCED ? 0 : AMP[k] * (cfg.amp ?? 1) * u) + (cfg.tuck ?? 0);
      // pointer parallax only pushes outward as well, so cut edges never show
      const ox = cfg.dir[0] * (amp * fw + Math.max(0, cfg.dir[0] * -px) * POINTER[k]);
      const oy = cfg.dir[1] * (amp * fh + Math.max(0, cfg.dir[1] * -py) * POINTER[k]);
      e[k].style.transform = `translate3d(${ox}px, ${oy}px, 0)`;
      // cull cutouts whose visible bounds left the viewport
      const x0 = frameLeft + pan + o.x + ox + cfg.box[0] * fw, x1 = frameLeft + pan + o.x + ox + cfg.box[2] * fw;
      const y0 = frameTop + o.y + oy + cfg.box[1] * fh, y1 = frameTop + o.y + oy + cfg.box[3] * fh;
      e[k].classList.toggle("off", x1 <= 0 || x0 >= vw || y1 <= 0 || y0 >= vh);
    }
    if (e.title) {
      // cover stays fully readable until COVER_FADE[0], then drifts up and fades before the first wipe
      const f = smooth(COVER_FADE[0], COVER_FADE[1], p);
      e.title.style.opacity = String(1 - f);
      e.title.style.transform = REDUCED ? "translate(-50%, -50%)" : `translate(-50%, -50%) translateY(${-f * 9}dvh)`;
      e.copy.style.opacity = String(1 - f);
    }
  });

  els.wipes.forEach((w, i) => {
    const on = !REDUCED && i === trans;
    w.div.classList.toggle("on", on);
    if (!on) return;
    arm(w.img);
    const T = TRANSITIONS[i];
    const c = (T.band[0] + T.band[1]) / 2;
    if (T.axis === "left") {
      const bw = (T.band[1] - T.band[0]) * fw;
      const xc = vw + bw / 2 - t * (vw + bw);
      w.div.style.transform = `translate3d(${xc - c * fw}px, ${frameTop}px, 0)`;
    } else {
      const bh = (T.band[1] - T.band[0]) * fh;
      const yc = T.axis === "down" ? vh + bh / 2 - t * (vh + bh) : -bh / 2 + t * (vh + bh);
      w.div.style.transform = `translate3d(${frameLeft}px, ${yc - c * fh}px, 0)`;
    }
  });

  const chrome = document.getElementById("chrome");
  const show = p > 0.0125;
  if (chrome.classList.contains("on") !== show || force) {
    chrome.classList.toggle("on", show);
    if (show) chrome.removeAttribute("inert"); else chrome.setAttribute("inert", "");
  }
  document.body.dataset.ink = p > INK_AT ? "dark" : "light";
}

/* ---------- scroll ---------- */

function maxScroll() { return Math.max(1, document.documentElement.scrollHeight - innerHeight); }
function readScroll() { pTarget = clamp(scrollY / maxScroll(), 0, 1); }

function loop() {
  const smoothing = SHOT || REDUCED ? 1 : 0.14;
  pCur += (pTarget - pCur) * smoothing;
  if (Math.abs(pTarget - pCur) < 0.00005) pCur = pTarget;
  ptrCurX += (ptrX - ptrCurX) * 0.08;
  ptrCurY += (ptrY - ptrCurY) * 0.08;
  render(pCur);
  requestAnimationFrame(loop);
}

function jump(p) {
  const top = p * maxScroll();
  scrollTo({ top, behavior: REDUCED ? "auto" : "smooth" });
}

/* ---------- QA ---------- */

// Text boxes for qa_capture.mjs: the glyph run of each visible text element (Range bounds),
// so a pill button is measured against its own fill rather than its rounded corners.
function qaTextBoxes() {
  const out = [];
  const sel = ".brand-mark, #chrome .btn, .cover-title, .copy h2, .copy p, .copy .btn, .repos a, .views span, .views a";
  for (const el of document.querySelectorAll(sel)) {
    if (el.closest("dialog")) continue;
    let op = 1;
    for (let cur = el; cur && cur.nodeType === 1; cur = cur.parentElement) {
      const cs = getComputedStyle(cur);
      if (cs.display === "none" || cs.visibility === "hidden") { op = 0; break; }
      op *= parseFloat(cs.opacity || "1");
    }
    if (op < 0.25 || !el.textContent.trim()) continue;
    const range = document.createRange();
    range.selectNodeContents(el);
    const r = range.getBoundingClientRect();
    // Pills: include a 4px margin of their own fill (CSS padding is larger) so the sample
    // holds real background pixels, not only anti-aliased glyph edges.
    const pad = el.matches(".btn, .views a") ? 4 : 0;
    const x0 = Math.max(0, Math.round(r.left) - pad), y0 = Math.max(0, Math.round(r.top) - pad);
    const x1 = Math.min(vw, Math.round(r.right) + pad), y1 = Math.min(vh, Math.round(r.bottom) + pad);
    if (x1 - x0 < 4 || y1 - y0 < 4) continue;
    const cs = getComputedStyle(el);
    const tag = el.classList.contains("cover-title") ? "h1 cover-title" : el.tagName.toLowerCase();
    out.push({
      label: `${tag}: ${el.textContent.trim().replace(/\s+/g, " ").slice(0, 36)}`,
      color: cs.color, opacity: op,
      fontSize: parseFloat(cs.fontSize), fontWeight: parseInt(cs.fontWeight, 10) || 400,
      x0, y0, x1, y1,
      // Pill controls sit on their own opaque CSS fill, so photo-variance (bg_std) does not apply;
      // median, worst-15% and sub-cell contrast are still checked against the rendered pixels.
      allowBusyBg: el.matches(".btn, .views a"),
    });
  }
  return out;
}

/* ---------- boot ---------- */

function waitImg(el) {
  return new Promise((res) => {
    if (el.complete && el.naturalWidth > 0) return res();
    const done = () => res();
    el.addEventListener("load", done, { once: true });
    el.addEventListener("error", done, { once: true });
    setTimeout(done, 15000);
  });
}

async function boot() {
  if (SHOT) document.documentElement.classList.add("shot");
  const qLang = Q.get("lang");
  lang = qLang === "ko" || qLang === "en" ? qLang : readLang() === "ko" ? "ko" : "en";

  const [c1, c2, c3] = await Promise.all([
    fetch("assets/story/copy.json").then((r) => r.json()),
    fetch("data/content.json").then((r) => r.json()),
    fetch("data/repos.json").then((r) => r.json()).catch(() => null),
  ]);
  copy = c1; content = c2;
  repos = Array.isArray(c3) ? c3 : c3?.repos ?? [];

  build();
  renderCopy();

  const start = P_FORCED ?? 0;
  pTarget = pCur = start;
  layout();
  if (P_FORCED != null) scrollTo(0, P_FORCED * maxScroll());

  // Wait for the images of the beat on screen, then fonts.
  const visible = els.scenes.filter((e) => e.section.classList.contains("on")).flatMap((e) => [e.scene, e.mid, e.near]);
  visible.push(...els.wipes.filter((w) => w.div.classList.contains("on")).map((w) => w.img));
  await Promise.all(visible.map(waitImg));
  await document.fonts.ready;

  const loader = document.getElementById("stage-loader");
  if (SHOT) loader.style.display = "none"; else loader.classList.add("done");

  addEventListener("resize", layout, { passive: true });
  addEventListener("scroll", readScroll, { passive: true });
  if (P_FORCED == null) readScroll(); else pTarget = P_FORCED;
  if (FINE) addEventListener("pointermove", (ev) => { ptrX = ev.clientX / vw - 0.5; ptrY = ev.clientY / vh - 0.5; }, { passive: true });

  document.querySelector(".brand-mark").addEventListener("click", (ev) => { ev.preventDefault(); jump(0); });
  document.querySelectorAll("[data-open]").forEach((b) => b.addEventListener("click", () => document.getElementById(b.dataset.open).showModal()));
  document.querySelectorAll("dialog").forEach((d) => {
    d.querySelector("[data-close]").addEventListener("click", () => d.close());
    d.addEventListener("click", (ev) => { if (ev.target === d) d.close(); });
  });
  document.getElementById("lang-btn").addEventListener("click", () => {
    lang = lang === "ko" ? "en" : "ko";
    writeLang(lang);
    renderCopy();
  });

  if (SHOT) {
    render(pCur, true);
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    window.__QA_TEXT_BOXES__ = qaTextBoxes();
    document.body.id = "screenshot-ready";
    return;
  }
  requestAnimationFrame(loop);

  // Warm the remaining layers in story order after the first beat is up.
  const rest = [...els.scenes.flatMap((e) => [e.scene, e.mid, e.near]), ...els.wipes.map((w) => w.img)];
  for (const el of rest) {
    if (!el.dataset.armed) { arm(el); await waitImg(el); }
    if (el.decode) await el.decode().catch(() => {});
  }
}

boot();
