// Exam figures: wall with steel strips, canal that narrows at a bridge, tank pulled up a ramp, pile under a hammer, sand layer with two standpipes, sprinkler from above, slope in an earthquake, fill that is raised slowly. Givens only.
import { metres as m, svgFigure, verticalDimension, dimensionLine, dimText, inkText, line, rect, ground, loadArrow } from './parts.js';

const n = (x) => x.toFixed(1);
const R = Math.round;
const poly = (cls, pts) => `<polygon class="${cls}" points="${pts.map((p) => p.map(n).join(',')).join(' ')}"/>`;
const circle = (cls, x, y, r) => `<circle class="${cls}" cx="${n(x)}" cy="${n(y)}" r="${n(r)}"/>`;
const arrow = ([x1, y1], [x2, y2]) => { const L = Math.hypot(x2 - x1, y2 - y1); const [ux, uy] = [(x2 - x1) / L, (y2 - y1) / L]; return line('fig-ink', n(x1), n(y1), n(x2 - 8 * ux), n(y2 - 8 * uy)) + poly('fig-ink-fill', [[x2, y2], [x2 - 11 * ux - 5 * uy, y2 - 11 * uy + 5 * ux], [x2 - 11 * ux + 5 * uy, y2 - 11 * uy - 5 * ux]]); };

export function figStripWall({ H, z, sv, sh, L, q }) {
  const k = 25; const x = 90; const top = 40; const y = top + H * k; const out = [rect('fig-soil', x, top, 440, R(H * k)), rect('fig-wall', x - 10, top, 10, R(H * k)), ground(40, 530, y)]; const w = H * k * Math.tan(((45 - q / 2) * Math.PI) / 180);
  for (let d = z; d > 0.15; d -= sv) if (Math.abs(d - z) > 0.01) out.push(line('fig-ink', x, n(top + d * k), n(x + L * k), n(top + d * k))); for (let d = z + sv; d < H - 0.05; d += sv) out.push(line('fig-ink', x, n(top + d * k), n(x + L * k), n(top + d * k)));
  out.push(line('fig-line-shear', x, n(top + z * k), n(x + L * k), n(top + z * k)), line('fig-guide', x, y, n(x + w), top));
  return svgFigure({ height: R(y + 62), label: `Wall ${m(H)} m high held by level steel strips ${m(L)} m long in the sand, ${m(sv)} m apart up the wall and ${m(sh)} m apart along it. One strip lies ${m(z)} m below the top.`,
    body: out.join('') + verticalDimension({ x: 60, ys: [top, y], labels: [''] }) + dimText(50, 28, `${m(H)} m high`) + verticalDimension({ x: 420, ys: [top, R(top + z * k)], labels: [`${m(z)} m`] }) + line('fig-guide', n(x + L * k), n(top + z * k), 426, n(top + z * k)) + dimText(290, 28, `strips ${m(sv)} m apart vertically`) + dimensionLine({ y: y + 26, xs: [x, R(x + L * k)], above: [''], below: '' }) + dimText(R(x + (L * k) / 2), y + 50, `${m(L)} m`, 'middle') });
}

export function figNarrowPassage({ B, b, y, Q }) {
  const k = 12; const c = 130; const [h1, h2] = [(B * k) / 2, (b * k) / 2]; const wall = (s) => `<path class="fig-soil" d="M 30 ${n(c + s * (h1 + 26))} L 30 ${n(c + s * h1)} L 190 ${n(c + s * h1)} C 220 ${n(c + s * h1)} 220 ${n(c + s * h2)} 250 ${n(c + s * h2)} L 340 ${n(c + s * h2)} C 370 ${n(c + s * h2)} 370 ${n(c + s * h1)} 400 ${n(c + s * h1)} L 530 ${n(c + s * h1)} L 530 ${n(c + s * (h1 + 26))} Z"/><path class="fig-ink-line" fill="none" d="M 30 ${n(c + s * h1)} L 190 ${n(c + s * h1)} C 220 ${n(c + s * h1)} 220 ${n(c + s * h2)} 250 ${n(c + s * h2)} L 340 ${n(c + s * h2)} C 370 ${n(c + s * h2)} 370 ${n(c + s * h1)} 400 ${n(c + s * h1)} L 530 ${n(c + s * h1)}"/>`;
  return svgFigure({ height: 290, label: `Canal ${m(B)} m wide, seen from above, that narrows to ${m(b)} m at a bridge. It carries ${Q} cubic meters per second at a depth of ${m(y)} m.`,
    body: rect('fig-water', 30, n(c - h1), 500, n(2 * h1)) + wall(-1) + wall(1) + verticalDimension({ x: 70, ys: [R(c - h1), R(c + h1)], labels: [`${m(B)} m`] }) + verticalDimension({ x: 280, ys: [R(c - h2), R(c + h2)], labels: [`${m(b)} m`] }) + arrow([140, c], [200, c]) + arrow([400, c], [470, c]) + dimText(30, 278, `from above, ${Q} m³/s, ${m(y)} m deep before the bridge`) });
}

