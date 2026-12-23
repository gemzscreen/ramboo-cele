// Exam figures: prestressed section, combined and wall footings, bar spacing, cracked section, braced
// column, deflected beam and wall bracket. Givens only.
import { metres as m, sub, svgFigure, dimensionLine, verticalDimension, dimText, inkText, line, rect, ground, loadArrow } from './parts.js';

const poly = (cls, pts) => `<polygon class="${cls}" points="${pts.map((p) => p.map((c) => c.toFixed(1)).join(',')).join(' ')}"/>`;
const bar = (x, y, r) => `<circle class="fig-ink-fill" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}"/>`;
const pin = (x, y) => poly('fig-member', [[x, y], [x - 13, y + 22], [x + 13, y + 22]]) + ground(x - 20, x + 20, y + 22);

export function figPrestressSection({ b, dp, Aps, fc }) {
  const k = 0.36; const x = 130; const y = 24; const w = b * k; const yt = y + dp * k; const H = dp * k + 34;
  return svgFigure({ height: y + H + 58, label: `Rectangular prestressed section ${b} mm wide with ${Aps} square millimeters of strands ${dp} mm below the top. Concrete strength ${fc} MPa.`,
    body: rect('fig-member', x, y, w, H) + [0, 1, 2, 3, 4].map((i) => bar(x + 20 + (i * (w - 40)) / 4, yt, 4)).join('') + verticalDimension({ x: x - 28, ys: [y, yt], labels: [`${dp} mm`], side: 'left' }) + line('fig-guide', x - 28, yt, x + 12, yt) + dimensionLine({ y: y + H + 20, xs: [x, x + w], above: [], below: `${b} mm` })
      + inkText(360, y + 40, `${sub('A', 'ps')}= ${Aps} mm²`) + inkText(360, y + 74, `${sub('f', 'pu')}= 1860 MPa`) + inkText(360, y + 108, `${sub("f'", 'c')}= ${fc} MPa`) });
}

export function figCombinedFooting({ P1, P2, s, x0, q }) {
  const k = 62; const x = 110; const y = 150; const c1 = x + x0 * k; const c2 = c1 + s * k; const xr = x0 + (P2 * s) / (P1 + P2); const end = Math.min(600, x + 2 * xr * k);
  return svgFigure({ height: 292, label: `Combined footing with its left edge at the property line. Column 1 with ${P1} kN is ${m(x0)} m from the edge, and column 2 with ${P2} kN is ${m(s)} m from column 1. Net allowable pressure ${q} kPa.`,
    body: rect('fig-member', x, y, end - x, 36) + rect('fig-member', c1 - 12, 96, 24, y - 96) + rect('fig-member', c2 - 13, 96, 26, y - 96) + loadArrow(c1, 36, c1, 93, `${P1} kN`, c1 + 16, 56) + loadArrow(c2, 36, c2, 93, `${P2} kN`, c2 - 16, 56, 'end') + line('fig-guide', x, 20, x, 270) + dimText(x - 10, 108, 'property', 'end') + dimText(x - 10, 132, 'line', 'end')
      + [0, 1, 2, 3, 4, 5, 6, 7].map((i) => loadArrow(x + 14 + (i * (end - x - 28)) / 7, y + 74, x + 14 + (i * (end - x - 28)) / 7, y + 39)).join('') + line('fig-guide', c1, y, c1, 248) + line('fig-guide', c2, y, c2, 248) + line('fig-dim', c1, 244, c2, 244) + line('fig-dim', c1 - 4, 249, c1 + 4, 239) + line('fig-dim', c2 - 4, 249, c2 + 4, 239) + dimText((c1 + c2) / 2, 272, `${m(s)} m`, 'middle') + dimText(x - 10, 250, `${m(x0)} m`, 'end') });
}

