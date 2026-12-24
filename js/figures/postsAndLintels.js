// Exam figures: stiff post on a hinge held by springs, cantilever loaded near the wall, two columns on one footing, rafter end in a notch, beams with different ends, prestressed cantilever, beam with a hung span, lintel under a triangle of wall. Givens only.
import { metres as m, svgFigure, verticalDimension, dimensionLine, dimText, inkText, line, rect, ground, loadArrow } from './parts.js';

const n = (x) => x.toFixed(1);
const R = Math.round;
const poly = (cls, pts) => `<polygon class="${cls}" points="${pts.map((p) => p.map(n).join(',')).join(' ')}"/>`;
const circle = (cls, x, y, r) => `<circle class="${cls}" cx="${n(x)}" cy="${n(y)}" r="${n(r)}"/>`;
const wall = (x, y1, y2) => rect('fig-soil', x - 26, y1, 26, y2 - y1) + line('fig-ink', x, y1, x, y2);
const pin = (x, y) => poly('fig-member', [[x, y], [x - 12, y + 20], [x + 12, y + 20]]) + ground(x - 22, x + 22, y + 20);
const roller = (x, y) => `<circle class="fig-member" cx="${n(x)}" cy="${n(y + 10)}" r="10"/>` + ground(x - 22, x + 22, y + 20);
const udl = (x1, x2, y) => { let s = line('fig-ink', x1, y - 34, x2, y - 34); const k = Math.max(2, R((x2 - x1) / 36)); for (let i = 0; i <= k; i++) s += loadArrow(R(x1 + ((x2 - x1) * i) / k), y - 34, R(x1 + ((x2 - x1) * i) / k), y - 3); return s; };
const arrowAlong = ([x1, y1], [x2, y2]) => { const L = Math.hypot(x2 - x1, y2 - y1); const [ux, uy] = [(x2 - x1) / L, (y2 - y1) / L]; return line('fig-ink', n(x1), n(y1), n(x2 - 8 * ux), n(y2 - 8 * uy)) + poly('fig-ink-fill', [[x2, y2], [x2 - 11 * ux - 5 * uy, y2 - 11 * uy + 5 * ux], [x2 - 11 * ux + 5 * uy, y2 - 11 * uy - 5 * ux]]); };
const spring = (x1, x2, y) => { let d = `M ${n(x1)} ${n(y)} h 12`; const k = 8; const w = (x2 - x1 - 24) / k; for (let i = 0; i < k; i++) d += ` l ${n(w / 2)} ${i % 2 ? 9 : -9} l ${n(w / 2)} ${i % 2 ? -9 : 9}`; return `<path class="fig-ink-line" fill="none" d="${d} h 12"/>`; };

export function figSpringPost({ h, k, P }) {
  return svgFigure({ height: 330, label: `Stiff post ${m(h)} m high on a hinge, held at its top by a level spring of ${k} kN/m, with ${P} kN on top.`,
    body: rect('fig-member', 224, 80, 16, 200) + pin(232, 280) + circle('fig-ink-fill', 232, 280, 4) + loadArrow(232, 22, 232, 78) + inkText(246, 44, `${P} kN`) + spring(240, 420, 92) + rect('fig-soil', 420, 60, 26, 70) + line('fig-ink', 420, 60, 420, 130) + dimText(330, 72, `spring ${k} kN/m`, 'middle') + verticalDimension({ x: 180, ys: [80, 280], labels: [`${m(h)} m`], side: 'left' }) });
}

export function figPartLoad({ L, a, w }) {
  const x = 90; const s = 420 / L; const y = 130;
  return svgFigure({ height: 230, label: `Cantilever ${m(L)} m long with ${w} kN/m on the ${m(a)} m next to the wall.`,
    body: wall(x, 90, 180) + rect('fig-member', x, y, 420, 16) + udl(x, R(x + a * s), y) + inkText(R(x + (a * s) / 2), 80, `${w} kN/m`, 'middle') + dimensionLine({ y: 188, xs: [x, R(x + a * s), x + 420], above: ['', ''], below: '' }) + dimText(R(x + (a * s) / 2), 212, `${m(a)} m`, 'middle') + dimText(R(x + ((a + L) * s) / 2), 212, `${m(L - a)} m`, 'middle') });
}

export function figTwoColumns({ L, B, s, P1, P2 }) {
  const k = 440 / L; const x = 60; const x1 = x + ((L - s) / 2) * k; const x2 = x1 + s * k; const y = 180;
  return svgFigure({ height: 280, label: `Footing ${m(L)} m long and ${m(B)} m wide under two columns with ${P1} and ${P2} kN, ${m(s)} m apart and placed evenly about the middle.`,
    body: rect('fig-soil', 30, y, 500, 34) + rect('fig-member', x, y - 26, 440, 26) + rect('fig-member', n(x1 - 13), 96, 26, 58) + rect('fig-member', n(x2 - 13), 96, 26, 58) + loadArrow(R(x1), 44, R(x1), 94) + loadArrow(R(x2), 44, R(x2), 94) + inkText(R(x1), 34, `${P1} kN`, 'middle') + inkText(R(x2), 34, `${P2} kN`, 'middle') + dimensionLine({ y: 124, xs: [R(x1), R(x2)], above: [''], below: '' }) + dimText(R((x1 + x2) / 2), 114, `${m(s)} m`, 'middle') + dimensionLine({ y: 236, xs: [x, x + 440], above: [''], below: '' }) + dimText(x + 220, 262, `${m(L)} m long, ${m(B)} m wide`, 'middle') });
}

