// Exam figures: truss bridge with six panels, shed with one fixed column, edge beam of a floor, key in a shaft, tower crane, bar pulled out of concrete, bar bent around a pipe, column in the wind. Givens only.
import { metres as m, svgFigure, verticalDimension, dimensionLine, dimText, inkText, line, rect, ground, loadArrow } from './parts.js';

const n = (x) => x.toFixed(1);
const R = Math.round;
const poly = (cls, pts) => `<polygon class="${cls}" points="${pts.map((p) => p.map(n).join(',')).join(' ')}"/>`;
const circle = (cls, x, y, r) => `<circle class="${cls}" cx="${n(x)}" cy="${n(y)}" r="${n(r)}"/>`;
const pin = (x, y) => poly('fig-member', [[x, y], [x - 12, y + 20], [x + 12, y + 20]]) + ground(x - 22, x + 22, y + 20);
const roller = (x, y) => circle('fig-member', x, y + 10, 10) + ground(x - 22, x + 22, y + 20);

export function figTrussLine({ p, h, w, P }) {
  const k = 72; const x = 78; const H = Math.max(56, Math.min(110, (h / p) * k)); const y = 90 + H; const X = (i) => x + i * k; const bar = (a, b) => line('fig-line-ink', ...a.map(n), ...b.map(n)); const [b, t] = [(i) => [X(i), y], (i) => [X(i), y - H]];
  const out = [bar(b(0), b(6)), bar(t(1), t(5)), bar(b(0), t(1)), bar(b(6), t(5)), bar(t(1), b(2)), bar(t(2), b(3)), bar(t(4), b(3)), bar(t(5), b(4))]; for (let i = 1; i <= 5; i++) out.push(bar(b(i), t(i)));
  for (let i = 0; i <= 6; i++) out.push(circle('fig-member', X(i), y, 4.5), dimText(i === 0 ? X(i) - 14 : i === 6 ? X(i) + 14 : X(i), i % 6 ? y + 22 : y - 2, `${i}`, i === 0 ? 'end' : i === 6 ? 'start' : 'middle')); out.push(pin(X(0), y + 4), roller(X(6), y + 4));
  return svgFigure({ height: R(y + 84), label: `Truss with six panels of ${m(p)} m and chords ${m(h)} m apart. The bottom joints are numbered 0 to 6 from the left. The diagonal of the third panel runs from top joint 2 down to bottom joint 3.`,
    body: out.join('') + dimText(46, 28, `live load ${w} kN/m and one load of ${P} kN`) + dimText(46, 52, 'both can stand anywhere on the bottom chord') + verticalDimension({ x: 40, ys: [R(y - H), y], labels: [''] }) + dimText(50, R(y - H + 4), `${m(h)} m`) + dimensionLine({ y: y + 52, xs: [...Array(7)].map((_, i) => X(i)), above: ['', '', '', '', '', ''], below: '' }) + dimText(X(3), y + 76, `6 panels of ${m(p)} m`, 'middle') });
}

export function figLeaningFrame({ h, P, Q }) {
  const [y, top] = [250, 100]; const xs = [90, 230, 370, 490]; const out = [line('fig-line-ink', 90, top, 490, top), rect('fig-wall', 84, top, 12, y - top), rect('fig-soil', 62, y, 56, 26), line('fig-ink', 62, y, 118, y)];
  for (const x of xs.slice(1)) out.push(line('fig-line-ink', x, top, x, y), circle('fig-member', x, top + 8, 5), circle('fig-member', x, y - 5, 5), ground(x - 20, x + 20, y));
  return svgFigure({ height: 316, label: `Shed frame ${m(h)} m high. The first column is fixed at its foot and carries ${P} kN. The other columns are pinned at both ends and carry ${Q} kN in all.`,
    body: out.join('') + circle('fig-member', 102, top, 5) + xs.map((x) => loadArrow(x, 50, x, 97)).join('') + inkText(90, 40, `${P} kN`, 'middle') + inkText(360, 40, `${Q} kN on these columns`, 'middle') + verticalDimension({ x: 44, ys: [top, y], labels: [''] }) + dimText(104, 180, `${m(h)} m`) + dimText(90, 302, 'fixed', 'middle') + dimText(360, 302, 'pinned at both ends', 'middle') });
}

