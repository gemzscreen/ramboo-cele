// Chain hoist, hole in a plate, bucket swung in a circle, crane foot on gravel, bouncing ball, lot made level, for the Live Figures.
import { formatSig } from '../engine/format.js';
import { svgFigure, dimText, inkText, line, rect, ground } from './parts.js';
import { handle, tag, arrowTo } from './liveStructures.js';

const n3 = (v) => formatSig(Math.abs(v) < 0.005 ? 0 : v, 3);
const pts = (list) => list.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
const area = (cls, list) => `<polygon class="${cls}" points="${pts(list)}"/>`;
const path = (cls, list) => `<polyline class="${cls}" fill="none" points="${pts(list)}"/>`;
const dot = (cls, x, y, r) => `<circle class="${cls}" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}"/>`;
const many = (n, f) => [...Array(n + 1)].map((_, i) => f(i / n));
const f1 = (x) => x.toFixed(1);
const arc = (x, y, r, from, to) => many(30, (t) => { const a = ((from + (to - from) * t) * Math.PI) / 180; return [x + r * Math.cos(a), y - r * Math.sin(a)]; });

// ---------- Chain hoist ----------
const CH = { x: 170, y: 106, k: 0.36 };
export const smallWheel = (px) => (CH.x - px) / CH.k;
export function figLiveChainHoist(v, r) {
  const { x, y, k } = CH; const [R, q] = [v.R * k, v.r * k]; const bad = +r.F.toPrecision(3) > 400; const cls = bad ? 'fig-line-moment' : 'fig-line-shear'; const px = x + (R - q) / 2; const pr = (R + q) / 2; const py = 282; const out = [];
  out.push(rect('fig-wall', x - 60, 10, 120, 12), line('fig-line-ink', x, 22, x, y), dot('fig-member', x, y, f1(R)), dot('fig-wall', x, y, f1(q)), dot('fig-ink-fill', x, y, 4));
  // The load loop goes from the right of the large wheel to the left of the small one.
  out.push(path('fig-line-ink', [[x + R, y], [x + R, py], ...arc(px, py, pr, 0, -180), [x - q, y]]), dot('fig-member', px, py, f1(pr - 3)), dot('fig-ink-fill', px, py, 4), line('fig-line-ink', f1(px), py, f1(px), f1(py + pr + 14)), rect('fig-wall', f1(px - 34), f1(py + pr + 14), 68, 30), inkText(f1(px), f1(py + pr + 35), `${v.W.toFixed(1)} t`, 'middle'));
  // The hand chain hangs from the left of the large wheel and runs back to the right of the small one behind the wheels.
  out.push(path(cls, [[x - R, y], [x - R, 226]]), arrowTo(bad ? 'fig-moment' : 'fig-load', f1(x - R), 226, f1(x - R), 262), tag(bad ? 'fig-moment-text' : 'fig-shear-text', f1(x - R - 10), 250, `${n3(r.F)} N`, 'end'));
  const [gx, gy, W, H] = [356, 300, 200, 190]; const most = (9810 * v.W * (v.R - 60)) / (2 * v.R * 0.4); const X = (z) => gx + (W * (z - 60)) / (v.R - 60); const Y = (f) => gy - (H * f) / Math.max(most, 1);
  out.push(line('fig-dim', gx, gy, gx + W, gy), line('fig-dim', gx, gy, gx, gy - H), line('fig-line-shear', gx, f1(Y(most)), gx + W, gy)); if (most > 400) out.push(line('fig-guide', gx, f1(Y(400)), gx + W, f1(Y(400))), dimText(most > 700 ? gx + 8 : gx + W, f1(Y(400) - 8), '400 N', most > 700 ? 'start' : 'end'));
  out.push(dot(bad ? 'fig-moment' : 'fig-ink-fill', X(v.r), Y(r.F), 6), dimText(gx, gy - H - 14, 'pull on the chain'), dimText(gx, gy + 24, '60'), dimText(gx + W, gy + 24, `${v.R} mm`, 'end'), dimText(gx + W / 2, gy + 48, 'radius of the small wheel', 'middle'), handle('wheel', f1(x - q), y));
  return svgFigure({ height: 408, label: `Chain hoist with wheels of ${v.R} and ${v.r} mm in radius and a load of ${n3(v.W)} t. The hand pulls with ${n3(r.F)} N.`, body: out.join('') });
}

