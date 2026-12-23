// Exam figures: beam for influence lines, post with an arm, two unequal spans, staggered holes, beam web,
// twin channels, beam to design, beam in service, balanced column and bars with a gap. Givens only.
import { metres as m, sub, svgFigure, dimensionLine, verticalDimension, dimText, inkText, line, rect, ground, loadArrow } from './parts.js';

const n = (x) => x.toFixed(1);
const poly = (cls, pts) => `<polygon class="${cls}" points="${pts.map((p) => p.map(n).join(',')).join(' ')}"/>`;
const dot = (x, y, r = 5) => `<circle class="fig-ink-fill" cx="${n(x)}" cy="${n(y)}" r="${r}"/>`;
const lines = (x, y, texts, step = 34) => texts.map((t, i) => inkText(x, y + i * step, t)).join('');
const letter = (x, y, t) => `<text class="fig-letter" x="${n(x)}" y="${y}" text-anchor="middle">${t}</text>`;
const uniform = (x1, x2, y, count) => Array.from({ length: count }, (_, i) => x1 + (i * (x2 - x1)) / (count - 1)).map((x) => loadArrow(x, y - 34, x, y - 3)).join('') + line('fig-ink', x1, y - 34, x2, y - 34);
const pin = (x, y) => poly('fig-member', [[x, y], [x - 13, y + 22], [x + 13, y + 22]]) + ground(x - 20, x + 20, y + 22);
const roller = (x, y) => `<circle class="fig-member" cx="${n(x)}" cy="${y + 11}" r="11"/>` + ground(x - 20, x + 20, y + 22);

export function figInfluenceBeam({ L, a, w, P }) {
  const [x1, x2, y] = [70, 570, 110]; const xc = x1 + (a / L) * (x2 - x1);
  return svgFigure({ height: 226, label: `Simple beam AB of ${m(L)} m with section C ${m(a)} m from A. A uniform load of ${w} kN/m of any length and a point load of ${P} kN can stand anywhere on it.`,
    body: rect('fig-member', x1 - 8, y, x2 - x1 + 16, 14) + pin(x1, y + 14) + roller(x2, y + 14) + letter(x1 - 30, y + 14, 'A') + letter(x2 + 30, y + 14, 'B') + line('fig-guide', n(xc), y - 22, n(xc), y + 62) + letter(xc, y - 30, 'C')
      + uniform(330, 440, y, 5) + inkText(385, y - 48, `${w} kN/m`, 'middle') + loadArrow(500, y - 62, 500, y - 3) + inkText(512, y - 48, `${P} kN`) + dimensionLine({ y: y + 72, xs: [x1, xc, x2], above: [], below: '' }) + dimText((x1 + xc) / 2, y + 98, `${m(a)} m`, 'middle') + dimText((xc + x2) / 2, y + 98, `${m(L - a)} m`, 'middle') + dimText(x1, 30, 'both loads can move') });
}

export function figPostArm({ P, a, h, I }) {
  const k = 34; const x = 150; const top = 30; const bot = top + h * k; const tip = x + a * k;
  return svgFigure({ height: n(bot + 62), label: `Post ${m(h)} m high fixed at its base, with a horizontal arm of ${m(a)} m at its top and a load of ${P} kN at the end of the arm.`,
    body: rect('fig-member', x - 7, top, 14, n(bot - top)) + rect('fig-member', x - 7, top - 7, n(tip - x + 7), 14) + rect('fig-wall', x - 40, n(bot), 80, 14) + loadArrow(n(tip - 4), top + 8, n(tip - 4), top + 66) + inkText(tip + 10, top + 58, `${P} kN`)
      + verticalDimension({ x: x - 56, ys: [top, bot], labels: [`${m(h)} m`], side: 'left' }) + dimensionLine({ y: bot + 34, xs: [x, tip], above: [], below: `${m(a)} m` }) + lines(400, 80, ['post and arm:', `I = ${I} × 10⁶ mm⁴`, 'E = 200 GPa']) });
}

