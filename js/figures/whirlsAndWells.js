// Exam figures: whirl over an outlet, dam in an earthquake, bend with a block, buoy on a chain, falling weight, silt that collapses, sand that is shaken, pit with wells. Givens only.
import { metres as m, svgFigure, verticalDimension, dimensionLine, dimText, inkText, line, rect, ground, loadArrow } from './parts.js';

const n = (x) => x.toFixed(1);
const R = Math.round;
const poly = (cls, pts) => `<polygon class="${cls}" points="${pts.map((p) => p.map(n).join(',')).join(' ')}"/>`;
const circle = (cls, x, y, r) => `<circle class="${cls}" cx="${n(x)}" cy="${n(y)}" r="${n(r)}"/>`;
const curve = (cls, pts) => `<polyline class="${cls}" fill="none" points="${pts.map((p) => p.map(n).join(',')).join(' ')}"/>`;
const many = (k, f) => [...Array(k + 1)].map((_, i) => f(i / k));
const span = (y, x1, x2, text) => dimensionLine({ y: R(y), xs: [R(x1), R(x2)], above: [''], below: '' }) + dimText(n((x1 + x2) / 2), n(y + 26), text, 'middle');
const water = (y, x1, x2) => line('fig-line-shear', x1, y, x2, y);

export function figWhirl({ r1, V1, r2, d }) {
  const [x, y, b] = [250, 66, 226]; const side = (s) => many(40, (t) => { const r = 191 * (1 - t) ** 2 + 9; return [x + s * r, Math.min(b, y + 12960 / (r * r))]; });
  return svgFigure({ height: 300, label: `Section of a tank with an outlet in the floor. A whirl forms above the outlet. At ${m(r1)} m from the axis the water moves at ${V1} m/s. The outlet is ${m(d)} m below the level far from the axis.`,
    body: poly('fig-wall', [...side(-1), [x - 9, b], [x - 200, b]]) + poly('fig-wall', [...side(1), [x + 9, b], [x + 200, b]]) + curve('fig-line-shear', side(-1)) + curve('fig-line-shear', side(1)) + line('fig-ink', x - 200, 40, x - 200, b) + line('fig-ink', x + 200, 40, x + 200, b) + line('fig-ink', x - 200, b, x - 16, b) + line('fig-ink', x + 16, b, x + 200, b) + line('fig-ink', x - 16, b, x - 16, b + 20) + line('fig-ink', x + 16, b, x + 16, b + 20) + line('fig-guide', x, 24, x, b + 24)
      + circle('fig-ink-fill', x + 150, 118, 4) + inkText(x + 142, 108, `${V1} m/s`, 'middle') + circle('fig-ink-fill', x + 34, 168, 4) + dimText(x + 46, 174, `at ${r2} mm`) + dimText(x + 8, 32, 'axis') + verticalDimension({ x: x + 222, ys: [y, b], labels: [`${m(d)} m`] }) + line('fig-guide', x + 200, y, x + 226, y) + line('fig-guide', x + 200, b, x + 226, b) + span(b + 40, x, x + 150, `${m(r1)} m`) + line('fig-guide', x + 150, 122, x + 150, b + 44) });
}

export function figDamQuake({ h, k, y }) {
  const [t, D] = [50, 180]; const X = 250; const b = t + D; const w = 80; const p = many(40, (u) => u * u).map((s) => [X - 14 - w * Math.sqrt(s), t + D * s]); const Y = t + (D * y) / h;
  return svgFigure({ height: 296, label: `Concrete dam with a vertical upstream face and water ${h} m deep. The ground shakes with ${k} times gravity. The extra pressure is wanted at a depth of ${y} m.`,
    body: poly('fig-wall', [[60, t], [X, t], [X, b], [60, b]]) + water(t, 60, X) + poly('fig-member', [[X, t - 18], [X + 36, t - 18], [X + 36, t + 14], [X + 146, b], [X, b]]) + ground(40, 470, b) + curve('fig-line-moment', p) + line('fig-line-moment', X - 14, t, X - 14, b) + dimText(X - 104, b - 10, 'extra', 'end') + dimText(X - 104, t + 24, 'water', 'end') + circle('fig-ink-fill', X, Y, 4.5) + line('fig-guide', X, n(Y), X + 190, n(Y)) + line('fig-guide', X + 36, t, X + 190, t)
      + verticalDimension({ x: X + 186, ys: [t, R(Y)], labels: [`${y} m`] }) + verticalDimension({ x: 46, ys: [t, b], labels: [`${h} m`], side: 'right' }).replace('x="57"', 'x="66"') + loadArrow(X - 40, b + 38, X + 36, b + 38) + loadArrow(X + 36, b + 38, X - 40, b + 38) + dimText(X + 50, b + 44, `ground, ${k}g`) });
}

