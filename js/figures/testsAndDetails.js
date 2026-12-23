// Exam figures: ball thrown from a roof, footing under a block wall, bent tendon, hooked bar, braced column, pipe strut,
// stress-strain curve, block weighed in water, timber block and sand in a flask. Givens only.
import { metres as m, svgFigure, verticalDimension, dimensionLine, dimText, inkText, line, rect, ground, loadArrow } from './parts.js';

const n = (x) => x.toFixed(1);
const poly = (cls, pts) => `<polygon class="${cls}" points="${pts.map((p) => p.map(n).join(',')).join(' ')}"/>`;
const path = (cls, d) => `<path class="${cls}" fill="none" d="${d}"/>`;
const lines = (x, y, texts, step = 34) => texts.map((t, i) => inkText(x, y + i * step, t)).join('');
const dot = (x, y, r = 4) => `<circle class="fig-ink-fill" cx="${n(x)}" cy="${n(y)}" r="${r}"/>`;
const ring = (cls, x, y, r) => `<circle class="${cls}" cx="${n(x)}" cy="${n(y)}" r="${n(r)}"/>`;
const curve = (cls, x0, x1, f, N = 40) => path(cls, `M${Array.from({ length: N + 1 }, (_, i) => { const x = x0 + ((x1 - x0) * i) / N; return `${n(x)},${n(f(x))}`; }).join(' L')}`);

export function figRoofThrow({ H, V, th }) {
  const a = (th * Math.PI) / 180; const x0 = 150; const y0 = 160; const base = 300; const R = 330; const p = Math.tan(a); const q = (p * R + base - y0) / (R * R); // drawn flight, not to scale
  return svgFigure({ height: 336, label: `Ball thrown from a roof edge ${H} m above the ground at ${V} m/s, ${th} degrees above the horizontal.`,
    body: rect('fig-wall', 40, y0, 110, base - y0) + ground(20, 560, base) + line('fig-guide', x0, y0, x0 + 150, y0) + curve('fig-guide-arc', x0, x0 + R, (x) => y0 - p * (x - x0) + q * (x - x0) ** 2) + loadArrow(x0, y0, n(x0 + 70 * Math.cos(a)), n(y0 - 70 * Math.sin(a)), `${V} m/s`, 74, 104) + dot(x0, y0, 6) + path('fig-dim', `M${x0 + 48},${y0} A48 48 0 0 0 ${n(x0 + 48 * Math.cos(a))},${n(y0 - 48 * Math.sin(a))}`) + inkText(n(x0 + 58 + 12 * Math.cos(a)), y0 - 8, `${th}°`) + verticalDimension({ x: 176, ys: [y0, base], labels: [`${H} m`] }) + dimText(560, 32, 'path not to scale', 'end') });
}

export function figMasonryFooting({ D, Lv, t, B, d }) {
  const k = 300 / B; const w = t * k; const x = 70; const c = x + 150; const y = 170; const h = 80;
  return svgFigure({ height: 316, label: `Block wall ${m(t)} m thick on the middle of a strip footing ${m(B)} m wide with an effective depth of ${m(d)} m.`,
    body: ground(20, c - w / 2, 120) + ground(c + w / 2, 420, 120) + rect('fig-wall', n(c - w / 2), 66, n(w), y - 66) + [90, 116, 142].map((q) => line('fig-ink', n(c - w / 2), q, n(c + w / 2), q)).join('') + rect('fig-member', x, y, 300, h) + line('fig-line-ink', x + 12, y + 62, x + 288, y + 62) + loadArrow(c, 14, c, 62) + inkText(c + 18, 34, `D = ${D} kN/m, L = ${Lv} kN/m`)
      + verticalDimension({ x: 396, ys: [y, y + 62], labels: [`d = ${d} m`] }) + dimensionLine({ y: 282, xs: [x, x + 300], above: [], below: `${m(B)} m` }) + dimText(n(c + w / 2 + 14), 92, `wall ${m(t)} m`) });
}

export function figHarpedTendon({ L, P, e, w, Q }) {
  const x = 60; const b = 480; const y = 92; const h = 106; const mid = x + b / 2;
  return svgFigure({ height: 286, label: `Prestressed beam with a span of ${L} m, a load of ${Q} kN at midspan and a tendon bent ${e} mm below the centroid at midspan.`,
    body: rect('fig-member', x, y, b, h) + line('fig-guide', x, y + 36, x + b, y + 36) + path('fig-line-ink', `M${x},${y + 36} L${mid},${y + 68} L${x + b},${y + 36}`) + poly('fig-wall', [[x + 8, y + h], [x - 4, y + h + 20], [x + 20, y + h + 20]]) + ring('fig-wall', x + b - 8, y + h + 10, 10) + loadArrow(mid, 30, mid, y - 2, `${Q} kN`, mid + 14, 46) + dimText(x, y - 14, `weight ${w} kN/m`)
      + verticalDimension({ x: mid + 26, ys: [y + 36, y + 68], labels: [] }) + dimText(mid + 26, y + 92, `${e} mm`, 'middle') + inkText(x + b, y - 14, `P = ${P} kN`, 'end') + dimensionLine({ y: 256, xs: [x + 8, x + b - 8], above: [`${L} m`] }) + dimText(x + 40, y + 28, 'centroid') });
}