export function figTwoSpans({ L1, L2, w }) {
  const [x1, x2, y] = [70, 570, 92]; const xb = x1 + (L1 / (L1 + L2)) * (x2 - x1);
  return svgFigure({ height: 194, label: `Continuous beam ABC on three supports. AB is ${m(L1)} m, BC is ${m(L2)} m, with ${w} kN/m over the whole length.`,
    body: uniform(x1, x2, y, 13) + inkText(320, 40, `${w} kN/m`, 'middle') + rect('fig-member', x1 - 8, y, x2 - x1 + 16, 14) + pin(x1, y + 14) + roller(xb, y + 14) + roller(x2, y + 14) + letter(x1 - 30, y + 14, 'A') + letter(xb - 34, y + 38, 'B') + letter(x2 + 30, y + 14, 'C')
      + dimensionLine({ y: y + 60, xs: [x1, xb, x2], above: [], below: '' }) + dimText((x1 + xb) / 2, y + 86, `${m(L1)} m`, 'middle') + dimText((xb + x2) / 2, y + 86, `${m(L2)} m`, 'middle') });
}

export function figStaggeredBar({ b, t, g, s, dh }) {
  const k = 0.66; const [x, y, w] = [110, 40, 330]; const H = b * k; const cy = y + H / 2; const G = g * k; const S = s * k; const start = x + 70;
  const outer = [0, 1, 2].map((i) => start + i * 2 * S).filter((p) => p < x + w - 40); const mid = outer.map((p) => p + S).filter((p) => p < x + w - 40); const hole = (p, q) => `<circle class="fig-hole" cx="${n(p)}" cy="${n(q)}" r="${n((dh * k) / 2)}"/>`;
  return svgFigure({ height: n(y + H + 82), label: `Flat bar ${b} by ${t} mm with three lines of bolt holes ${g} mm apart. The middle line is shifted ${s} mm along the bar. Holes ${dh} mm wide.`,
    body: rect('fig-member', x, y, w, n(H)) + outer.map((p) => hole(p, cy - G) + hole(p, cy + G)).join('') + mid.map((p) => hole(p, cy)).join('') + loadArrow(x - 6, n(cy), x - 66, n(cy)) + loadArrow(x + w + 6, n(cy), x + w + 60, n(cy))
      + verticalDimension({ x: x + w - 18, ys: [cy - G, cy, cy + G], labels: ['', ''] }) + inkText(x + w - 28, cy - G / 2 + 6, `${g}`, 'end') + inkText(x + w - 28, cy + G / 2 + 6, `${g}`, 'end') + line('fig-guide', n(outer[0]), n(cy + G), n(outer[0]), n(y + H + 24)) + line('fig-guide', n(mid[0]), n(cy), n(mid[0]), n(y + H + 24)) + dimensionLine({ y: y + H + 24, xs: [outer[0], mid[0]], above: [], below: `${s} mm` })
      + lines(515, 50, [`b = ${b} mm`]) + inkText(515, n(y + H - 6), `t = ${t} mm`) + inkText(x + 150, n(y + H + 50), `holes ${dh} mm, lines ${g} mm apart`) });
}

export function figBeamWeb({ d, tw, k: kk, N }) {
  const k = 0.3; const [x, y, w] = [60, 78, 390]; const H = d * k; const K = kk * k; const W = N * k; const tf = K * 0.55; const mx = x + 250;
  return svgFigure({ height: n(y + H + 92), label: `End part of a rolled beam ${d} mm deep, web ${tw} mm, k ${kk} mm. A bearing plate ${N} mm long under its end, and another plate of the same length under a load on the top flange.`,
    body: rect('fig-member', x, y, w, n(H)) + line('fig-ink', x, n(y + tf), x + w, n(y + tf)) + line('fig-ink', x, n(y + H - tf), x + w, n(y + H - tf)) + line('fig-guide', x, n(y + K), x + w, n(y + K)) + line('fig-guide', x, n(y + H - K), x + w, n(y + H - K))
      + rect('fig-wall', x, n(y + H), n(W), 8) + loadArrow(n(x + W / 2), n(y + H + 62), n(x + W / 2), n(y + H + 10)) + rect('fig-wall', n(mx - W / 2), y - 8, n(W), 8) + loadArrow(mx, 12, mx, y - 10)
      + dimensionLine({ y: y + H + 30, xs: [mx - W / 2, mx + W / 2], above: [], below: '' }) + dimText(mx, n(y + H + 56), `both plates ${N} mm`, 'middle') + line('fig-guide', n(mx - W / 2), y, n(mx - W / 2), n(y + H + 30)) + line('fig-guide', n(mx + W / 2), y, n(mx + W / 2), n(y + H + 30)) + verticalDimension({ x: x + w + 22, ys: [y, y + H], labels: [`${d} mm`] }) + lines(x + w + 106, y + 10, [`web ${tw}`, `k = ${kk}`], 34) + dimText(x + w + 106, y + 78, 'mm') });
}

