// Exam figures: plasticity chart, water between glass plates, plate on an oil film, barge with a tank, pump of a town, two footings, jet pump, retaining wall with a key. Givens only.
import { metres as m, svgFigure, verticalDimension, dimensionLine, dimText, inkText, line, rect, ground, loadArrow } from './parts.js';

const n = (x) => x.toFixed(1);
const R = Math.round;
const poly = (cls, pts) => `<polygon class="${cls}" points="${pts.map((p) => p.map(n).join(',')).join(' ')}"/>`;
const circle = (cls, x, y, r) => `<circle class="${cls}" cx="${n(x)}" cy="${n(y)}" r="${n(r)}"/>`;

export function figPlasticity({ LL, PL }) {
  const [x, y, k] = [80, 250, 4]; const X = (v) => x + v * k; const Y = (v) => y - v * 3.2;
  return svgFigure({ height: 310, label: `Plasticity chart with the A-line. The soil has a liquid limit of ${LL}% and a plastic limit of ${PL}%.`,
    body: line('fig-ink', X(0), y, X(100), y) + line('fig-ink', X(0), y, X(0), Y(65)) + [20, 40, 60, 80, 100].map((v) => line('fig-dim', X(v), y, X(v), y + 6) + dimText(X(v), y + 24, `${v}`, 'middle')).join('') + [20, 40, 60].map((v) => line('fig-dim', X(0) - 6, Y(v), X(0), Y(v)) + dimText(X(0) - 12, Y(v) + 5, `${v}`, 'end')).join('') + line('fig-ink', X(25.5), n(Y(4)), X(100), n(Y(58.4))) + dimText(X(84), Y(38), 'A-line') + line('fig-guide', X(LL), y, X(LL), Y(65)) + dimText(X(LL) - 8, Y(60), `LL = ${LL}%`, 'end') + dimText(X(100), y + 48, 'liquid limit, %', 'end') + dimText(X(0) - 40, 26, 'plasticity index, %') });
}

export function figGlassPlates({ b, w }) {
  const [x, y] = [190, 210];
  return svgFigure({ height: 280, label: `Two upright glass plates ${b} mm apart and ${w} mm wide, standing in water.`,
    body: rect('fig-water', 60, y, 300, 50) + rect('fig-water', x, 120, 40, 90) + line('fig-ink', 60, y, x - 14, y) + line('fig-ink', x + 54, y, 360, y) + rect('fig-wall', x - 14, 50, 14, 190) + rect('fig-wall', x + 40, 50, 14, 190) + line('fig-ink', x, 120, x + 40, 120) + dimensionLine({ y: 34, xs: [x, x + 40], above: [''], below: '' }) + dimText(x + 58, 38, `gap ${b} mm, drawn wider`) + verticalDimension({ x: 280, ys: [120, y], labels: ['h'] }) + dimText(70, y + 36, 'water') + rect('fig-wall', 440, 50, 80, 190) + dimensionLine({ y: 34, xs: [440, 520], above: [''], below: '' }) + dimText(480, 20, `${w} mm`, 'middle') + dimText(480, 262, 'front of one plate', 'middle') });
}

export function figOilDisc({ D, t, N }) {
  const y = 130;
  return svgFigure({ height: 250, label: `Round plate ${D} mm in diameter that turns at ${N} revolutions per minute on an oil film ${t} mm thick.`,
    body: rect('fig-member', 130, y - 30, 280, 30) + rect('fig-member', 258, 50, 24, y - 80) + rect('fig-water', 130, y, 280, 10) + rect('fig-wall', 80, y + 10, 380, 36) + `<ellipse class="fig-guide" fill="none" cx="270" cy="66" rx="44" ry="11"/>` + loadArrow(262, 77, 292, 76) + inkText(326, 71, `${N} rpm`) + dimText(424, y - 10, `oil film ${t} mm`) + line('fig-dim', 412, y + 5, 420, y - 6) + dimText(270, y + 33, 'fixed base', 'middle') + dimensionLine({ y: 200, xs: [130, 410], above: [''], below: '' }) + dimText(270, 226, `${D} mm`, 'middle') });
}

