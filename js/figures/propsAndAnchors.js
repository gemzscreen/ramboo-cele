// Exam figures: beam on an elastic prop, channel loaded across its web, tube on a metal core, pipe with a slotted end, wall under roof beams, prestressed beam, round footing of a mast, chiller on a floor. Givens only.
import { metres as m, svgFigure, verticalDimension, dimensionLine, dimText, inkText, line, rect, ground, loadArrow } from './parts.js';

const n = (x) => x.toFixed(1);
const R = Math.round;
const poly = (cls, pts) => `<polygon class="${cls}" points="${pts.map((p) => p.map(n).join(',')).join(' ')}"/>`;
const circle = (cls, x, y, r) => `<circle class="${cls}" cx="${n(x)}" cy="${n(y)}" r="${n(r)}"/>`;
const turn = (x, s) => { const at = (a) => [x + s * 20 * Math.cos(a), 130 + s * 44 * Math.sin(a)]; const p = Array.from({ length: 15 }, (_, i) => at(-1.75 + i * 0.22)); const [q, e] = [p[14], at(1.72)]; return `<g class="fig-load">${p.slice(1).map((b, i) => `<line x1="${n(p[i][0])}" y1="${n(p[i][1])}" x2="${n(b[0])}" y2="${n(b[1])}"/>`).join('')}</g>` + loadArrow(R(q[0]), R(q[1]), R(e[0] - s * 6), R(e[1])); };
const pin = (x, y) => poly('fig-member', [[x, y], [x - 12, y + 20], [x + 12, y + 20]]) + ground(x - 22, x + 22, y + 20);
const roller = (x, y) => circle('fig-member', x, y + 10, 10) + ground(x - 22, x + 22, y + 20);
const load = (x1, x2, y, count) => line('fig-ink', x1, y - 40, x2, y - 40) + [...Array(count + 1)].map((_, i) => { const x = R(x1 + ((x2 - x1) * i) / count); return loadArrow(x, y - 40, x, y - 3); }).join('');

export function figSpringProp({ L, w, k }) {
  const y = 110; const zig = [[270, y + 14], [270, y + 30]]; for (let i = 0; i < 6; i++) zig.push([270 + (i % 2 ? 12 : -12), y + 36 + i * 9]); zig.push([270, y + 90], [270, y + 104]);
  return svgFigure({ height: 290, label: `Beam with a simple span of ${m(L)} m and a uniform load of ${w} kN/m, with an elastic post under midspan that gives way 1 mm for every ${k} kN.`,
    body: load(70, 470, y, 10) + rect('fig-member', 70, y, 400, 14) + pin(70, y + 14) + roller(470, y + 14) + `<polyline class="fig-line-ink" fill="none" points="${zig.map((p) => p.map(n).join(',')).join(' ')}"/>` + ground(236, 304, y + 104) + dimText(70, 54, `${w} kN/m`) + dimText(292, y + 66, `${k} kN for 1 mm`) + dimensionLine({ y: 250, xs: [70, 270, 470], above: ['', ''], below: '' }) + dimText(170, 274, `${m(L / 2)} m`, 'middle') + dimText(370, 274, `${m(L / 2)} m`, 'middle') });
}

export function figChannelTwist({ b, h, tf, tw, V }) {
  const k = Math.min(0.9, 210 / h); const x = 230; const top = 76; const [B, H, f, s] = [b * k, h * k, tf * k, tw * k]; const low = top + H;
  return svgFigure({ height: R(low + 104), label: `Channel with flanges ${b} mm wide from the middle of the web and ${tf} mm thick, a web ${tw} mm thick, and ${h} mm between the middles of the flanges. The load is ${V} kN.`,
    body: poly('fig-member', [[x - s / 2, top - f / 2], [x + B, top - f / 2], [x + B, top + f / 2], [x + s / 2, top + f / 2], [x + s / 2, low - f / 2], [x + B, low - f / 2], [x + B, low + f / 2], [x - s / 2, low + f / 2]]) + verticalDimension({ x: 150, ys: [top, R(low)], labels: [''] }) + dimText(140, R((top + low) / 2 + 5), `${h} mm`, 'end') + dimensionLine({ y: R(low + 40), xs: [x, R(x + B)], above: [''], below: '' }) + dimText(n(x + B / 2), n(low + 64), `${b} mm`, 'middle') + dimText(n(x + B + 16), top + 5, `flange ${tf} mm thick`) + dimText(x + 20, R((top + low) / 2 + 5), `web ${tw} mm thick`) + loadArrow(x, 30, x, R(top - f / 2 - 4)) + inkText(x + 14, 42, `${V} kN in question 3`) + dimText(x + B / 2, n(low + 88), 'section at the free end', 'middle') });
}