export function figRampTank({ q, a, d, L }) {
  const t = (q * Math.PI) / 180; const [c, s] = [Math.cos(t), Math.sin(t)]; const k = Math.min(64, 240 / L); const [x, y] = [130, 268]; const P = (u, v) => [x + u * c - v * s, y - u * s - v * c]; const l = L * k; const dd = d * k; const al = Math.atan((a * c) / (9.81 + a * s)); const g = Math.tan(al + t); const [h1, h2] = [dd + (g * l) / 2, Math.max(4, dd - (g * l) / 2)]; const top = Math.max(h1 + 10, dd * 1.5);
  const far = 520 - x; return svgFigure({ height: 330, label: `Open tank of water, ${m(L)} m long, pulled up a ramp of ${q} degrees with ${a} m/s².`,
    body: poly('fig-soil', [[60, y + 60 * Math.tan(t) + 8], [x + far, y - far * Math.tan(t) + 8], [x + far, 300], [60, 300]]) + poly('fig-water', [P(0, 0), P(l, 0), P(l, h2), P(0, h1)]) + line('fig-line-ink', ...P(0, 0).map(n), ...P(l, 0).map(n)) + line('fig-line-ink', ...P(0, 0).map(n), ...P(0, top).map(n)) + line('fig-line-ink', ...P(l, 0).map(n), ...P(l, top).map(n)) + arrow(P(l + 12, dd / 2), P(l + 74, dd / 2)) + dimText(24, 28, `pulled up the ramp with ${a} m/s²`) + dimText(24, 52, `tank ${m(L)} m long, ramp ${q}°`) + dimText(350, 288, `${q}°`) + line('fig-guide', 60, 300, 520, 300) });
}

export function figDrivenPile({ W, Wp, h, s }) {
  const x = 230;
  return svgFigure({ height: 330, label: `Hammer of ${W} kN that drops ${m(h)} m on a pile of ${Wp} kN. The pile goes down ${s} mm for each blow.`,
    body: rect('fig-soil', 60, 200, 400, 110) + ground(60, 460, 200) + rect('fig-member', x - 14, 130, 28, 160) + poly('fig-member', [[x - 14, 290], [x + 14, 290], [x, 306]]) + rect('fig-wall', x - 20, 116, 40, 14) + rect('fig-soil', x - 24, 30, 48, 34) + line('fig-ink', x - 24, 30, x + 24, 30) + line('fig-ink', x - 24, 64, x + 24, 64) + line('fig-ink', x - 24, 30, x - 24, 64) + line('fig-ink', x + 24, 30, x + 24, 64) + loadArrow(x, 68, x, 112) + verticalDimension({ x: 286, ys: [64, 116], labels: [`${m(h)} m`] }) + dimText(x + 40, 44, `hammer ${W} kN`) + dimText(x + 40, 160, `pile with cap ${Wp} kN`) + dimText(x + 40, 262, `${s} mm for each blow`) });
}

export function figSandLayer({ h1, h2, l, b, x }) {
  const [p1, p2, pw] = [110, 280, 470]; const top = 190; const [l1, l2] = [48, 48 + Math.max(12, Math.min(26, (h1 - h2) * 8))];
  const pipe = (px, lv) => rect('fig-hole', px - 7, 34, 14, 176) + rect('fig-water', px - 7, lv, 14, 210 - lv) + line('fig-ink', px - 7, 34, px - 7, 210) + line('fig-ink', px + 7, 34, px + 7, 210);
  return svgFigure({ height: 350, label: `Level sand layer ${m(b)} m thick between two clays. The water in two standpipes ${l} m apart stands at ${m(h1)} m and ${m(h2)} m. A well lies ${x} m beyond the second pipe.`,
    body: rect('fig-wall', 30, 90, 500, top - 90) + rect('fig-soil', 30, top, 500, 50) + rect('fig-wall', 30, top + 50, 500, 40) + ground(30, 530, 90) + pipe(p1, l1) + pipe(p2, l2) + pipe(pw, l2 + 20) + dimText(p1 + 14, l1 + 5, `${m(h1)} m`) + dimText(p2 + 14, l2 + 5, `${m(h2)} m`) + dimText(pw + 14, 60, 'well') + dimText(50, 128, 'clay') + dimText(40, top + 32, `sand ${m(b)} m`) + arrow([340, top + 26], [420, top + 26]) + dimText(50, top + 78, 'clay') + dimensionLine({ y: 306, xs: [p1, p2, pw], above: ['', ''], below: '' }) + dimText((p1 + p2) / 2, 332, `${l} m`, 'middle') + dimText((p2 + pw) / 2, 332, `${x} m`, 'middle') });
}