export function figHookedBar({ db, fc, c }) {
  const x = 330; const w = 150; const y = 100; const bx = x + w - 34;
  return svgFigure({ height: 286, label: `Beam bar ${db} mm in diameter with a standard hook in an exterior column. ${c} mm of concrete lies behind the hook.`,
    body: rect('fig-member', x, 20, w, 210) + rect('fig-member', 60, y - 24, x - 60, 110) + path('fig-line-shear', `M60,${y} H${bx - 22} Q${bx},${y} ${bx},${y + 22} V${y + 100}`) + line('fig-guide', bx, y + 100, bx, 254) + dimensionLine({ y: 248, xs: [bx, x + w], above: [], below: `${c} mm` }) + inkText(74, y - 38, `bar ${db} mm, Grade 420`) + inkText(x + w / 2, 48, 'column', 'middle') + inkText(74, y + 60, 'beam') + inkText(74, 226, `concrete ${fc} MPa`) });
}

export function figSlenderLimit({ h, k, Pu, M1, M2 }) {
  const x = 150; const bow = (dx) => `M${x + dx},60 Q${x + dx + 40},150 ${x + dx},240`;
  return svgFigure({ height: 304, label: `Braced square column ${h} mm on a side with ${Pu} kN and end moments of ${M1} and ${M2} kN·m that bend it in single curvature.`,
    body: line('fig-guide', x, 60, x, 240) + path('fig-ink-line', bow(-16)) + path('fig-ink-line', bow(16)) + line('fig-line-ink', x - 34, 60, x + 34, 60) + line('fig-line-ink', x - 34, 240, x + 34, 240) + loadArrow(x, 12, x, 56) + loadArrow(x, 290, x, 244) + inkText(x + 16, 30, `${Pu} kN`) + inkText(x + 50, 66, `${M1} kN·m`) + inkText(x + 50, 246, `${M2} kN·m`)
      + rect('fig-member', 400, 90, 100, 100) + [[414, 104], [486, 104], [414, 176], [486, 176]].map(([a, b]) => dot(a, b, 6)).join('') + inkText(450, 222, `${h} × ${h} mm`, 'middle') + inkText(450, 66, `k = ${k}`, 'middle') });
}

export function figWarmStrut({ D, t, L }) {
  const y = 96;
  return svgFigure({ height: 216, label: `Steel pipe strut ${m(L)} m long, pinned between two walls. Outside diameter ${D} mm, wall ${t} mm.`,
    body: rect('fig-soil', 20, 36, 30, 120) + line('fig-line-ink', 50, 36, 50, 156) + rect('fig-soil', 390, 36, 30, 120) + line('fig-line-ink', 390, 36, 390, 156) + poly('fig-wall', [[50, y - 16], [50, y + 16], [72, y]]) + poly('fig-wall', [[390, y - 16], [390, y + 16], [368, y]]) + rect('fig-member', 76, y - 9, 288, 18) + dot(74, y, 5) + dot(366, y, 5) + dimensionLine({ y: 184, xs: [74, 366], above: [`${m(L)} m`] })
      + ring('fig-member', 510, 84, 44) + ring('fig-ink-line', 510, 84, 34) + inkText(510, 158, `${D} mm outside`, 'middle') + inkText(510, 188, `wall ${t} mm`, 'middle') });
}

export function figOffsetYield({ sp, ep, s2, e2 }) {
  const x = 90; const y = 256; const X = (e) => x + e * 36; const Y = (s) => y - s * 0.32;
  return svgFigure({ height: 306, label: `Stress-strain curve: straight to ${sp} MPa at ${ep} thousandths, then straight to ${s2} MPa at ${e2} thousandths.`,
    body: line('fig-ink', x, y, 520, y) + line('fig-ink', x, y, x, 24) + path('fig-line-shear', `M${x},${y} L${n(X(ep))},${n(Y(sp))} L${n(X(e2))},${n(Y(s2))}`) + line('fig-guide', x, n(Y(sp)), n(X(ep)), n(Y(sp))) + line('fig-guide', n(X(ep)), n(Y(sp)), n(X(ep)), y) + line('fig-guide', x, n(Y(s2)), n(X(e2)), n(Y(s2))) + line('fig-guide', n(X(e2)), n(Y(s2)), n(X(e2)), y) + dot(X(ep), Y(sp)) + dot(X(e2), Y(s2))
      + inkText(x - 10, n(Y(sp) + 6), `${sp}`, 'end') + inkText(x - 10, n(Y(s2) + 6), `${s2}`, 'end') + inkText(n(X(ep)), y + 24, `${ep}`, 'middle') + inkText(n(X(e2)), y + 24, `${e2}`, 'middle') + dimText(x + 10, 34, 'stress, MPa') + dimText(530, y + 46, 'strain, × 10⁻³', 'end') });
}

