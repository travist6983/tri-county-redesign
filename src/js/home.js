// Homepage hero journey: one drone, one continuous path, state changes at each stop.
import { reduceMotion, lenis } from './main.js';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
import { features } from '../../templates/art.mjs';
import { tree } from '../../templates/scenes.mjs';

gsap.registerPlugin(ScrollTrigger, MotionPathPlugin);
if (lenis) lenis.on('scroll', ScrollTrigger.update);

const NS = 'http://www.w3.org/2000/svg';
const journey = document.querySelector('[data-journey]');
const waterSvg = journey.querySelector('[data-water]');
const patchLayer = journey.querySelector('[data-patches]');
const droneEl = journey.querySelector('[data-drone]');
const droneBody = droneEl.querySelector('.drone__body svg');
const pinWrap = journey.querySelector('[data-pin]');
const mq = window.matchMedia('(max-width: 760px)');

const ANCHOR = 0.5; // stops are reached when they sit at 50% of the viewport
let model = null;
let tween = null;
let mapTrigger = null;

const usePin = () => !reduceMotion && !mq.matches;

function el(tag, attrs, parent) {
  const n = document.createElementNS(NS, tag);
  for (const k in attrs) n.setAttribute(k, attrs[k]);
  parent?.appendChild(n);
  return n;
}