export function figCoreShaft({ D, d, T, L }) {
  const [x, y] = [120, 130]; const r = 74; const c = (r * d) / D;
  return svgFigure({ height: 270, label: `Shaft ${m(L)} m long made of a solid core ${d} mm in diameter inside a steel tube with an outside diameter of ${D} mm, twisted by ${T} kN·m.`,
    body: circle('fig-member', x, y, r) + circle('fig-wall', x, y, c) + circle('fig-ink-fill', x, y, 3) + dimText(x, y + 24, `core ${d} mm`, 'middle') + dimText(x, 232, `steel tube ${D} mm`, 'middle') + rect('fig-member', 260, 100, 250, 60) + line('fig-guide', 260, n(130 - 30 * (d / D)), 510, n(130 - 30 * (d / D))) + line('fig-guide', 260, n(130 + 30 * (d / D)), 510, n(130 + 30 * (d / D))) + turn(242, -1) + turn(528, 1) + inkText(385, 74, `${T} kN·m at each end`, 'middle') + dimensionLine({ y: 192, xs: [260, 510], above: [''], below: '' }) + dimText(385, 216, `${m(L)} m`, 'middle') });
}

export function figSlotPipe({ D, t, s, L }) {
  const k = 100 / D; const [x, y] = [430, 130]; const r = 50; const w = Math.max(8, s * k); const l = Math.min(170, L * k); const xe = 210; const yp = 130;
  return svgFigure({ height: 280, label: `Pipe ${D} mm in diameter with a wall of ${t} mm. A slot ${s} mm wide holds a plate, joined by four welds ${L} mm long.`,
    body: rect('fig-member', 80, yp - r, 230, 2 * r) + rect('fig-wall', 24, yp - 5, n(56 + l), 10) + line('fig-ink', n(80 + l), yp - 6, n(92 + l), yp - 6) + line('fig-ink', n(80 + l), yp + 6, n(92 + l), yp + 6) + line('fig-ink', n(92 + l), yp - 6, n(92 + l), yp + 6) + dimensionLine({ y: 214, xs: [80, R(80 + l)], above: [''], below: '' }) + dimText(n(80 + l / 2), 238, `welds ${L} mm`, 'middle') + dimText(26, yp - 14, 'plate') + dimText(xe, 50, `pipe ${D} mm`) + circle('fig-member', x, y, r) + circle('fig-hole', x, y, r - Math.max(4, t * k)) + rect('fig-wall', x - 72, n(y - w / 2 + 1.5), 144, n(w - 3)) + dimText(x, 214, `wall ${t} mm`, 'middle') + dimText(x, 238, `slot ${s} mm wide`, 'middle') + dimText(x, 50, 'end of the pipe', 'middle') });
}

export function figBeamsOnWall({ h, B, s, H }) {
  const top = 96; const y = 250; const c = [110, 290]; const w = (B / (1000 * s)) * 180;
  return svgFigure({ height: 310, label: `Wall ${h} mm thick and ${m(H)} m high with beams ${m(s)} m apart that rest on it over a width of ${B} mm.`,
    body: rect('fig-soil', 30, top, 340, y - top) + ground(24, 520, y) + c.map((x) => rect('fig-member', n(x - w / 2), top - 34, n(w), 34) + loadArrow(x, 26, x, top - 36)).join('') + dimensionLine({ y: 128, xs: c, above: [''], below: '' }) + dimText(200, 152, `${m(s)} m`, 'middle') + dimText(n(c[1] + w / 2 + 10), top - 12, `seat ${B} mm`) + verticalDimension({ x: 60, ys: [top, y], labels: [''] }) + dimText(72, 206, `${m(H)} m`) + dimText(200, 292, 'front', 'middle') + rect('fig-soil', 450, top, 26, y - top) + rect('fig-member', 450, top - 34, 90, 34) + dimText(463, 292, 'side', 'middle') + dimText(484, 190, `${h} mm`) });
}