export function figWallFooting({ D, Lv, B, t, d }) {
  const k = 170; const cx = 280; const w = B * k; const y = 150; const H = (d + 0.09) * 150; const x = cx - w / 2;
  return svgFigure({ height: y + H + 66, label: `Strip footing ${m(B)} m wide below a wall ${m(t)} m thick. Dead load ${D} and live load ${Lv} kN/m. Effective depth ${m(d)} m.`,
    body: rect('fig-member', x, y, w, H) + rect('fig-member', cx - (t * k) / 2, 66, t * k, y - 66) + loadArrow(cx, 10, cx, 63) + inkText(cx + 40, 28, `D = ${D} kN/m`) + inkText(cx + 40, 56, `L = ${Lv} kN/m`) + [0.08, 0.24, 0.4, 0.6, 0.76, 0.92].map((s) => bar(x + s * w, y + d * 150, 4)).join('') + line('fig-ink', x + 12, y + d * 150 + 7, x + w - 12, y + d * 150 + 7)
      + dimensionLine({ y: y + H + 22, xs: [x, x + w], above: [], below: `${m(B)} m` }) + verticalDimension({ x: Math.max(x + w + 20, cx + 150), ys: [y, y + d * 150], labels: [`${m(d)} m`] }) + dimText(cx - (t * k) / 2 - 12, 100, `wall ${m(t)} m`, 'end') });
}

export function figBarSpacing({ db, cover, spacing, fc }) {
  const k = 0.95; const x = 60; const y = 40; const c = cover * k; const s = spacing * k; const xs = [0, 1, 2].map((i) => x + c + i * s); const w = 2 * c + 2 * s;
  return svgFigure({ height: 276, label: `Top of a beam with ${db} mm bars ${spacing} mm apart, the outer bar center ${cover} mm from the side. Concrete strength ${fc} MPa.`,
    body: rect('fig-member', x, y, w, 160) + xs.map((b) => bar(b, y + c, (db / 2) * k)).join('') + line('fig-guide', xs[0], y + c, xs[0], 226) + line('fig-guide', xs[1], y + c, xs[1], 226) + line('fig-dim', x, 222, xs[1], 222) + [x, xs[0], xs[1]].map((p) => line('fig-dim', p - 4, 227, p + 4, 217)).join('') + line('fig-guide', x, 200, x, 226)
      + dimText((x + xs[0]) / 2, 250, `${cover}`, 'middle') + dimText((xs[0] + xs[1]) / 2, 250, `${spacing} mm`, 'middle') + inkText(x + w + 26, y + 30, `${db} mm bars`) + inkText(x + w + 26, y + 62, `${sub('f', 'y')}= 420 MPa`) + inkText(x + w + 26, y + 94, `${sub("f'", 'c')}= ${fc} MPa`) });
}

export function figCrackedSection({ b, h, d, As, n }) {
  const k = 0.36; const x = 150; const y = 20; const w = b * k; const H = h * k; const yt = y + d * k;
  return svgFigure({ height: y + H + 56, label: `Beam section ${b} by ${h} mm with ${As} square millimeters of steel at a depth of ${d} mm. Modular ratio ${n}.`,
    body: rect('fig-member', x, y, w, H) + [0, 1, 2, 3].map((i) => bar(x + 20 + (i * (w - 40)) / 3, yt, 6)).join('') + verticalDimension({ x: x - 26, ys: [y, yt], labels: [`${d} mm`], side: 'left' }) + line('fig-guide', x - 26, yt, x + 12, yt) + verticalDimension({ x: x + w + 26, ys: [y, y + H], labels: [`${h} mm`] }) + dimensionLine({ y: y + H + 20, xs: [x, x + w], above: [], below: `${b} mm` })
      + inkText(410, y + 60, `${sub('A', 's')}= ${As} mm²`) + inkText(410, y + 94, `n = ${n}`) });
}