// ---------- Hole in a pulled plate ----------
const PH = { x: 180, y: 244, s: 0.32 };
export const holeEdge = (px) => 2 * (px - PH.x);
export function figLivePlateHole(v, r) {
  const { x, y, s } = PH; const [h, a] = [v.b / 2, v.d / 2]; const over = r.m > 248; const bad = r.s > 248; const out = [rect('fig-member', x - h, 70, v.b, 290), dot('fig-guide', x, y, a).replace('<circle ', '<circle fill="none" ')];
  for (const q of [-0.6, 0, 0.6]) out.push(arrowTo('fig-load', f1(x + q * h), 66, f1(x + q * h), 36), arrowTo('fig-load', f1(x + q * h), 364, f1(x + q * h), 394));
  // Shape of the stress beside the hole, scaled to the largest and the mean value.
  const shape = (z) => { const u = (a / z) ** 2; return 0.5 * u + 1.5 * u * u; }; const N = 60; let mean = 0; for (let j = 0; j < N; j++) mean += shape(a + ((h - a) * (j + 0.5)) / N) / N; const g = (r.s - r.m) / (2 - mean); const base = r.s - 2 * g; const S = (z) => Math.min(170, s * (base + g * shape(z)));
  for (const e of [-1, 1]) out.push(area(over ? 'fig-moment' : 'fig-shear', [[x + e * a, y], ...many(40, (t) => { const z = a + (h - a) * t; return [x + e * z, y - S(z)]; }), [x + e * h, y]]), line('fig-line-ink', f1(x + e * a), y, f1(x + e * h), y));
  out.push(line(bad ? 'fig-line-moment' : 'fig-guide', x - h - 14, f1(y - s * 248), x + h + 14, f1(y - s * 248)), dimText(x + h + 18, f1(y - s * 248 + 6), '248 MPa'));
  if (s * r.s > 170) out.push(dimText(578, 84, 'curve cut off at 530 MPa', 'end'));
  out.push(dot('fig-wall', x, y, a), inkText(x, 26, `${v.P} kN`, 'middle'), dimText(24, 28, `hole ${v.d} mm`));
  const [gx, gy, W, H] = [374, 344, 176, 136]; const X = (q) => gx + (W * q) / 0.7; const Y = (K) => gy - (H * (K - 1)) / 2; out.push(line('fig-dim', gx, gy, gx + W, gy), line('fig-dim', gx, gy, gx, gy - H), path('fig-line-shear', many(40, (t) => [X(0.7 * t), Y(2 + (1 - 0.7 * t) ** 3)])), dot('fig-ink-fill', X(v.d / v.b), Y(r.K), 6), dimText(gx - 8, f1(Y(3) + 6), '3', 'end'), dimText(gx - 8, f1(Y(2) + 6), '2', 'end'), dimText(gx - 8, gy + 6, '1', 'end'), dimText(gx, gy - H - 14, 'largest over mean stress'), dimText(gx, gy + 24, '0'), dimText(gx + W, gy + 24, '0.7', 'end'), dimText(gx + W / 2, gy + 48, 'hole over width', 'middle'));
  out.push(tag(bad ? 'fig-moment-text' : 'fig-shear-text', 578, 28, `up to ${n3(r.s)} MPa`, 'end'), dimText(578, 56, `mean ${n3(r.m)} MPa`, 'end'), handle('edge', f1(x + a), y));
  return svgFigure({ height: 402, label: `Plate ${v.b} mm wide with a hole of ${v.d} mm, pulled with ${v.P} kN. The stress beside the hole reaches ${n3(r.s)} MPa.`, body: out.join('') });
}

