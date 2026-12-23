// Exam figures: twice-bent tendon, T-beam section, column with end moments, stepped cantilever, wall footing, footing with
// two moments, joist test, panel pressed on a diagonal, bars near a face and a wedge under a load. Givens only.
import { metres as m, svgFigure, verticalDimension, dimensionLine, dimText, inkText, line, rect, ground, loadArrow } from './parts.js';

const n = (x) => x.toFixed(1);
const poly = (cls, pts) => `<polygon class="${cls}" points="${pts.map((p) => p.map(n).join(',')).join(' ')}"/>`;
const path = (cls, d) => `<path class="${cls}" fill="none" d="${d}"/>`;
const dot = (x, y, r = 4) => `<circle class="fig-ink-fill" cx="${n(x)}" cy="${n(y)}" r="${r}"/>`;
const ring = (cls, x, y, r) => `<circle class="${cls}" cx="${n(x)}" cy="${n(y)}" r="${n(r)}"/>`;
const udl = (x1, x2, y) => `<g class="fig-udl fig-load">${line('', x1, y - 28, x2, y - 28)}${Array.from({ length: 11 }, (_, i) => x1 + ((x2 - x1) * i) / 10).map((q) => line('', n(q), y - 28, n(q), y - 4)).join('')}</g>`.replaceAll(' class=""', '');
// A curved arrow with its head at the end of the arc; cw 1 turns clockwise on the page.
const turn = (x, y, r, cw) => { const s = cw ? 1 : -1; const tip = [x + s * r * 0.87, y + r * 0.5]; return path('fig-ink', `M${n(x - s * r * 0.87)},${n(y + r * 0.5)} A${r},${r} 0 1 ${cw ? 1 : 0} ${n(tip[0])},${n(tip[1])}`) + poly('fig-ink-fill', [[tip[0] - s * 4, tip[1] + 8], [tip[0] - s * 5, tip[1] - 5], [tip[0] + s * 7, tip[1] - 1]]); };

export function figDoubleHarped({ L, a, e, w, b, h }) {
  const x1 = 60; const x2 = 400; const k = (x2 - x1) / L; const y = 80; const H = 66; const c = y + H / 2; const low = c + 20; const A = x1 + a * k; const B = x2 - a * k; const s = 110 / h; const bx = 480;
  return svgFigure({ height: 252, label: `Prestressed beam on a simple span of ${m(L)} m. The tendon slopes from the centroid at the ends to two bends ${m(a)} m from the supports, ${e} mm below the centroid. Load ${w} kN/m. Section ${b} by ${h} mm.`,
    body: udl(x1, x2, y) + inkText((x1 + x2) / 2, y - 38, `${w} kN/m`, 'middle') + rect('fig-member', x1, y, x2 - x1, H) + line('fig-guide', x1, c, x2, c) + path('fig-tendon', `M${x1},${c} L${n(A)},${low} L${n(B)},${low} L${x2},${c}`) + poly('fig-member', [[x1 + 4, y + H], [x1 - 7, y + H + 18], [x1 + 15, y + H + 18]]) + ring('fig-member', x2 - 4, y + H + 9, 9) + dimensionLine({ y: y + H + 40, xs: [x1, A, B, x2], above: [`${m(a)} m`, '', `${m(a)} m`] }) + dimensionLine({ y: y + H + 66, xs: [x1, x2], above: [], below: `${m(L)} m` })
      + rect('fig-member', bx, 66, n(b * s), 110) + dot(bx + (b * s) / 2, 121 + e * s, 5) + line('fig-guide', bx - 14, 121, n(bx + b * s + 24), 121) + verticalDimension({ x: Math.round(bx + b * s + 18), ys: [121, 121 + e * s], labels: [`${e}`] }) + verticalDimension({ x: bx - 18, ys: [66, 176], labels: [`${h}`], side: 'left' }) + dimensionLine({ y: 198, xs: [bx, bx + b * s], above: [], below: `${b} mm` }) });
}