export function figBlockWeighing({ Wd, Ws, Wi, P }) {
  const block = (x, y) => rect('fig-member', x, y, 96, 58) + rect('fig-soil', x + 12, y + 8, 30, 42) + rect('fig-soil', x + 54, y + 8, 30, 42);
  return svgFigure({ height: 268, label: `Block weighed dry at ${Wd} kg, soaked at ${Ws} kg and hung in water at ${Wi} kg. A second one breaks at ${P} kN.`,
    body: block(28, 120) + line('fig-ink', 16, 180, 136, 180) + inkText(76, 212, `dry ${Wd} kg`, 'middle') + inkText(76, 242, `soaked ${Ws} kg`, 'middle') + rect('fig-water', 196, 96, 150, 104) + path('fig-ink-line', 'M196,76 V200 H346 V76') + line('fig-ink', 271, 40, 271, 120) + block(223, 122) + ring('fig-wall', 271, 32, 16) + inkText(271, 236, `reads ${Wi} kg`, 'middle')
      + rect('fig-wall', 440, 96, 110, 12) + rect('fig-member', 447, 108, 96, 72) + rect('fig-wall', 440, 180, 110, 12) + loadArrow(495, 44, 495, 94, `${P} kN`, 508, 62) + inkText(495, 222, 'second block', 'middle') });
}

export function figTimberBlock({ m1, m0, P }) {
  const x = 150; const y = 80;
  return svgFigure({ height: 280, label: `Timber block 50 by 50 by 200 mm crushed along the grain at ${P} kN. Mass ${m1} g at the test and ${m0} g oven-dry.`,
    body: rect('fig-wall', x - 20, y - 12, 90, 12) + rect('fig-member', x, y, 50, 150) + [10, 20, 30, 40].map((d) => line('fig-thin', x + d, y + 6, x + d, y + 144)).join('') + rect('fig-wall', x - 20, y + 150, 90, 12) + loadArrow(x + 25, 18, x + 25, y - 14, `${P} kN`, x + 40, 40) + verticalDimension({ x: x - 34, ys: [y, y + 150], labels: ['200 mm'], side: 'left' }) + dimText(x + 25, y + 188, '50 mm × 50 mm', 'middle') + lines(320, 116, [`at the test ${m1} g`, `oven-dry ${m0} g`]) });
}

export function figSandFlask({ A, B, C }) {
  const flask = (x) => `M${x - 14},40 V96 L${x - 58},196 Q${x - 62},212 ${x - 46},212 H${x + 46} Q${x + 62},212 ${x + 58},196 L${x + 14},96 V40`; const fill = (cls, x, y) => { const w = 14 + ((y - 96) * 44) / 100; return y < 96 ? poly(cls, [[x - 14, y], [x + 14, y], [x + 14, 96], [x + 58, 196], [x + 52, 211], [x - 52, 211], [x - 58, 196], [x - 14, 96]]) : poly(cls, [[x - w, y], [x + w, y], [x + 58, 196], [x + 52, 211], [x - 52, 211], [x - 58, 196]]); };
  return svgFigure({ height: 266, label: `Flask full of water at ${B} g, the flask with 500 g of sand and water at ${C} g, and the oven-dry sand at ${A} g.`,
    body: fill('fig-water', 110, 62) + path('fig-ink-line', flask(110)) + line('fig-ink', 90, 62, 130, 62) + fill('fig-water', 290, 62) + fill('fig-soil', 290, 160) + path('fig-ink-line', flask(290)) + line('fig-ink', 270, 62, 310, 62) + inkText(110, 244, `${B} g`, 'middle') + inkText(290, 244, `${C} g`, 'middle') + poly('fig-soil', [[420, 212], [470, 164], [490, 164], [540, 212]]) + line('fig-ink', 404, 212, 556, 212) + inkText(480, 244, `dry ${A} g`, 'middle') + dimText(110, 28, 'water', 'middle') + dimText(290, 28, 'sand 500 g', 'middle') });
}