// Smooth S-curves with vertical tangents: monotonic in y, so y -> length is a clean lookup.
function pathD(pts) {
  let d = `M${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
  for (let i = 1; i < pts.length; i++) {
    const a = pts[i - 1], b = pts[i], k = (b.y - a.y) * 0.5;
    d += ` C${a.x.toFixed(1)} ${(a.y + k).toFixed(1)} ${b.x.toFixed(1)} ${(b.y - k).toFixed(1)} ${b.x.toFixed(1)} ${b.y.toFixed(1)}`;
  }
  return d;
}

function measure() {
  document.documentElement.classList.toggle('js-pin', usePin());
  const jr = journey.getBoundingClientRect();
  const jTop = jr.top + scrollY;
  const W = jr.width;
  const vh = innerHeight;
  const mobile = mq.matches;
  const center = (node) => { const r = node.getBoundingClientRect(); return { x: r.left - jr.left + r.width / 2, y: r.top - jr.top + r.height / 2 }; };

  const stops = [];
  journey.querySelectorAll('[data-stop]').forEach((node) => {
    const kind = node.dataset.stop;
    let p = center(node);
    if (kind === 'mapping' && usePin()) {
      // sticky stage: measure relative to its stage, then place at the wrapper's top
      const stage = node.closest('.stage');
      const sr = stage.getBoundingClientRect(), nr = node.getBoundingClientRect();
      const wrapTop = pinWrap.getBoundingClientRect().top - jr.top;
      p = { x: p.x, y: wrapTop + (nr.top + nr.height / 2 - sr.top), local: nr.top + nr.height / 2 - sr.top, wrapTop };
    }
    if (mobile && kind !== 'launch' && kind !== 'land') p.x += node.dataset.side === 'left' ? -4 : 4;
    stops.push({ kind, node, ...p });
  });
  const land = document.querySelector('[data-stop="land"]');
  const launch = stops.find((s) => s.kind === 'launch');
  const landP = center(land);
  const inner = stops.filter((s) => s.kind !== 'launch' && s.kind !== 'land');
  const pinDist = usePin() ? pinWrap.offsetHeight - vh : 0;

  // Waterway starts in the hero pond (desktop) or at the pad (mobile).
  let outlet = { x: launch.x, y: launch.y };
  let pond = null;
  const box = journey.querySelector('[data-pond]');
  if (!mobile && box) {
    const r = box.getBoundingClientRect();
    pond = { cx: r.left - jr.left + r.width * 0.6, cy: r.top - jr.top + r.height * 0.56, rx: r.width * 0.4, ry: Math.min(r.height * 0.36, r.width * 0.34) };
    outlet = { x: pond.cx, y: pond.cy };
  }
  const water = [outlet];
  const flight = [{ x: launch.x, y: launch.y }];
  if (!mobile) flight.push({ x: outlet.x, y: outlet.y + pond.ry * 0.5 });
  for (const s of inner) {
    water.push({ x: s.x, y: s.y });
    flight.push({ x: s.x, y: s.y });
    if (s.kind === 'mapping' && pinDist > 0) {
      water.push({ x: s.x, y: s.y + pinDist });
      flight.push({ x: s.x, y: s.y + pinDist });
    }
  }
  const orgs = journey.querySelector('[data-orgs]');
  const orgsR = orgs.getBoundingClientRect();
  const last = inner[inner.length - 1];
  const lakeEnd = { x: last.x, y: orgsR.top - jr.top - 40 };
  water.push(lakeEnd);
  // drone flies along the gutter beside the organizations card, then to the landing pad
  const card = orgs.querySelector('.orgs__card').getBoundingClientRect();
  const gutterX = mobile ? last.x : (last.x > W / 2 ? (card.right - jr.left + W) / 2 : (card.left - jr.left) / 2);
  flight.push({ x: gutterX, y: card.top - jr.top + card.height / 2 });
  flight.push(landP);

  return { pond, W, jTop, vh, mobile, stops, inner, launch, landP, water, flight, pinDist, H: Math.max(journey.offsetHeight, landP.y + 200) };
}

function draw(m) {
  waterSvg.replaceChildren();
  waterSvg.setAttribute('viewBox', `0 0 ${m.W} ${m.H}`);
  waterSvg.setAttribute('width', m.W);
  waterSvg.setAttribute('height', m.H);
  const defs = el('defs', {}, waterSvg);
  const g = el('linearGradient', { id: 'water-grad', gradientUnits: 'userSpaceOnUse', x1: 0, y1: 0, x2: m.W * 0.3, y2: m.H }, defs);
  [['0', '#2b87da'], ['.35', '#04e2d4'], ['.7', '#0c71c3'], ['1', '#29c4a9']].forEach(([o, c]) => el('stop', { offset: o, 'stop-color': c }, g));

  const rw = m.mobile ? 22 : 150;
  const bank = m.mobile ? 16 : 60;
  const wd = pathD(m.water);
  const common = { d: wd, fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' };
  const pondD = m.pond ? blob(m.pond) : null;
  // banks first, then water, so pond and river read as one body with no seam
  if (pondD) el('path', { d: pondD, fill: '#def3f5', stroke: '#def3f5', 'stroke-width': bank, 'stroke-linejoin': 'round' }, waterSvg);
  el('path', { ...common, stroke: '#def3f5', 'stroke-width': rw + bank }, waterSvg);
  if (pondD) el('path', { d: pondD, fill: 'none', stroke: 'rgba(4,226,212,.28)', 'stroke-width': 14 }, waterSvg);
  el('path', { ...common, stroke: 'rgba(4,226,212,.28)', 'stroke-width': rw + (m.mobile ? 4 : 14) }, waterSvg);
  const wg = el('g', {}, waterSvg);
  if (pondD) el('path', { d: pondD, fill: 'url(#water-grad)' }, wg);
  el('path', { ...common, stroke: 'url(#water-grad)', 'stroke-width': rw }, wg);
  if (!m.mobile) {
    // surface texture: two dashed lines inside the banks
    el('path', { ...common, stroke: 'rgba(255,255,255,.35)', 'stroke-width': 2, 'stroke-dasharray': '2 28', transform: `translate(${-rw * 0.24} 0)` }, waterSvg);
    el('path', { ...common, stroke: 'rgba(255,255,255,.28)', 'stroke-width': 2, 'stroke-dasharray': '18 36', transform: `translate(${rw * 0.22} 0)` }, waterSvg);
  }
  // shade trees along the banks at each stop, so the waterway reads as an aerial map
  if (!m.mobile) {
    const trees = el('g', { opacity: '.9' }, waterSvg);
    let html = '';
    m.inner.forEach((st, i) => {
      if (st.kind === 'mapping') return;
      let seed = 17 + i * 31;
      const rnd = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
      const out = st.node.dataset.side === 'right' ? 1 : -1; // away from the copy
      const edge = rw / 2 + bank / 2 + 28;
      for (let k = 0; k < 5; k++) {
        const x = st.x + out * (edge + 10 + rnd() * 120), y = st.y - 220 + rnd() * 440;
        if (x > 20 && x < m.W - 20) html += tree(x, y, 16 + rnd() * 18);
      }
      for (let k = 0; k < 2; k++) html += tree(st.x - out * (edge + 14 + rnd() * 30), st.y - 260 + rnd() * 120 + k * 360, 12 + rnd() * 10);
    });
    trees.innerHTML = html;
  }
  // the drone's survey track: the only thing that "reveals"; the water never changes
  el('path', { d: pathD(m.flight), fill: 'none', stroke: 'rgba(32,35,50,.32)', 'stroke-width': m.mobile ? 1.5 : 2, 'stroke-dasharray': '2 9', 'stroke-linecap': 'round' }, waterSvg);
  const flightPath = el('path', { d: pathD(m.flight), fill: 'none', stroke: 'none', id: 'flight-path' }, waterSvg);

  // vegetation patches that drift through the survey frame while the mapping stop is pinned
  patchLayer.replaceChildren();
  const map = m.inner.find((s) => s.kind === 'mapping');
  if (map && m.pinDist > 0) {
    [[-46, 0.3], [52, 0.62], [-30, 0.95]].forEach(([dx, f]) => {
      const d = document.createElement('div');
      d.className = 'feature feature--patches';
      d.style.left = `${map.x + dx}px`;
      d.style.top = `${map.y + m.pinDist * f + m.vh * 0.25}px`;
      d.innerHTML = features.patches();
      patchLayer.appendChild(d);
    });
  }
  return flightPath;
}

// organic pond outline (smooth closed curve through a wobbly ellipse)
function blob({ cx, cy, rx, ry }) {
  const n = 14, pts = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    const k = 1 + 0.07 * Math.sin(a * 3 + 0.8) + 0.05 * Math.sin(a * 5 + 2.1);
    pts.push([cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k]);
  }
  let d = `M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
  }
  return d + 'Z';
}