// ---------- Bucket swung in a circle ----------
const SB = { x: 184, y: 196, k: 100 };
export const bucketAngle = (px, py) => { const q = (Math.atan2(px - SB.x, py - SB.y) * 180) / Math.PI; const w = 5 * Math.round(((q + 360) % 360) / 5); return w >= 360 ? 0 : w; };
export function figLiveSwungBucket(v, r) {
  const { x, y, k } = SB; const a = (v.q * Math.PI) / 180; const at = (rad, side) => [x + rad * k * Math.sin(a) + side * Math.cos(a), y + rad * k * Math.cos(a) - side * Math.sin(a)]; const [R1, R2] = [v.a, v.a + v.h]; const w = 15; const bad = !r.holds; const out = [dot('fig-guide', x, y, f1(R2 * k)).replace('<circle ', '<circle fill="none" ')];
  out.push(path('fig-line-ink', [[x, y], at(R1 - 0.16, 0)]), dot('fig-ink-fill', x, y, 5)); if (r.stays) out.push(area(bad ? 'fig-moment' : 'fig-shear', [at(R1, -w), at(R1, w), at(R2, w), at(R2, -w)])); else for (const q of [-8, 4, 12]) { const [px, py] = at(R1 - 0.1, q); out.push(line('fig-line-moment', f1(px), f1(py), f1(px), f1(py + 22))); }
  out.push(path('fig-line-ink', [at(R1 - 0.16, -w), at(R2, -w), at(R2, w), at(R1 - 0.16, w)]));
  const [gx, gy, W, H] = [392, 252, 180, 180]; const top = Math.max(5, 5 * Math.ceil(r.p / 5)); const X = (q) => gx + (W * q) / 360; const Y = (p) => gy - (H * p) / top; const good = many(72, (t) => 360 * t); const runs = [[]]; for (const q of good) { const c = Math.cos((q * Math.PI) / 180); if (r.w * r.w * v.a + 9.81 * c >= 0) runs.at(-1).push([X(q), Y(Math.max(0, r.s + 9.81 * v.h * c))]); else if (runs.at(-1).length) runs.push([]); }
  out.push(line('fig-dim', gx, gy, gx + W, gy), line('fig-dim', gx, gy, gx, gy - H), ...runs.filter((q) => q.length > 1).map((q) => path(bad ? 'fig-line-moment' : 'fig-line-shear', q)), line('fig-guide', X(180), gy, X(180), gy - H));
  if (r.stays) out.push(dot('fig-ink-fill', X(v.q), Y(Math.max(0, r.here)), 6)); out.push(dimText(gx - 8, gy - H + 6, `${top}`, 'end'), dimText(gx - 8, gy + 6, '0', 'end'), dimText(gx, gy - H - 14, 'pressure, kPa'), dimText(gx, gy + 24, 'lowest', 'middle'), dimText(X(180), gy + 24, 'highest', 'middle'), dimText(gx + W, gy + 24, 'lowest', 'middle'));
  const [hx, hy] = at(R2, 0); out.push(tag(bad ? 'fig-moment-text' : 'fig-shear-text', gx, gy + 62, r.stays ? `here: ${n3(r.here)} kPa` : 'here the water falls', 'start'), dimText(gx, gy + 90, `${v.n} rpm, at least ${n3(r.m)} rpm`), dimText(24, 28, `water ${v.h.toFixed(2)} m deep`), handle('bucket', f1(hx), f1(hy)));
  return svgFigure({ height: 372, label: `Bucket with ${n3(v.h)} m of water swung in an upright circle at ${v.n} rpm. ${r.stays ? `Here the pressure on its bottom is ${n3(r.here)} kPa.` : 'Here the water falls out.'}`, body: out.join('') });
}