export function figTeeSteel({ bf, hf, bw, d }) {
  const k = Math.min(230 / bf, 180 / (d + 70)); const cx = 280; const y = 60; const W = bf * k; const w = bw * k; const H = (d + 70) * k; const t = hf * k; const yb = y + d * k;
  return svgFigure({ height: Math.round(y + H + 52), label: `T-shaped section. Flange ${bf} mm wide and ${hf} mm thick, web ${bw} mm wide, effective depth ${d} mm.`,
    body: poly('fig-member', [[cx - W / 2, y], [cx + W / 2, y], [cx + W / 2, y + t], [cx + w / 2, y + t], [cx + w / 2, y + H], [cx - w / 2, y + H], [cx - w / 2, y + t], [cx - W / 2, y + t]]) + [-0.32, -0.11, 0.11, 0.32].map((q) => dot(cx + q * w, yb, 5)).join('') + dimensionLine({ y: 40, xs: [cx - W / 2, cx + W / 2], above: [`${bf} mm`] }) + verticalDimension({ x: Math.round(cx + W / 2 + 22), ys: [y, y + t], labels: [`${hf} mm`] }) + verticalDimension({ x: Math.round(cx - W / 2 - 22), ys: [y, yb], labels: [`${d} mm`], side: 'left' }) + line('fig-guide', Math.round(cx - W / 2 - 22), n(yb), n(cx - w / 2), n(yb)) + dimensionLine({ y: Math.round(y + H + 20), xs: [cx - w / 2, cx + w / 2], above: [], below: `${bw} mm` }) });
}

export function figEndMoments({ P, M1, M2, L }) {
  const x = 280; const t = 90; const b = 270;
  return svgFigure({ height: 344, label: `Column ${m(L)} m high with an axial load of ${P} kN and end moments of ${M1} and ${M2} kN·m that bend it into one curve.`,
    body: loadArrow(x, 18, x, 52, `${P} kN`, x + 14, 34) + loadArrow(x, 338, x, 306) + rect('fig-member', x - 8, t, 16, b - t) + path('fig-guide', `M${x},${t} Q${x + 70},${(t + b) / 2} ${x},${b}`) + turn(x, t - 8, 24, false) + turn(x, b + 16, 24, true) + inkText(x - 36, t - 4, `${M1} kN·m`, 'end') + inkText(x - 36, b + 14, `${M2} kN·m`, 'end') + dimText(x + 46, (t + b) / 2 + 5, 'bent shape') + verticalDimension({ x: x - 116, ys: [t, b], labels: [`${m(L)} m`], side: 'left' }) });
}

export function figSteppedCantilever({ L, a, P, I1, I2 }) {
  const x0 = 90; const k = 390 / L; const y = 110; const xs = x0 + a * k; const x2 = x0 + 390;
  return svgFigure({ height: 218, label: `Cantilever ${m(L)} m long. The first ${m(a)} m from the wall have I = ${I1} and the rest I = ${I2} million mm⁴. Load ${P} kN at the free end.`,
    body: rect('fig-wall', x0 - 22, 60, 22, 100) + rect('fig-member', x0, y - 24, n(a * k), 48) + rect('fig-member', n(xs), y - 13, n(x2 - xs), 26) + loadArrow(x2 - 2, 44, x2 - 2, y - 16, `${P} kN`, x2 - 16, 58, 'end') + dimText(n(x0 + (a * k) / 2), 74, `I = ${I1} × 10⁶ mm⁴`, 'middle') + dimText(n((xs + x2) / 2), 88, `I = ${I2} × 10⁶ mm⁴`, 'middle') + dimensionLine({ y: 180, xs: [x0, xs, x2], above: [`${m(a)} m`, `${m(L - a)} m`] }) });
}