export function figThrustBlock({ D, p, t }) {
  const [x, y] = [240, 170]; const a = (t * Math.PI) / 180; const w = 15; const [c, s] = [Math.cos(a), Math.sin(a)]; const L = 118; const q = Math.tan(a / 2) * w;
  const out = [Math.sin(a / 2), Math.cos(a / 2)]; const dir = [Math.cos(a / 2), -Math.sin(a / 2)]; const at = (o, l) => [x + out[0] * o + dir[0] * l, y + out[1] * o + dir[1] * l];
  const e = [x + L * c, y - L * s];
  return svgFigure({ height: 296, label: `Plan of a water main ${D} mm in diameter with a bend of ${t} degrees and a concrete block on the outside of the bend. The water stands still at ${p} kPa.`,
    body: poly('fig-member', [at(-4, -24), at(-4, 24), at(62, 62), at(62, -62)]) + poly('fig-wall', [[x - 150, y - w], [x - q, y - w], [e[0] - w * s, e[1] - w * c], [e[0] + w * s, e[1] + w * c], [x + q, y + w], [x - 150, y + w]]) + line('fig-guide', x, y, x + 150, y) + curve('fig-ink-line', many(12, (u) => [x + 62 * Math.cos(a * u), y - 62 * Math.sin(a * u)])) + (t < 30 ? dimText(x + 122, y - 8, `${t}°`) : dimText(n(x + 74 * Math.cos(a / 2) + 4), n(y - 74 * Math.sin(a / 2) + 6), `${t}°`)) + dimText(at(70, 0)[0] + 24, n(at(70, 0)[1] + 16), 'concrete block') + inkText(x - 84, y - w - 12, `${D} mm`, 'middle') + inkText(x - 84, y + w + 26, `${p} kPa`, 'middle') + dimText(20, 40, 'plan') });
}

export function figTideBuoy({ D, H, m: mass, t }) {
  const k = 108 / H; const w = Math.min(130, D * k); const d = mass / (1025 * 0.7854 * D * D); const [sea, bed] = [118, 244]; const top = sea - (H - d) * k; const e = top + H * k;
  const one = (x, up, high) => rect('fig-member', n(x - w / 2), n(top), n(w), n(H * k), 4) + curve('fig-ink', up) + rect('fig-ink-fill', x - 24, bed - 16, 48, 16) + water(high, x - 100, n(x - w / 2)) + water(high, n(x + w / 2), x + 100);
  const [a, b] = [140, 380]; const hi = sea - Math.min(t * k, 0.92 * (sea - top));
  return svgFigure({ height: 312, label: `Buoy ${m(D)} m in diameter and ${m(H)} m high with a mass of ${mass} kg, tied to a block on the bed. Left, the chain is loose. Right, the chain is tight and the water has risen ${m(t)} m more.`,
    body: ground(30, 490, bed) + one(a, many(16, (u) => [a + 26 * Math.sin(Math.PI * u * 2) * (1 - 0.3 * u), e + (bed - 16 - e) * u]), sea) + one(b, [[b, e], [b, bed - 16]], n(hi)) + line('fig-guide', b - 100, sea, b + 100, sea) + inkText(a, n(top - 10), `${mass} kg`, 'middle') + dimText(a, bed + 26, 'loose chain', 'middle') + dimText(b, bed + 26, 'tight chain', 'middle') + verticalDimension({ x: b + 108, ys: [R(hi), sea], labels: [`${m(t)} m`] }) + verticalDimension({ x: 34, ys: [R(top), R(e)], labels: [`${m(H)} m`], side: 'right' }).replace('x="45"', 'x="8"').replace(/(<text class="fig-dim-text" x="8" y=")[^"]*/, `$1${n(top - 8)}`) + span(bed + 34, a - w / 2, a + w / 2, `${m(D)} m`) });
}