// y (journey coords) -> length along the flight path. Sampled analytically from the
// cubic segments we generated (getPointAtLength on a page-long path is slow).
function buildLUT(pts) {
  const xs = [pts[0].x], ys = [pts[0].y], ls = [0];
  for (let i = 1; i < pts.length; i++) {
    const a = pts[i - 1], b = pts[i], k = (b.y - a.y) * 0.5;
    const P = [[a.x, a.y], [a.x, a.y + k], [b.x, b.y - k], [b.x, b.y]];
    const steps = 48;
    for (let j = 1; j <= steps; j++) {
      const t = j / steps, u = 1 - t;
      const x = u * u * u * P[0][0] + 3 * u * u * t * P[1][0] + 3 * u * t * t * P[2][0] + t * t * t * P[3][0];
      const y = u * u * u * P[0][1] + 3 * u * u * t * P[1][1] + 3 * u * t * t * P[2][1] + t * t * t * P[3][1];
      ls.push(ls[ls.length - 1] + Math.hypot(x - xs[xs.length - 1], y - ys[ys.length - 1]));
      xs.push(x); ys.push(y);
    }
  }
  const N = xs.length - 1;
  return { total: ls[N], N, xs: Float32Array.from(xs), ys: Float32Array.from(ys), ls: Float32Array.from(ls) };
}
function lengthAtY(lut, y) {
  const { ys, ls, N, total } = lut;
  if (y <= ys[0]) return 0;
  if (y >= ys[N]) return total;
  let lo = 0, hi = N;
  while (hi - lo > 1) { const mid = (lo + hi) >> 1; if (ys[mid] < y) lo = mid; else hi = mid; }
  const t = (y - ys[lo]) / Math.max(1e-6, ys[hi] - ys[lo]);
  return ls[lo] + t * (ls[hi] - ls[lo]);
}

// scroll -> drone y, piecewise linear through keyframes (each stop centered in viewport)
function buildKeys(m) {
  const maxScroll = document.documentElement.scrollHeight - innerHeight;
  const keys = [{ s: 0, y: m.launch.y, kind: 'launch' }];
  const push = (s, y, kind, node) => {
    const prev = keys[keys.length - 1];
    keys.push({ s: Math.max(prev.s + 1, Math.min(s, maxScroll)), y, kind, node });
  };
  for (const st of m.inner) {
    if (st.kind === 'mapping' && m.pinDist > 0) {
      const s0 = m.jTop + st.wrapTop;
      push(s0, st.y, 'mapping-in', st.node);
      push(s0 + m.pinDist, st.y + m.pinDist, 'mapping-out', st.node);
    } else push(m.jTop + st.y - ANCHOR * m.vh, st.y, st.kind, st.node);
  }
  const gut = m.flight[m.flight.length - 2];
  push(Math.min(m.jTop + gut.y - ANCHOR * m.vh, maxScroll - m.vh * 0.2), gut.y, 'cruise');
  push(maxScroll, m.landP.y, 'land');
  // if clamping squeezed the tail, spread the last keys evenly up to maxScroll
  for (let i = keys.length - 2; i > 0; i--) if (keys[i].s >= keys[i + 1].s) keys[i].s = keys[i + 1].s - 2;
  return { keys, maxScroll };
}

function droneYAt(keys, s) {
  if (s <= keys[0].s) return keys[0].y;
  for (let i = 1; i < keys.length; i++) {
    if (s <= keys[i].s) {
      const a = keys[i - 1], b = keys[i];
      return a.y + ((s - a.s) / (b.s - a.s)) * (b.y - a.y);
    }
  }
  return keys[keys.length - 1].y;
}