export function figWallOnStrip({ t, B, D, Lv }) {
  const k = 300 / B; const cx = 280; const y = 160; const W = B * k; const w = t * k;
  return svgFigure({ height: 258, label: `Wall ${m(t)} m thick on the middle of a strip footing ${m(B)} m wide, with a dead load of ${D} and a live load of ${Lv} kN/m.`,
    body: rect('fig-member', n(cx - w / 2), 64, n(w), y - 64) + rect('fig-member', n(cx - W / 2), y, n(W), 40) + ground(Math.round(cx - W / 2 - 40), Math.round(cx + W / 2 + 40), y + 40) + loadArrow(cx, 14, cx, 58) + inkText(cx + 16, 26, `D = ${D} kN/m`) + inkText(cx + 16, 48, `L = ${Lv} kN/m`) + dimensionLine({ y: 104, xs: [cx - w / 2, cx + w / 2], above: [], below: '' }) + dimText(n(cx + w / 2 + 14), 109, `${m(t)} m`) + dimensionLine({ y: y + 66, xs: [cx - W / 2, cx + W / 2], above: [], below: `${m(B)} m` }) + verticalDimension({ x: Math.round(cx - W / 2 - 24), ys: [y, y + 30], labels: ['d'], side: 'left' }) + line('fig-guide', Math.round(cx - W / 2 - 24), y + 30, n(cx + W / 2 - 8), y + 30) + Array.from({ length: 3 }, (_, i) => dot(cx + (i - 1) * W * 0.4, y + 34, 3)).join('') + line('fig-ink', n(cx - W / 2 + 8), y + 30, n(cx + W / 2 - 8), y + 30) });
}

export function figBiaxialFooting({ P, MB, ML, B, L }) {
  const k = Math.min(250 / L, 170 / B); const x = 170; const y = 50; const W = L * k; const H = B * k; const cx = x + W / 2; const cy = y + H / 2; const tag = (u, v, q) => ring('fig-hole', u, v, 11) + inkText(n(u), n(v + 5), q, 'middle');
  return svgFigure({ height: Math.round(y + H + 60), label: `Plan of a footing ${m(B)} by ${m(L)} m. The column load is ${P} kN. A moment of ${MB} kN·m loads the long edge between corners 1 and 2, and a moment of ${ML} kN·m loads the short edge between corners 2 and 3.`,
    body: rect('fig-wall', x, y, n(W), n(H)) + line('fig-guide', x - 20, n(cy), n(x + W + 20), n(cy)) + line('fig-guide', n(cx), y - 14, n(cx), n(y + H + 14)) + rect('fig-member', n(cx - 12), n(cy - 12), 24, 24) + tag(x + 16, y + 16, '1') + tag(x + W - 16, y + 16, '2') + tag(x + W - 16, y + H - 16, '3') + tag(x + 16, y + H - 16, '4') + dimensionLine({ y: Math.round(y + H + 30), xs: [x, x + W], above: [], below: `${m(L)} m` }) + verticalDimension({ x: x - 34, ys: [y, y + H], labels: [`${m(B)} m`], side: 'left' }) + inkText(n(x + W + 28), n(y + 24), `P = ${P} kN`) + dimText(n(x + W + 28), n(cy - 4), `${ML} kN·m`) + dimText(n(x + W + 28), n(cy + 16), 'toward 2 and 3') + dimText(n(cx), y - 24, `${MB} kN·m toward 1 and 2`, 'middle') });
}

export function figJoistTest({ b, d, L }) {
  const x1 = 70; const x2 = 410; const y = 110; const h = 34; const q = (x2 - x1) / 3; const k = 96 / d; const bx = 490;
  return svgFigure({ height: 226, label: `Joist ${b} by ${d} mm on a simple span of ${m(L)} m with two equal loads at the third points.`,
    body: rect('fig-member', x1 - 14, y, x2 - x1 + 28, h) + poly('fig-member', [[x1, y + h], [x1 - 11, y + h + 18], [x1 + 11, y + h + 18]]) + ring('fig-member', x2, y + h + 9, 9) + loadArrow(x1 + q, 56, x1 + q, y - 4, 'half', x1 + q - 14, 74, 'end') + loadArrow(x2 - q, 56, x2 - q, y - 4, 'half', x2 - q + 14, 74) + rect('fig-wall', x1 + q - 14, 42, q + 28, 14) + loadArrow((x1 + x2) / 2, 8, (x1 + x2) / 2, 38, 'total load', (x1 + x2) / 2 + 14, 26) + dimensionLine({ y: 192, xs: [x1, x1 + q, x2 - q, x2], above: [`${m(L / 3)} m`, `${m(L / 3)} m`, `${m(L / 3)} m`] })
      + rect('fig-member', bx, 74, n(b * k), 96) + dimensionLine({ y: 58, xs: [bx, bx + b * k], above: [`${b} mm`] }) + verticalDimension({ x: Math.round(bx + b * k + 18), ys: [74, 170], labels: [`${d}`] }) });
}