export function figLooseWater({ L, B, d, kg, l, b }) {
  const k = Math.min(250 / B, 40); const [cx, bot] = [212, 200]; const w = (B * k) / 2; const top = bot - Math.max(d + 1, kg + 1) * k; const ws = bot - d * k; const tw = (b * k) / 2; const K = 150 / L;
  const hx = 402; const pw = Math.min(110, B * K);
  return svgFigure({ height: 290, label: `Barge ${m(B)} m wide and ${m(L)} m long with a draft of ${m(d)} m. Its center of gravity is ${m(kg)} m above the bottom. A half-full tank has a water surface ${m(b)} m by ${m(l)} m.`,
    body: rect('fig-water', 20, n(ws), 360, n(bot - ws + 26)) + rect('fig-hole', n(cx - w), n(top), n(2 * w), n(bot - top)) + rect('fig-wall', n(cx - w), n(bot - 8), n(2 * w), 8) + rect('fig-wall', n(cx - w), n(top), 8, n(bot - top)) + rect('fig-wall', n(cx + w - 8), n(top), 8, n(bot - top)) + rect('fig-water', n(cx - tw), n(bot - 32), n(2 * tw), 24) + line('fig-ink', n(cx - tw), n(bot - 32), n(cx + tw), n(bot - 32)) + line('fig-ink', n(cx - tw), n(bot - 56), n(cx - tw), n(bot - 8)) + line('fig-ink', n(cx + tw), n(bot - 56), n(cx + tw), n(bot - 8)) + circle('fig-ink-fill', cx, bot - kg * k, 5) + inkText(cx, n(bot - kg * k - 12), `G, ${m(kg)} m above bottom`, 'middle') + verticalDimension({ x: R(cx - w - 26), ys: [R(ws), bot], labels: [''] }) + dimText(n(cx - w - 34), n(ws - 12), `${m(d)} m`, 'middle') + dimensionLine({ y: 246, xs: [R(cx - w), R(cx + w)], above: [''], below: '' }) + dimText(cx, 272, `${m(B)} m`, 'middle') + rect('fig-member', hx, 60, n(pw), 150) + rect('fig-water', n(hx + (pw - b * K) / 2), 84, n(b * K), n(l * K)) + dimText(hx + pw / 2, 46, 'from above', 'middle') + dimText(n(hx + pw / 2), 232, `barge ${m(L)} m long`, 'middle') + dimText(n(hx + pw / 2), 256, `tank ${m(l)} × ${m(b)} m`, 'middle') });
}

export function figTownPump({ N, h, v }) {
  return svgFigure({ height: 260, label: `Pump that lifts water through a pipe to a tank on a hill, from where it flows to a town of ${N} people.`,
    body: poly('fig-soil', [[20, 230], [20, 206], [150, 206], [260, 110], [330, 110], [410, 206], [520, 206], [520, 230]]) + line('fig-line-ink', 104, 190, 150, 190) + line('fig-line-ink', 150, 190, 270, 88) + circle('fig-member', 86, 188, 18) + inkText(86, 193, 'P', 'middle') + rect('fig-member', 268, 60, 54, 50) + rect('fig-water', 270, 74, 50, 34) + line('fig-line-ink', 322, 100, 408, 190) + [[420, 176], [454, 170], [488, 178]].map(([x, y]) => rect('fig-wall', x, y, 24, 206 - y) + poly('fig-member', [[x - 4, y], [x + 28, y], [x + 12, y - 14]])).join('') + dimText(86, 160, `${h} h a day`, 'middle') + dimText(136, 122, `at most ${m(v)} m/s`, 'middle') + dimText(295, 48, 'tank', 'middle') + dimText(466, 146, `${N} people`, 'middle') });
}