export function figRafterEnd({ q, b, d }) {
  const f = (q * Math.PI) / 180; const [c, s] = [Math.cos(f), Math.sin(f)]; const t = Math.max(36, Math.min(66, d / 3)); const [x, y] = [190, 236]; const P = (u, v) => [x + u * c - v * s, y - u * s - v * c]; const L = Math.min(300 / c, 190 / s); const a = P(0, 0); const e = P(0, t); const far = P(L * 0.8, t / 2);
  return svgFigure({ height: 330, label: `Strut ${b} mm wide and ${d} mm deep, cut square and set into a notch of a level timber at ${q}° to its grain.`,
    body: rect('fig-member', 60, 200, 460, 76) + poly('fig-wall', [a, P(L, 0), P(L, t), e]) + line('fig-line-shear', ...a.map(n), ...e.map(n)) + arrowAlong(far, P(L * 0.45, t / 2)) + dimText(n(x + (36 / s) * c + 62), 192, `${q}°`) + dimText(76, 262, 'grain runs this way') + line('fig-guide', 230, 257, 500, 257) + dimText(76, 40, `strut ${d} mm deep`) + dimText(76, 64, `both timbers ${b} mm wide`) });
}

export function figBeamEnds({ L, c }) {
  return svgFigure({ height: 220, label: `Floor beams over three equal spans of ${m(L)} m, and a balcony beam of ${m(c)} m beyond the last support.`,
    body: rect('fig-member', 40, 90, 490, 14) + [40, 180, 320, 460].map((x) => rect('fig-wall', x - 8 + (x === 40 ? 8 : 0), 104, 16, 60)).join('') + ground(20, 540, 164) + dimensionLine({ y: 190, xs: [48, 180, 320, 460], above: ['', '', ''], below: '' }) + [114, 250, 390].map((x) => dimText(x, 210, `${m(L)} m`, 'middle')).join('') + dimText(114, 78, 'end span', 'middle') + dimText(250, 78, 'inner span', 'middle') + dimText(536, 78, `balcony ${m(c)} m`, 'end') });
}

export function figPrestressedArm({ L, b, h, e }) {
  const x = 90; const H = Math.max(56, Math.min(100, h / 7)); const y = 90; const c = y + H / 2; const ey = Math.min((e / h) * H, H / 2 - 7); let d = `M ${x} ${n(c - ey)}`; for (let i = 1; i <= 20; i++) { const t = i / 20; d += ` L ${n(x + 420 * t)} ${n(c - ey * (1 - t) ** 2)}`; }
  return svgFigure({ height: 270, label: `Prestressed cantilever ${m(L)} m long, ${b} by ${h} mm, with a parabolic tendon ${e} mm above the middle of the section at the wall and at the middle at the free end.`,
    body: wall(x, 60, 220) + rect('fig-member', x, y, 420, n(H)) + line('fig-guide', x, n(c), 510, n(c)) + `<path class="fig-line-shear" fill="none" d="${d}"/>` + dimText(x + 12, y - 12, `tendon ${e} mm above the middle at the wall`) + dimensionLine({ y: 228, xs: [x, 510], above: [''], below: '' }) + dimText(300, 252, `${m(L)} m`, 'middle') + dimText(506, n(y + H + 20), `${b} × ${h} mm`, 'end') });
}

export function figHungSpan({ L, c, d }) {
  const k = 450 / (L + c + d); const x = 50; const y = 100; const xb = x + L * k; const xh = xb + c * k;
  return svgFigure({ height: 220, label: `Beam from A over support B to a hinge ${m(c)} m beyond B, and a hung span of ${m(d)} m from the hinge to D. A and B are ${m(L)} m apart.`,
    body: rect('fig-member', x, y, 450, 12) + pin(x, y + 12) + roller(xb, y + 12) + roller(500, y + 12) + circle('fig-member', xh, y + 6, 6) + inkText(x, 88, 'A', 'middle') + inkText(R(xb), 88, 'B', 'middle') + inkText(R(xh), 88, 'hinge', 'middle') + inkText(500, 88, 'D', 'middle') + dimensionLine({ y: 168, xs: [x, R(xb), R(xh), 500], above: ['', '', ''], below: '' }) + dimText(R((x + xb) / 2), 194, `${m(L)} m`, 'middle') + dimText(R((xb + xh) / 2), 194, `${m(c)} m`, 'middle') + dimText(R((xh + 500) / 2), 194, `${m(d)} m`, 'middle') });
}

export function figLintel({ L, t, d }) {
  const k = 190 / L; const x1 = 185; const x2 = 375; const y = 190; const top = y - 24;
  return svgFigure({ height: 310, label: `Opening ${m(L)} m wide in a masonry wall ${t} mm thick, with a lintel over it that carries a triangle of wall.`,
    body: poly('fig-member', [[40, 16], [520, 16], [520, 274], [x2, 274], [x2, y], [x1, y], [x1, 274], [40, 274]]) + poly('fig-wall', [[x1, top], [x2, top], [(x1 + x2) / 2, top - (L / 2) * k]]) + rect('fig-soil', x1 - 24, top, 238, 24) + line('fig-ink', x1, y, x1, 274) + line('fig-ink', x2, y, x2, 274) + line('fig-ink', x1 - 24, y, x2 + 24, y) + line('fig-ink', x1 - 24, top, x2 + 24, top) + ground(24, 536, 274) + dimText(x1 + 30, top - 14, '45°') + dimensionLine({ y: 226, xs: [x1, x2], above: [''], below: '' }) + dimText(280, 216, `${m(L)} m`, 'middle') + dimText(280, 252, `d = ${d} mm`, 'middle') + dimText(56, 42, 'the wall goes on above and to both sides') + dimText(56, 252, `${t} mm thick`) });
}