export function figTwinChannels({ A, Ix, Iy, x: xb, L }) {
  const [cx, cy, D, B, t, gap] = [210, 120, 170, 54, 10, 104]; const f = 13; const l = cx - gap / 2; const r = cx + gap / 2;
  const shape = (e, q) => poly('fig-member', [[e, cy - D / 2], [e + q * B, cy - D / 2], [e + q * B, cy - D / 2 + f], [e + q * t, cy - D / 2 + f], [e + q * t, cy + D / 2 - f], [e + q * B, cy + D / 2 - f], [e + q * B, cy + D / 2], [e, cy + D / 2]]);
  return svgFigure({ height: 272, label: `Two channels back to back with a clear space s, flanges outward. Each has area ${A} mm², Ix ${Ix} and Iy ${Iy} million mm⁴, centroid ${xb} mm from the back. Column ${m(L)} m long.`,
    body: shape(l, -1) + shape(r, 1) + line('fig-guide', l, cy - D / 2 + 6, r, cy - D / 2 + 6) + line('fig-guide', l, cy + D / 2 - 6, r, cy + D / 2 - 6) + line('fig-guide', 106, cy, 314, cy) + line('fig-guide', cx, 22, cx, 218) + dot(r + 19, cy, 4) + dot(l - 19, cy, 4) + dimensionLine({ y: 232, xs: [l, r], above: [], below: 's' })
      + dimensionLine({ y: cy + 24, xs: [r, r + 19], above: [], below: '' }) + dimText(r + 32, cy + 30, `${xb} mm`) + lines(372, 54, ['each channel:', `A = ${A} mm²`, `${sub('I', 'x')}= ${Ix} × 10⁶ mm⁴`, `${sub('I', 'y')}= ${Iy} × 10⁶ mm⁴`, `length ${m(L)} m`]) });
}

export function figBeamToDesign({ b, d, Mu, fc }) {
  const k = 0.3; const [x, y] = [150, 24]; const W = b * k; const e = d * k; const H = e + 20;
  return svgFigure({ height: n(y + H + 58), label: `Rectangular concrete section ${b} mm wide with an effective depth of ${d} mm and one layer of bars at the bottom. Factored moment ${Mu} kN·m.`,
    body: rect('fig-member', x, y, n(W), n(H)) + [0.2, 0.5, 0.8].map((q) => dot(x + q * W, y + e, 6)).join('') + verticalDimension({ x: x + W + 24, ys: [y, y + e], labels: [`${d} mm`] }) + line('fig-guide', n(x + W * 0.8), n(y + e), n(x + W + 24), n(y + e)) + dimensionLine({ y: y + H + 22, xs: [x, x + W], above: [], below: `${b} mm` }) + inkText(x - 16, n(y + e + 6), `${sub('A', 's')}= ?`, 'end')
      + lines(420, 60, [`${sub('M', 'u')}= ${Mu} kN·m`, `${sub("f'", 'c')}= ${fc} MPa`, `${sub('f', 'y')}= 415 MPa`]) });
}