export function figEdgeBeam({ bw, hf, d, sw, n: bars, db }) {
  const k = 0.3; const w = bw * k; const x = 70; const top = 70; const s = hf * k; const H = (d + 60) * k; const x2 = 400; const out = [poly('fig-member', [[x, top], [540, top], [540, top + s], [x2 + w, top + s], [x2 + w, top + H], [x2, top + H], [x2, top + s], [x + w, top + s], [x + w, top + H], [x, top + H]])];
  for (let i = 0; i < bars; i++) out.push(circle('fig-ink-fill', x + 14 + ((w - 28) * i) / (bars - 1), top + d * k, Math.max(3.5, (db * k) / 2)));
  return svgFigure({ height: R(top + H + 62), label: `Edge beam with a web ${bw} mm wide and a slab ${hf} mm thick on one side, ${bars} bars of ${db} mm at an effective depth of ${d} mm, and ${m(sw)} m clear to the next beam.`,
    body: out.join('') + dimensionLine({ y: top + 80, xs: [R(x + w), x2], above: [''], below: '' }) + dimText((x + w + x2) / 2, top + 104, `${m(sw)} m clear`, 'middle') + dimText(x, 52, `slab ${hf} mm`) + verticalDimension({ x: 46, ys: [top, R(top + d * k)], labels: [''] }) + dimText(n(x + w + 12), n(top + d * k + 6), `d = ${d} mm`) + dimText(n(x + w / 2), n(top + H + 24), `web ${bw} mm`, 'middle') + dimText(n(x + w / 2), n(top + H + 48), `${bars} bars of ${db} mm`, 'middle') });
}

export function figKeyShaft({ d, b, t, L }) {
  const k = 130 / d; const [x, y] = [180, 170]; const r = 65; const top = y - r; const [kb, kt] = [b * k, t * k];
  return svgFigure({ height: 320, label: `Pulley on a shaft ${d} mm in diameter, joined by a key ${b} mm wide, ${t} mm thick and ${L} mm long, half in the shaft and half in the pulley.`,
    body: circle('fig-wall', x, y, 122) + circle('fig-member', x, y, r) + rect('fig-soil', n(x - kb / 2), n(top - kt / 2), n(kb), n(kt)) + [[-1, -1, 1, -1], [1, -1, 1, 1], [1, 1, -1, 1], [-1, 1, -1, -1]].map(([a1, b1, a2, b2]) => line('fig-ink', n(x + (a1 * kb) / 2), n(top + (b1 * kt) / 2), n(x + (a2 * kb) / 2), n(top + (b2 * kt) / 2))).join('') + circle('fig-ink-fill', x, y, 3) + dimText(x, y + 34, `${d} mm`, 'middle') + dimText(x, y + 100, 'pulley', 'middle') + line('fig-guide', n(x + kb / 2), n(top), 330, 80) + dimText(336, 84, `key ${b} mm wide`) + dimText(336, 108, `${t} mm thick`) + dimText(336, 132, `${L} mm long`) });
}

export function figTowerCrane({ C, J, c, j, b, r, P, W }) {
  const k = 7.6; const x = 150; const y = 300; const top = 90; const xr = x + r * k;
  return svgFigure({ height: 372, label: `Tower crane on a base ${m(2 * b)} m wide. Counterweight ${C} kN at ${m(c)} m behind the mast, long arm ${J} kN with its center ${m(j)} m in front, load ${P} kN at ${m(r)} m in front.`,
    body: ground(30, 540, y) + rect('fig-wall', n(x - b * k), y - 26, n(2 * b * k), 26) + rect('fig-member', x - 7, top, 14, y - 26 - top) + rect('fig-member', n(x - c * k - 14), top - 8, n((c + r) * k + 34), 8) + rect('fig-wall', n(x - c * k - 14), top, 28, 34) + line('fig-ink', xr, top, xr, 190) + rect('fig-soil', n(xr - 16), 190, 32, 26) + loadArrow(R(x + j * k), top + 2, R(x + j * k), top + 46) + inkText(R(x - c * k), 74, `${C} kN`, 'middle') + inkText(R(x + j * k + 10), top + 44, `${J} kN`) + inkText(R(xr), 238, `${P} kN`, 'middle') + inkText(x + b * k + 12, y - 8, `${W} kN`) + dimensionLine({ y: 44, xs: [R(x - c * k), x], above: [''], below: '' }) + dimText(n(x - (c * k) / 2), 32, `${m(c)} m`, 'middle') + dimensionLine({ y: 44, xs: [x, R(xr)], above: [''], below: '' }) + dimText(n((x + xr) / 2), 32, `${m(r)} m`, 'middle') + dimensionLine({ y: 160, xs: [x, R(x + j * k)], above: [''], below: '' }) + dimText(n(x + (j * k) / 2), 180, `${m(j)} m`, 'middle') + dimensionLine({ y: 326, xs: [R(x - b * k), R(x + b * k)], above: [''], below: '' }) + dimText(x, 352, `${m(2 * b)} m`, 'middle') });
}