// ---------- Crane foot on gravel ----------
const CP = { x: 214, y: 128, k: 92 };
export const gravelDepth = (py) => (py - CP.y) / CP.k;
export function figLiveCranePad(v, r) {
  const { x, y, k } = CP; const w = (v.a * k) / 2; const c = y + v.t * k; const wide = (r.w * k) / 2; const bad = +r.c.toPrecision(3) > v.q; const sink = bad ? Math.min(14, (c - y) / 2, 4 + 10 * (r.use - 1)) : 0; const out = [];
  out.push(rect('fig-soil', 24, f1(c), 380, f1(346 - c)), rect('fig-member', 24, y, 380, f1(c - y)), area(bad ? 'fig-moment' : 'fig-shear', [[x - w, y], [x + w, y], [x + wide, c], [x - wide, c]]), line('fig-line-ink', 24, y, 404, y), line('fig-line-ink', 24, f1(c), 404, f1(c)));
  out.push(rect('fig-wall', f1(x - w), f1(y - 14 + sink), f1(2 * w), 14), rect('fig-wall', x - 26, f1(y - 26 + sink), 52, 12), rect('fig-member', x - 9, 60, 18, f1(y - 86 + sink)), arrowTo('fig-load', x, 22, x, 58), inkText(x + 16, 40, `${v.P} kN`), dimText(34, 334, 'clay')); if (c - y > 28) out.push(dimText(34, y + 24, 'gravel'));
  const n = Math.max(3, Math.round(wide / 22)); const len = Math.min(64, 6 + r.c * 0.35, 330 - c); if (len > 10) for (const q of many(n, (t) => x - wide + 6 + (2 * wide - 12) * t)) out.push(arrowTo(bad ? 'fig-moment' : 'fig-shear', f1(q), f1(c), f1(q), f1(c + len)));
  const [gx, gy, H] = [436, 330, 210]; const top = Math.max(r.p, v.q) * 1.05; const Y = (p) => gy - (H * p) / top; const over = (p) => { const z = Y(p) - 8; const l = Y(v.q); return f1(l < z + 10 && l > z - 20 ? l - 8 : z); }; out.push(line('fig-dim', gx, gy, 578, gy), rect('fig-member', gx + 14, f1(Y(r.p)), 44, f1(gy - Y(r.p))), rect(bad ? 'fig-moment' : 'fig-shear', gx + 84, f1(Y(r.c)), 44, f1(gy - Y(r.c))), line('fig-line-ink', gx, f1(Y(v.q)), 578, f1(Y(v.q))), inkText(gx + 36, over(r.p), n3(r.p), 'middle'), inkText(gx + 106, over(r.c), n3(r.c), 'middle'), dimText(gx + 36, gy + 24, 'mat', 'middle'), dimText(gx + 106, gy + 24, 'clay', 'middle'), dimText(507, 28, 'pressure, kPa', 'middle'), dimText(507, 56, `the clay can take ${v.q}`, 'middle'));
  out.push(dimText(24, 28, `mat ${v.a.toFixed(1)} m wide`), dimText(x, 372, `gravel ${v.t.toFixed(2)} m thick`, 'middle'), handle('gravel', 380, f1(c)));
  return svgFigure({ height: 384, label: `Crane foot with ${v.P} kN on a mat of ${n3(v.a)} m over ${n3(v.t)} m of gravel. The pressure on the clay is ${n3(r.c)} kPa, and it can take ${v.q} kPa.`, body: out.join('') });
}