export function figServiceBeam({ b, h, L, fc, Icr, Ma }) {
  const [x1, x2, y] = [60, 370, 76]; const k = 0.18; const [bx, by] = [450, 20]; const W = b * k; const H = h * k;
  return svgFigure({ height: 246, label: `Simple beam of ${m(L)} m with a uniform service load that gives ${Ma} kN·m at midspan. Section ${b} by ${h} mm, concrete ${fc} MPa, cracked moment of inertia ${Icr} million mm⁴.`,
    body: uniform(x1, x2, y, 9) + inkText(215, 28, `${Ma} kN·m at midspan`, 'middle') + rect('fig-member', x1 - 8, y, x2 - x1 + 16, 20) + pin(x1, y + 20) + roller(x2, y + 20) + dimensionLine({ y: y + 72, xs: [x1, x2], above: [], below: `${m(L)} m` })
      + rect('fig-member', bx, by, n(W), n(H)) + [0.22, 0.5, 0.78].map((q) => dot(bx + q * W, by + H - 11, 4)).join('') + verticalDimension({ x: bx + W + 20, ys: [by, by + H], labels: [`${h} mm`] }) + dimensionLine({ y: by + H + 20, xs: [bx, bx + W], above: [], below: `${b} mm` }) + inkText(x1, 222, `${sub("f'", 'c')}= ${fc} MPa`) + inkText(300, 222, `${sub('I', 'cr')}= ${Icr} × 10⁶ mm⁴`) });
}

export function figBalancedColumn({ b, h, dp, As, fc }) {
  const k = 0.32; const [x, y] = [130, 24]; const W = h * k; const H = b * k; const q = dp * k; const bars = [0.2, 0.5, 0.8];
  return svgFigure({ height: n(y + H + 90), label: `Column section ${b} by ${h} mm with ${As} mm² of bars along each of two faces, ${dp} mm from the face. It bends along the ${h} mm side.`,
    body: rect('fig-member', x, y, n(W), n(H)) + [x + q, x + W - q].flatMap((a) => bars.map((p) => dot(a, y + p * H, 6))).join('') + line('fig-guide', n(x + W / 2), y - 10, n(x + W / 2), n(y + H + 10)) + verticalDimension({ x: x - 22, ys: [y, y + H], labels: [`${b} mm`], side: 'left' }) + dimensionLine({ y: y + H + 22, xs: [x, x + q, x + W - q, x + W], above: [], below: '' }) + dimText(n(x + q / 2), n(y + H + 48), `${dp}`, 'middle') + dimText(n(x + W - q / 2), n(y + H + 48), `${dp}`, 'middle') + dimText(n(x + W / 2), n(y + H + 48), `${h - 2 * dp}`, 'middle') + dimText(n(x + W / 2), n(y + H + 76), `h = ${h} mm`, 'middle')
      + lines(400, 60, [`each face ${As} mm²`, `${sub("f'", 'c')}= ${fc} MPa`, `${sub('f', 'y')}= 415 MPa`]) });
}

export function figBarsGap({ Ls, As, La, Aa, gap }) {
  const [x1, x2, cy] = [70, 570, 92]; const g = 14; const k = (x2 - x1 - g) / (Ls + La); const e = x1 + Ls * k; const hs = 16 + As / 90; const ha = 16 + Aa / 90;
  return svgFigure({ height: 210, label: `Steel bar ${Ls} mm long and ${As} mm², and aluminum bar ${La} mm long and ${Aa} mm², between two rigid walls with a gap of ${gap} mm between them.`,
    body: rect('fig-wall', x1 - 20, 28, 20, 128) + rect('fig-wall', x2, 28, 20, 128) + rect('fig-member', x1, n(cy - hs / 2), n(e - x1), n(hs)) + rect('fig-member', n(e + g), n(cy - ha / 2), n(x2 - e - g), n(ha)) + inkText((x1 + e) / 2, cy + 7, `steel ${As} mm²`, 'middle') + inkText((e + g + x2) / 2, cy + 7, `aluminum ${Aa}`, 'middle')
      + dimensionLine({ y: 172, xs: [x1, e], above: [], below: `${Ls} mm` }) + dimensionLine({ y: 172, xs: [e + g, x2], above: [], below: `${La} mm` }) + inkText(e + g / 2, 26, `gap ${gap} mm`, 'middle') + line('fig-guide', n(e + g / 2), 32, n(e + g / 2), n(cy - Math.max(hs, ha) / 2 + 6)) });
}