export function figBondTest({ db, lb, P }) {
  const [x1, x2] = [150, 390]; const y = 130; const w = Math.max(14, db * 0.8); const L = Math.min(150, lb * 0.95); const a = 270 - L / 2; const b = 270 + L / 2; const ribs = []; for (let x = a + 6; x < b; x += 12) ribs.push(line('fig-ink', n(x), n(y - w / 2 - 3), n(x), n(y + w / 2 + 3)));
  return svgFigure({ height: 270, label: `Bar of ${db} mm in a concrete block, bonded along ${lb} mm in the middle and pulled with ${P} kN.`,
    body: rect('fig-soil', x1, 60, 240, 140) + line('fig-ink', x1, 60, x2, 60) + line('fig-ink', x1, 200, x2, 200) + line('fig-ink', x1, 60, x1, 200) + rect('fig-wall', x2, 50, 14, n(80 - w / 2 - 6)) + rect('fig-wall', x2, n(y + w / 2 + 6), 14, n(80 - w / 2 - 6)) + rect('fig-member', x1, n(y - w / 2 - 6), n(a - x1), n(w + 12)) + rect('fig-member', n(b), n(y - w / 2 - 6), n(x2 - b), n(w + 12)) + rect('fig-wall', 110, n(y - w / 2), 360, n(w)) + ribs.join('') + loadArrow(470, y, 540, y) + inkText(544, 108, `${P} kN`, 'end') + dimensionLine({ y: 168, xs: [R(a), R(b)], above: [''], below: '' }) + dimText(270, 190, `${lb} mm bonded`, 'middle') + dimText(166, 84, 'concrete') + dimText(408, 212, 'plate') + dimText(100, 232, `bar ${db} mm`) + dimText(280, 232, 'tubes keep the ends free') });
}

export function figOpenLink({ b, t, e, P }) {
  const k = 0.5; const w = b * k; const y = 170; const o = e * k; const y2 = y - o; const [xa, xb, xc, xd] = [60, 170, 390, 500]; const z = 12;
  return svgFigure({ height: R(y + w / 2 + 60), label: `Flat bar ${b} mm deep and ${t} mm thick, pulled with ${P} kN. Its middle part is set off by ${e} mm.`,
    body: poly('fig-member', [[xa, y - w / 2], [xb - z, y - w / 2], [xb + z, y2 - w / 2], [xc - z, y2 - w / 2], [xc + z, y - w / 2], [xd, y - w / 2], [xd, y + w / 2], [xc + z, y + w / 2], [xc - z, y2 + w / 2], [xb + z, y2 + w / 2], [xb - z, y + w / 2], [xa, y + w / 2]]) + line('fig-guide', 30, y, 530, y) + line('fig-guide', xb + z, n(y2), xc - z, n(y2)) + loadArrow(xa, y, 14, y) + loadArrow(xd, y, 546, y) + inkText(16, R(y - w / 2 - 14), `${P} kN`) + inkText(544, R(y - w / 2 - 14), `${P} kN`, 'end') + verticalDimension({ x: 280, ys: [R(y2), y], labels: [''] }) + dimText(292, y + 6 + Math.max(0, w / 2 - o + 14), `${e} mm`) + dimText(280, n(y2 - w / 2 - 14), `${b} mm deep, ${t} mm thick`, 'middle') });
}

export function figWindColumn({ D, L, W }) {
  const one = (x, up) => rect('fig-member', x - 12, 110, 24, 130) + rect('fig-wall', x - 40, 240, 80, 22) + ground(x - 70, x + 70, 262) + loadArrow(x - 44, 40, x - 44, 104) + loadArrow(x, 40, x, 104) + loadArrow(x + 44, up ? 104 : 40, x + 44, up ? 40 : 104) + line('fig-ink', x - 56, 107, x + 56, 107);
  return svgFigure({ height: 320, label: `Column with ${D} kN of dead load and ${L} kN of live load. The wind adds ${W} kN down when it blows from one side and pulls up with ${W} kN when it blows from the other.`,
    body: one(150, false) + one(400, true) + [150, 400].map((x) => inkText(x - 44, 30, `${D}`, 'middle') + inkText(x, 30, `${L}`, 'middle') + inkText(x + 44, 30, `${W}`, 'middle') + dimText(x - 66, 72, 'dead', 'middle') + dimText(x + 72, 72, 'wind', 'middle') + dimText(x + 20, 90, 'live', 'middle')).join('') + dimText(150, 300, 'wind from one side', 'middle') + dimText(400, 300, 'wind from the other side', 'middle') + dimText(528, 30, 'kN', 'end') });
}