export function figSprinkler({ Q, d, R: arm }) {
  const [x, y] = [260, 130]; const l = 150;
  return svgFigure({ height: 270, label: `Sprinkler with two arms of ${m(arm)} m, seen from above. A nozzle of ${d} mm at the end of each arm points square to it. The whole flow is ${Q} liters per second.`,
    body: rect('fig-member', x - l, y - 6, 2 * l, 12) + circle('fig-wall', x, y, 16) + rect('fig-member', x + l - 12, y - 24, 12, 24) + rect('fig-member', x - l, y, 12, 24) + arrow([x + l - 6, y - 28], [x + l - 6, y - 84]) + arrow([x - l + 6, y + 28], [x - l + 6, y + 84]) + dimText(x + l + 8, y - 60, 'jet') + dimText(x - l + 18, y + 70, 'jet') + dimensionLine({ y: y + 40, xs: [x, x + l], above: [''], below: '' }) + dimText(x + l / 2, y + 64, `${m(arm)} m`, 'middle') + dimText(24, 28, `from above, ${Q} L/s in all, nozzles ${d} mm`) + `<path class="fig-ink-line" fill="none" d="M ${x - 26} ${y - 38} A 46 46 0 0 1 ${x + 26} ${y - 38}"/>` + poly('fig-ink-fill', [[x + 34, y - 31], [x + 21, y - 35], [x + 28, y - 44]]) });
}

export function figShakenSlope({ b, H, k }) {
  const t = Math.tan((b * Math.PI) / 180); const [x1, x2] = [40, 520]; const y1 = 262; const Y = (x) => y1 - (x - x1) * t; const f = 76; const xm = 290;
  return svgFigure({ height: 330, label: `Long slope of ${b} degrees with ${m(H)} m of soil on rock, shaken with ${k} of its weight.`,
    body: poly('fig-wall', [[x1, Y(x1)], [x2, Y(x2)], [x2, 310], [x1, 310]]) + poly('fig-soil', [[x1, Y(x1)], [x2, Y(x2)], [x2, Y(x2) - f], [x1, Y(x1) - f]]) + line('fig-ink', x1, n(Y(x1)), x2, n(Y(x2))) + line('fig-ink', x1, n(Y(x1) - f), x2, n(Y(x2) - f)) + verticalDimension({ x: xm + 60, ys: [R(Y(xm + 60) - f), R(Y(xm + 60))], labels: [`${m(H)} m`] }) + arrow([xm, Y(xm) - f / 2], [xm - 76, Y(xm) - f / 2]) + dimText(xm - 38, R(Y(xm) - f / 2 + 22), `${k} W`, 'middle') + dimText(60, 298, 'rock') + line('fig-guide', 380, 286, 500, 286) + line('fig-guide', 380, 286, 500, n(286 - 120 * t)) + dimText(452, 302, `${b}°`) + dimText(24, 28, 'soil on firm rock, no water') });
}

export function figRampedFill({ H, tc, t }) {
  const x = 330; const k = 190 / t;
  return svgFigure({ height: 280, label: `Fill on clay with sand above and below, ${m(H)} m from the middle of the clay to the sand. The load grows evenly for ${tc} months and then stays.`,
    body: rect('fig-soil', 30, 98, 240, 18) + rect('fig-wall', 30, 116, 240, 100) + rect('fig-soil', 30, 216, 240, 18) + poly('fig-member', [[60, 98], [100, 54], [200, 54], [240, 98]]) + dimText(150, 82, 'fill', 'middle') + dimText(44, 142, 'clay') + line('fig-guide', 30, 166, 270, 166) + verticalDimension({ x: 180, ys: [116, 166], labels: [`${m(H)} m`] }) + dimText(276, 112, 'sand') + dimText(276, 230, 'sand') + line('fig-ink', x, 200, x + 210, 200) + line('fig-ink', x, 200, x, 80) + line('fig-line-shear', x, 200, n(x + tc * k), 110) + line('fig-line-shear', n(x + tc * k), 110, x + 200, 110) + line('fig-guide', n(x + tc * k), 110, n(x + tc * k), 200) + dimText(n(x + tc * k), 222, `${tc}`, 'middle') + dimText(x + 190, 222, `${t}`, 'middle') + line('fig-guide', x + 190, 110, x + 190, 200) + dimText(x + 105, 248, 'months', 'middle') + dimText(x + 8, 76, 'load') });
}