export function figBracedColumn({ L, Ix, Iy }) {
  const top = 80; const bot = 290; const mid = (top + bot) / 2;
  const view = (x, title, inertia, brace) => inkText(x, 26, title, 'middle') + loadArrow(x, 42, x, top - 13) + `<circle class="fig-hole" cx="${x}" cy="${top - 5}" r="6"/>` + rect('fig-member', x - 7, top, 14, bot - top) + pin(x, bot) + (brace ? line('fig-ink', x + 8, mid, x + 62, mid) + rect('fig-wall', x + 62, mid - 18, 12, 36) : '') + dimText(x, 344, inertia, 'middle');
  return svgFigure({ height: 360, label: `Column ${m(L)} m high, pinned at both ends. Bending about the strong axis, inertia ${Ix} million mm⁴, has no brace. Bending about the weak axis, inertia ${Iy} million mm⁴, has a brace at midheight.`,
    body: view(190, 'Strong axis', `${Ix}×10⁶ mm⁴`, false) + view(450, 'Weak axis', `${Iy}×10⁶ mm⁴`, true) + verticalDimension({ x: 90, ys: [top, bot], labels: [`${m(L)} m`], side: 'left' }) + dimText(536, mid + 6, 'brace') });
}

export function figDeflectedBeam({ L, w, P, I }) {
  const x1 = 90; const x2 = 550; const y = 130; const mid = 320;
  return svgFigure({ height: 268, label: `Simply supported beam of ${m(L)} m with ${w} kN/m and ${P} kN at midspan. Moment of inertia ${I} million mm⁴.`,
    body: Array.from({ length: 13 }, (_, i) => x1 + (i * (x2 - x1)) / 12).filter((x) => x !== mid).map((x) => loadArrow(x, y - 36, x, y - 2)).join('') + `<g class="fig-load">${line('', x1, y - 36, x2, y - 36).replace(' class=""', '')}</g>` + loadArrow(mid, 26, mid, y - 2, `${P} kN`, mid + 14, 40) + inkText(x1, y - 52, `${w} kN/m`)
      + rect('fig-member', x1 - 8, y, x2 - x1 + 16, 14) + pin(x1, y + 14) + `<circle class="fig-member" cx="${x2}" cy="${y + 25}" r="11"/>` + ground(x2 - 20, x2 + 20, y + 36) + `<path class="fig-guide" fill="none" d="M${x1},${y + 14} Q${mid},${y + 74} ${x2},${y + 14}"/>` + dimensionLine({ y: y + 78, xs: [x1, mid, x2], above: [`${m(L / 2)} m`, `${m(L / 2)} m`], below: `I = ${I}×10⁶ mm⁴` }) });
}

export function figBracketTruss({ P, x, h, A1, A2 }) {
  const k = Math.min(62, 190 / h); const x0 = 120; const y = 250; const xc = x0 + x * k; const yt = y - h * k; const node = (a, b) => `<circle class="fig-hole" cx="${a}" cy="${b.toFixed(1)}" r="6"/>`;
  return svgFigure({ height: 352, label: `Wall bracket: a level bar ${m(x)} m long with an area of ${A1} square millimeters and a tie from its end to the wall ${m(h)} m higher, with an area of ${A2} square millimeters. A load of ${P} kN hangs from joint C.`,
    body: rect('fig-wall', x0 - 24, Math.max(6, yt - 34), 24, y + 34 - Math.max(6, yt - 34)) + line('fig-bar', x0, y, xc, y) + line('fig-ink', x0, yt.toFixed(1), xc, y) + node(x0, y) + node(x0, yt) + node(xc, y) + `<text class="fig-letter" x="${xc + 14}" y="${y - 8}">C</text>` + loadArrow(xc, y + 8, xc, y + 66, `${P} kN`, xc + 16, y + 58)
      + verticalDimension({ x: x0 - 46, ys: [yt, y], labels: [`${m(h)} m`], side: 'left' }) + dimText((x0 + xc) / 2 - 6, y + 34, `${m(x)} m`, 'middle') + inkText(460, 60, `tie ${A2} mm²`) + inkText(460, 92, `level bar ${A1} mm²`) });
}