export function figDropWeight({ W, z, s, N, G }) {
  const g = 130; const [x, k] = [120, 100]; const hole = (c) => poly('fig-hole-open', [[c - 20, g], [c + 20, g], [c + 14, g + 22], [c - 14, g + 22]]);
  return svgFigure({ height: 300, label: `A crane drops a weight of ${W} t on loose sand, ${N} times at each point. The points are ${m(s)} m apart. The sand is to be improved to a depth of ${m(z)} m. Each hole takes ${m(G)} m³ of sand.`,
    body: poly('fig-soil', [[40, g], [440, g], [440, g + 140], [40, g + 140]]) + ground(40, 440, g) + [0, 1, 2, 3].map((i) => hole(x + i * k - 20)).join('') + rect('fig-member', x + 2 * k - 38, 34, 36, 24) + line('fig-ink', x + 2 * k - 20, 8, x + 2 * k - 20, 34) + loadArrow(x + 2 * k - 20, 62, x + 2 * k - 20, g - 6) + inkText(x + 2 * k + 8, 52, `${W} t`) + dimText(x + 2 * k + 8, 92, `${N} drops at each point`) + line('fig-guide', 40, g + 112, 470, g + 112) + verticalDimension({ x: 460, ys: [g, g + 112], labels: [`${m(z)} m`] }) + span(g + 38, x - 20, x + k - 20, `${m(s)} m`) + dimText(x + k + 10, g + 60, 'loose sand') + dimText(48, g - 14, `each hole ${m(G)} m³`) });
}

export function figWetCollapse({ h, a, b, H }) {
  const [x, y, w, D] = [76, 84, 150, 120]; const X = (t) => 350 + 160 * t; const Y = (s) => 78 + (s / b) * 110; const q = 34;
  return svgFigure({ height: 292, label: `Footing on dry silt ${m(H)} m thick, and the result of a ring test: the sample is ${h} mm high, becomes ${a} mm shorter under the load when dry, and ${b} mm shorter after water is let in.`,
    body: poly('fig-soil', [[x - 46, y], [x + w + 26, y], [x + w + 26, y + D], [x - 46, y + D]]) + ground(x - 46, x + w + 26, y + D + 2) + rect('fig-member', x + 30, y - 12, 80, 14) + rect('fig-member', x + 60, y - 44, 20, 34) + loadArrow(x + 70, 4, x + 70, y - 46) + dimText(x + 70, y + 60, 'dry silt', 'middle') + verticalDimension({ x: x + w + 34, ys: [y + 2, y + D], labels: [`${m(H)} m`] })
      + line('fig-ink', X(0), q, X(0), Y(b) + 30) + line('fig-ink', X(0), q, X(1) + 10, q) + dimText(X(0.5), q - 10, 'pressure', 'middle') + curve('fig-line-moment', [...many(10, (t) => [X(0.72 * t), q + (Y(a) - q) * t ** 1.5]), [X(0.72), Y(b)]]) + circle('fig-ink-fill', X(0.72), Y(a), 4) + circle('fig-ink-fill', X(0.72), Y(b), 4) + dimText(X(0.72) + 12, n(Y(a) + 6), `${a} mm, dry`) + dimText(X(0.72) + 12, n(Y(b) + 6), `${b} mm, wet`) + dimText(X(0), Y(b) + 56, `shortening, sample ${h} mm`) });
}