export function figDiagonalPanel({ s, t }) {
  const cx = 250; const cy = 160; const r = 92; const step = (r * 2) / 6; const rows = [1, 2, 3, 4, 5].map((i) => line('fig-thin', n(cx - r + (i * step) / 2), n(cy - (i * step) / 2), n(cx + (i * step) / 2), n(cy + r - (i * step) / 2))).join('');
  return svgFigure({ height: 324, label: `Square panel of hollow blocks, ${s} mm on a side and ${t} mm thick, pressed along its vertical diagonal. One gauge is vertical and one is horizontal.`,
    body: poly('fig-wall', [[cx, cy - r], [cx + r, cy], [cx, cy + r], [cx - r, cy]]) + rows + line('fig-ink', cx, cy - 50, cx, cy + 50) + line('fig-ink', cx - 50, cy, cx + 50, cy) + dot(cx, cy - 50) + dot(cx, cy + 50) + dot(cx - 50, cy) + dot(cx + 50, cy) + rect('fig-member', cx - 22, cy - r - 12, 44, 18) + rect('fig-member', cx - 22, cy + r - 6, 44, 18) + loadArrow(cx, 14, cx, cy - r - 16, 'P', cx + 14, 34) + loadArrow(cx, 312, cx, cy + r + 16, 'P', cx + 14, 304) + dimText(cx + 58, cy - 62, `${s} mm on each side`) + dimText(cx + r + 14, cy + 5, `${t} mm thick`) + dimText(cx + 62, cy + 70, 'two gauges, crossed') });
}

export function figBarsNearFace({ d, cc, s0 }) {
  const x = 120; const y = 50; const W = 330; const H = 150; const gap = 80; const yb = y + H - 32;
  return svgFigure({ height: 274, label: `Part of a wide beam. The tension bars lie at an effective depth of ${d} mm, ${s0} mm apart, with ${cc} mm of clear cover.`,
    body: rect('fig-member', x, y, W, H) + [0, 1, 2, 3].map((i) => dot(x + 45 + i * gap, yb, 8)).join('') + verticalDimension({ x: x - 24, ys: [y, yb], labels: [`${d} mm`], side: 'left' }) + line('fig-guide', x - 24, yb, x + 36, yb) + verticalDimension({ x: x + W + 24, ys: [yb + 8, y + H], labels: [`${cc} mm`] }) + line('fig-guide', x + 45 + 3 * gap, yb + 8, x + W + 24, yb + 8) + dimensionLine({ y: y + H + 28, xs: [x + 45, x + 45 + gap], above: [], below: `${s0} mm` }) + inkText(x + W / 2, y + 60, 'bottom in tension', 'middle') });
}

export function figWedgeLift({ W, a }) {
  const g = 230; const x1 = 150; const x2 = 400; const s = Math.tan((a * Math.PI) / 180); const h0 = 16; const yL = g - h0; const yR = g - h0 - (x2 - x1) * s;
  const Y = (q) => yL - (q - x1) * s;
  return svgFigure({ height: 268, label: `Wedge with an angle of ${a} degrees on a floor. A load of ${W} kN rests on its slope between smooth guides. A horizontal push drives the wedge.`,
    body: poly('fig-member', [[x1, g], [x1, yL], [x2, yR], [x2, g]]) + poly('fig-wall', [[220, Y(220)], [340, Y(340)], [340, 70], [220, 70]]) + rect('fig-member', 206, 60, 12, 80) + rect('fig-member', 342, 60, 12, 80) + dimText(196, 90, 'smooth guide', 'end') + loadArrow(280, 26, 280, 66, `${W} kN`, 294, 46) + loadArrow(470, g - 24, 408, g - 24, 'push', 476, g - 19) + line('fig-guide', x1, yL, x2 + 8, yL) + dimText(x2 + 14, yR + 8, `${a}°`) + ground(100, 480, g) });
}