let rot = 0;
function setState(st) { if (droneEl.dataset.state !== st) droneEl.dataset.state = st; }

function update() {
  if (!model) return;
  const { lut, keys, m } = model;
  const s = scrollY;
  const y = droneYAt(keys.keys, s);
  const len = lengthAtY(lut, y);
  tween.progress(len / lut.total);

  // heading: bank toward the direction of travel, clamped so it reads as a tilt
  let i = 0, hi = lut.N; while (hi - i > 1) { const mid = (i + hi) >> 1; if (lut.ls[mid] < len) i = mid; else hi = mid; }
  const dx = lut.xs[i + 1] - lut.xs[i], dy = lut.ys[i + 1] - lut.ys[i];
  const target = Math.max(-38, Math.min(38, (Math.atan2(dy, dx) * 180) / Math.PI - 90));
  rot += (target - rot) * 0.18;
  droneBody.style.transform = `rotate(${rot.toFixed(2)}deg)`;

  // state machine
  if (s < 30) return setState('docked');
  if (s >= keys.maxScroll - 4) return setState('landed');
  const near = 70;
  for (const k of keys.keys) {
    if (k.kind === 'mapping-in' || k.kind === 'mapping-out') {
      const a = keys.keys.find((q) => q.kind === 'mapping-in'), b = keys.keys.find((q) => q.kind === 'mapping-out');
      if (y >= a.y - near && y <= b.y + near) return setState('mapping');
    } else if (k.node && Math.abs(y - k.y) < near) return setState('survey');
  }
  setState('cruise');
}

function buildMappingTimeline() {
  mapTrigger?.kill();
  if (!usePin()) return;
  const frame = pinWrap.querySelector('.survey-frame');
  const tl = gsap.timeline({ defaults: { ease: 'none' } });
  tl.fromTo(frame.querySelector('.brackets'), { scale: 1.25, opacity: 0, transformOrigin: '50% 50%' }, { scale: 1, opacity: 1, duration: 0.12 })
    .to(frame.querySelectorAll('.g'), { strokeDashoffset: 0, duration: 0.35, stagger: 0.03 }, 0.08)
    .fromTo(frame.querySelector('.scan'), { y: 0 }, { y: 297, duration: 0.4, repeat: 1, yoyo: true }, 0.2)
    .to(frame.querySelector('.scan'), { opacity: 0, duration: 0.05 }, 0.98);
  mapTrigger = ScrollTrigger.create({ trigger: pinWrap, start: 'top top', end: 'bottom bottom', scrub: 0.4, animation: tl });
}

function build() {
  const m = measure();
  const flightPath = draw(m);
  tween?.kill();
  gsap.set(droneEl, { x: 0, y: 0, margin: 0 });
  tween = gsap.to(droneEl, { motionPath: { path: flightPath, align: flightPath, alignOrigin: [0.5, 0.5] }, duration: 1, ease: 'none', paused: true });
  model = { m, lut: buildLUT(m.flight), keys: buildKeys(m) };
  buildMappingTimeline();
  ScrollTrigger.refresh();
  if (reduceMotion) {
    // static: drone docked on the launch pad, everything else drawn and readable
    tween.progress(0);
    setState('docked');
    model = null;
  } else update();
  droneEl.classList.add('is-ready');
}

// loop animations (aerator/fountain rings) only while their stage is on screen
document.querySelectorAll('[data-stage]').forEach((stage) => {
  const smil = stage.querySelectorAll('svg.scene');
  smil.forEach((svg) => svg.pauseAnimations?.());
  ScrollTrigger.create({
    trigger: stage, start: 'top bottom', end: 'bottom top', toggleClass: { targets: stage, className: 'in-view' },
    onToggle: (self) => { if (!reduceMotion) smil.forEach((svg) => (self.isActive ? svg.unpauseAnimations?.() : svg.pauseAnimations?.())); },
  });
});

let raf = 0;
const onScroll = () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; update(); }); };
addEventListener('scroll', onScroll, { passive: true });
let rt;
addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(maybeBuild, 150); });
mq.addEventListener('change', build);

let lastSig = '';
function maybeBuild() {
  const sig = `${innerWidth}x${innerHeight}:${journey.offsetHeight}`;
  if (sig !== lastSig) { lastSig = sig; build(); }
}
maybeBuild();
document.fonts?.ready.then(maybeBuild);
addEventListener('load', maybeBuild);