export function figSandShaking({ z, w, g1, g2, a, R: res }) {
  const [x, y, e] = [90, 56, 380]; const k = 170 / z; const f = y + w * k; const b = y + 170;
  return svgFigure({ height: 316, label: `Sand with the water table ${m(w)} m below the ground, ${m(g1)} kN/m³ above it and ${m(g2)} kN/m³ below it. The point is ${m(z)} m deep, with a cyclic resistance ratio of ${res}. The ground shakes with ${a}g.`,
    body: poly('fig-soil', [[x, y], [e, y], [e, b + 26], [x, b + 26]]) + poly('fig-wall', [[x, f], [e, f], [e, b + 26], [x, b + 26]]) + ground(x, e, y) + water(n(f), x, e) + inkText(x + 110, n(f - y < 44 ? y - 12 : (y + f) / 2 + 12), `${m(g1)} kN/m³`, 'middle') + inkText(x + 110, n((f + b) / 2 + 6), `${m(g2)} kN/m³`, 'middle') + circle('fig-ink-fill', e - 70, b, 5) + dimText(e - 70, b - 14, `resistance ${res}`, 'middle') + verticalDimension({ x: x - 16, ys: [y, R(f)], labels: [`${m(w)} m`], side: 'left' }) + verticalDimension({ x: e + 18, ys: [y, b], labels: [`${m(z)} m`] }) + line('fig-guide', e - 64, b, e + 22, b)
      + loadArrow(170, b + 54, 250, b + 54) + loadArrow(250, b + 54, 170, b + 54) + dimText(264, b + 60, `earthquake, ${a}g`) });
}

export function figDryPit({ L, B, K, H, h, x }) {
  const k = 130 / H; const base = 226; const c = 150; const half = 62; const X = 372; const t = base - H * k; const lo = base - h * k; const top = t - 26; const pit = lo - 14; const edge = c + half + 8;
  const at = (s) => t + (lo - t) * (1 - Math.log(1 + 6 * s) / Math.log(7));
  const right = many(20, (s) => [edge + (470 - edge) * s, at(s)]); const left = many(8, (s) => [c - half - 8 - 60 * s, at(s * 0.24)]);
  return svgFigure({ height: 296, label: `Section of a pit ${L} m by ${B} m in sand over clay with wells around it. The water stands ${m(H)} m above the clay before pumping and ${m(h)} m at the edge of the pit. A house is ${x} m from the center. The permeability is ${K} m/day.`,
    body: poly('fig-soil', [[18, top], [c - half, top], [c - half, pit], [c + half, pit], [c + half, top], [470, top], [470, base], [18, base]]) + ground(18, 470, base) + line('fig-ink', 18, top, c - half, top) + line('fig-ink', c + half, top, 470, top) + line('fig-ink', c - half, top, c - half, n(pit)) + line('fig-ink', c + half, top, c + half, n(pit)) + line('fig-ink', c - half, n(pit), c + half, n(pit)) + curve('fig-line-shear', right) + curve('fig-line-shear', left) + line('fig-line-shear', c - half - 8, n(lo), edge, n(lo)) + line('fig-guide', 18, n(t), 470, n(t)) + rect('fig-hole', c - half - 11, top - 8, 6, n(base - top - 4)) + rect('fig-hole', edge - 3, top - 8, 6, n(base - top - 4))
      + rect('fig-member', X - 24, top - 34, 48, 34) + poly('fig-member', [[X - 30, top - 34], [X, top - 54], [X + 30, top - 34]]) + inkText(c, n(pit - 12), `${L} × ${B} m`, 'middle') + dimText(232, base - 14, `sand, ${K} m/day`) + dimText(30, base + 26, 'clay') + verticalDimension({ x: 478, ys: [R(t), base], labels: [`${m(H)} m`] }) + verticalDimension({ x: c + 30, ys: [R(lo), base], labels: [`${m(h)} m`], side: 'left' }) + span(base + 28, c, X, `${x} m`) + line('fig-guide', c, base, c, base + 32) + line('fig-guide', X, top, X, base + 32) });
}