export function figTwoFootings({ P1, P2, B }) {
  const y = 120; const foot = (x, w, P, t) => rect('fig-member', x - 10, 62, 20, y - 78) + rect('fig-member', x - w / 2, y - 16, w, 16) + loadArrow(x, 22, x, 58) + inkText(x + 12, 38, `${P} kN`) + dimensionLine({ y: y + 24, xs: [x - w / 2, x + w / 2], above: [''], below: '' }) + dimText(x, y + 48, t, 'middle');
  return svgFigure({ height: 230, label: `Two square footings on deep clay. The first is ${m(B)} m wide and carries ${P1} kN, the second carries ${P2} kN.`,
    body: rect('fig-soil', 24, y, 490, 90) + ground(24, 514, y) + foot(150, 90, P1, `${m(B)} m`) + foot(380, 130, P2, 'width B₂ = ?') + dimText(504, y + 80, 'not to scale', 'end') + dimText(34, y + 80, 'saturated clay') });
}

export function figJetPump({ D, d, V1, V2 }) {
  const [y, r] = [120, 50]; const j = (r * d) / D;
  return svgFigure({ height: 240, label: `Pipe ${D} mm in diameter with a jet ${d} mm in diameter at ${V1} m/s in the middle and water at ${V2} m/s around it.`,
    body: rect('fig-water', 60, y - r, 430, 2 * r) + line('fig-line-ink', 60, y - r, 490, y - r) + line('fig-line-ink', 60, y + r, 490, y + r) + rect('fig-wall', 60, n(y - j - 4), 90, 4) + rect('fig-wall', 60, n(y + j), 90, 4) + loadArrow(152, y, 236, y) + inkText(244, y + 5, `${V1} m/s`) + loadArrow(152, y - 38, 184, y - 38) + loadArrow(152, y + 38, 184, y + 38) + inkText(192, y - 33, `${V2} m/s`) + inkText(192, y + 43, `${V2} m/s`) + line('fig-guide', 150, y - r - 18, 150, y + r + 18) + line('fig-guide', 420, y - r - 18, 420, y + r + 18) + [-30, 0, 30].map((q) => loadArrow(424, y + q, 466, y + q)).join('') + dimText(150, y - r - 26, 'jet starts', 'middle') + dimText(420, y - r - 26, 'all mixed', 'middle') + dimText(270, y + r + 32, `pipe ${D} mm, jet ${d} mm`, 'middle') });
}

export function figBaseKey({ N, Pa, t, k }) {
  const s = 70; const y = 190; const x = 150; const top = 36; const f = y - t * s;
  return svgFigure({ height: 290, label: `Retaining wall that presses down with ${N} kN and is pushed by ${Pa} kN. The sand in front reaches ${m(t)} m above the underside of the base, and the key is ${m(k)} m deep.`,
    body: rect('fig-soil', 24, n(f), 236, n(270 - f)) + rect('fig-soil', 230, top, 260, 270 - top) + rect('fig-member', x, y - 28, 220, 28) + rect('fig-member', 206, top - 10, 28, y - 18 - top) + rect('fig-member', 206, y - 1, 28, n(k * s + 1)) + ground(24, 206, n(f)) + ground(234, 490, top) + loadArrow(300, y - 88, 300, y - 32) + inkText(310, y - 64, `${N} kN`) + loadArrow(462, y - 60, 380, y - 60) + inkText(470, y - 72, `${Pa} kN`, 'end') + verticalDimension({ x: 110, ys: [R(f), y], labels: [''] }) + dimText(98, n((f + y) / 2 + 5), `${m(t)} m`, 'end') + line('fig-dim', 110, y, x, y) + verticalDimension({ x: 260, ys: [y, R(y + k * s)], labels: [`key ${m(k)} m`] }) + dimText(34, n(f - 12), 'front') });
}