export function figNoTension({ b, h, e, L, w }) {
  const y = 110; const H = 60; const k = 150 / h; const B = Math.min(110, b * k); const top = 70; const cx = 455; const cy = top + 75;
  return svgFigure({ height: 290, label: `Prestressed beam with a simple span of ${m(L)} m, ${b} mm wide and ${h} mm deep, with ${w} kN/m on it and a tendon ${e} mm below the center at midspan.`,
    body: load(40, 330, y, 8) + rect('fig-soil', 40, y, 290, H) + line('fig-guide', 40, y + 30, 330, y + 30) + `<polyline class="fig-tendon" fill="none" points="${[...Array(21)].map((_, i) => `${n(40 + 14.5 * i)},${n(y + 30 + 60 * (e / h) * (1 - ((i - 10) / 10) ** 2))}`).join(' ')}"/>` + pin(46, y + H) + roller(324, y + H) + dimText(40, 54, `${w} kN/m and its own weight`) + dimensionLine({ y: 226, xs: [46, 324], above: [''], below: '' }) + dimText(185, 250, `${m(L)} m`, 'middle') + rect('fig-soil', n(cx - B / 2), top, n(B), 150) + line('fig-guide', n(cx - B / 2 - 8), cy, n(cx + B / 2 + 8), cy) + circle('fig-ink-fill', cx, cy + e * k, 5) + dimText(cx, 252, `${b} × ${h} mm`, 'middle') + dimText(cx, 276, `tendon ${e} mm below center`, 'middle') });
}

export function figRoundBase({ D, z, P, H }) {
  const x = 170; const y = 270; const w = 150; const [xc, yc] = [430, 170];
  return svgFigure({ height: 340, label: `Mast on a round footing ${m(D)} m in diameter. All weights add up to ${P} kN, and a side force of ${H} kN acts ${m(z)} m above the underside.`,
    body: rect('fig-soil', 40, 212, 260, y - 212) + rect('fig-wall', x - w / 2, y - 26, w, 26) + rect('fig-member', x - 7, 62, 14, y - 88) + ground(40, 300, y) + loadArrow(94, 74, 160, 74) + inkText(90, 60, `${H} kN`, 'middle') + loadArrow(x + 40, 130, x + 40, 196) + inkText(x + 52, 150, `${P} kN in all`) + verticalDimension({ x: 58, ys: [74, y], labels: [''] }) + dimText(66, 190, `${m(z)} m`) + dimensionLine({ y: 296, xs: [x - w / 2, x + w / 2], above: [''], below: '' }) + dimText(x, 322, `${m(D)} m`, 'middle') + circle('fig-wall', xc, yc, 72) + circle('fig-member', xc, yc, 7) + dimText(xc, 270, 'from above', 'middle') });
}

export function figRoofUnit({ W, hx, hr, z, B }) {
  const [y0, top] = [270, 70]; const Y = (a) => y0 - ((y0 - top) * a) / hr; const yf = Y(hx); const s = 62; const [x, y] = [410, 220]; const b = B * s; const c = z * s;
  return svgFigure({ height: 340, label: `Chiller of ${W} kN on a floor ${m(hx)} m above the ground, in a building with its roof at ${m(hr)} m. Its center of mass is ${m(z)} m above the floor and its bolt rows are ${m(B)} m apart.`,
    body: rect('fig-soil', 90, top, 130, y0 - top) + line('fig-line-ink', 90, n(yf), 220, n(yf)) + rect('fig-member', 140, n(yf - 22), 32, 22) + ground(40, 240, y0) + verticalDimension({ x: 78, ys: [top, y0], labels: [''] }) + dimText(70, 180, `${m(hr)} m`, 'end') + (hx < hr ? verticalDimension({ x: 196, ys: [R(yf), y0], labels: [''] }) + dimText(186, 236, `${m(hx)} m`, 'end') : dimText(155, 36, 'on the roof', 'middle')) + ground(320, 510, y) + rect('fig-member', n(x - b / 2 - 10), n(y - c * 1.7), n(b + 20), n(c * 1.7)) + circle('fig-ink-fill', x, y - c, 5) + inkText(x, n(y - c * 1.7 - 10), `${W} kN`, 'middle') + line('fig-line-ink', n(x - b / 2), y - 8, n(x - b / 2), y + 18) + line('fig-line-ink', n(x + b / 2), y - 8, n(x + b / 2), y + 18) + dimensionLine({ y: 262, xs: [R(x - b / 2), R(x + b / 2)], above: [''], below: '' }) + dimText(x, 288, `${m(B)} m between bolt rows`, 'middle') + verticalDimension({ x: 312, ys: [R(y - c), y], labels: [''] }) + dimText(302, R(y - c / 2 + 5), `${m(z)} m`, 'end') });
}