// ---------- Bouncing ball ----------
const BO = { x: 56, y: 300, W: 508, H: 230 };
export const bounceTime = (px) => (100 * (px - BO.x)) / BO.W;
export function figLiveBounce(v, r) {
  const { x, y, W, H } = BO; const X = (t) => x + (W * t) / r.T; const Y = (z) => y - (H * z) / v.H; const list = many(24, (t) => [r.t1 * t, v.H * (1 - t * t)]); let at = r.t1; for (let j = 1; j < 90 && v.H * r.q ** j > 0.004 * v.H; j++) { const half = r.t1 * r.e ** j; const top = v.H * r.q ** j; for (const u of many(16, (t) => t).slice(1)) list.push([at + 2 * half * u, top * (1 - (2 * u - 1) ** 2)]); at += 2 * half; } const last = at;
  const past = list.filter(([t]) => t <= r.t); past.push([r.t, r.y]); const out = [ground(24, 576, y)]; const P = (q) => q.map(([t, z]) => [X(t), Y(z)]);
  out.push(path('fig-guide', P(list)), path('fig-line-shear', P(past)), line('fig-dim', f1(X(Math.min(last, r.T))), y, X(r.T), y)); for (let j = 1; j <= 4; j++) { const t = r.t1 * (1 + (2 * r.e * (1 - r.e ** (j - 1))) / (1 - r.e)) + r.t1 * r.e ** j; const z = v.H * r.q ** j; if (H * r.q ** j > 26 && 2 * r.t1 * r.e ** j * (W / r.T) > 44) out.push(dimText(f1(X(t)), f1(Y(z) - 12), n3(z), 'middle')); }
  out.push(dimText(x + 10, y - H - 12, `${v.H.toFixed(1)} m`), dimText(x, y + 34, '0 s', 'middle'), dimText(x + W, y + 34, `${n3(r.T)} s`, 'middle'), dimText(x + W / 2, y + 34, 'time', 'middle'));
  out.push(rect('fig-member', x, 356, W, 16), rect('fig-shear', x, 356, f1((W * r.way) / r.s), 16), dimText(x, 396, `way so far ${n3(r.way)} m`), dimText(x + W, 396, `whole way ${n3(r.s)} m`, 'end'), tag('fig-shear-text', 578, 28, r.hits === Infinity ? 'at rest' : `${r.hits} ${r.hits === 1 ? 'hit' : 'hits'} after ${n3(r.t)} s`, 'end'), handle('ball', f1(X(r.t)), f1(Y(r.y))));
  return svgFigure({ height: 408, label: `Height of a bouncing ball against time. It falls from ${n3(v.H)} m and reaches ${v.k}% of its height after each hit. The way so far is ${n3(r.way)} m of ${n3(r.s)} m.`, body: out.join('') });
}

// ---------- Lot made level ----------
const OL = { x: 48, y: 282, kx: 12.4, ky: 52 };
export const lotLevel = (py) => (OL.y - py) / OL.ky;
export function figLiveOwnLot(v, r) {
  const { x, y, kx, ky } = OL; const end = x + 40 * kx; const high = y - v.D * ky; const z = y - v.y * ky; const xm = x + (40 * kx * r.x) / v.D; const fits = Math.abs(r.rest) < 0.05 * r.fill; const out = [];
  out.push(area('fig-soil', [[x, y + 30], [x, z], [xm, z], [end, y], [end, y + 30]]), area('fig-shear', [[xm, z], [end, z], [end, y]]), area('fig-moment', [[x, high], [x, z], [xm, z]]), line('fig-guide', x, high, end, y), line('fig-line-ink', x, f1(z), end, f1(z)));
  if (v.D * ky - v.y * ky > 34) out.push(inkText(x + 14, f1(z - 10), 'cut')); if (v.y * ky > 34) out.push(inkText(end - 14, f1(z + 24), 'fill', 'end'));
  const g = 356; const top = Math.max(r.got, r.fill, 1); const B = (q) => (300 * q) / top; out.push(dimText(x, g + 1, 'from the cut'), rect('fig-moment', 176, g - 14, f1(B(r.got)), 18), inkText(f1(184 + B(r.got)), g + 1, `${n3(r.got)} m³`), dimText(x, g + 31, 'needed'), rect('fig-shear', 176, g + 16, f1(B(r.fill)), 18), inkText(f1(184 + B(r.fill)), g + 31, `${n3(r.fill)} m³`));
  out.push(dimText(24, 28, `fall ${v.D.toFixed(1)} m on 40 m`), tag(fits ? 'fig-shear-text' : 'fig-moment-text', 578, 28, fits ? 'the soil just fits' : r.rest > 0 ? `${n3(r.rest)} m³ left over` : `${n3(-r.rest)} m³ missing`, 'end'), handle('level', end, f1(z)));
  return svgFigure({ height: 402, label: `Section of a lot that falls ${n3(v.D)} m along 40 m, made level at ${n3(v.y)} m above its low end. The cut gives ${n3(r.got)} m³ of fill, and ${n3(r.fill)} m³ are needed.`, body: out.join('') });
}
