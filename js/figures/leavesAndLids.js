// Exam figures: tank lid with bolts, leaf spring, rail on ballast, braking truck, castellated beam, coupling beam, headed bolt, lifted pile. Givens only.
import { metres as m, svgFigure, verticalDimension, dimensionLine, dimText, inkText, line, rect, ground, loadArrow } from './parts.js';

const n = (x) => x.toFixed(1);
const R = Math.round;
const poly = (cls, pts) => `<polygon class="${cls}" points="${pts.map((p) => p.map(n).join(',')).join(' ')}"/>`;
const circle = (cls, x, y, r) => `<circle class="${cls}" cx="${n(x)}" cy="${n(y)}" r="${n(r)}"/>`;
const curve = (cls, pts) => `<polyline class="${cls}" fill="none" points="${pts.map((p) => p.map(n).join(',')).join(' ')}"/>`;
const many = (k, f) => [...Array(k + 1)].map((_, i) => f(i / k));
const span = (y, x1, x2, text) => dimensionLine({ y: R(y), xs: [R(x1), R(x2)], above: [''], below: '' }) + dimText(n((x1 + x2) / 2), n(y + 26), text, 'middle');

export function figBoltedLid({ D, p, n: bolts, Fi }) {
  const [x, w, y] = [250, 110, 74]; const bolt = (X) => rect('fig-ink-fill', X - 4, y - 10, 8, 58) + rect('fig-ink-fill', X - 11, y - 14, 22, 10) + rect('fig-ink-fill', X - 11, y + 42, 22, 10);
  return svgFigure({ height: 268, label: `Tank with a flat lid. The seal is ${D} mm in diameter, ${bolts} bolts hold the lid, and the pressure inside is ${p} MPa. Each bolt is tightened to ${Fi} kN.`,
    body: rect('fig-member', x - w - 46, y, 2 * w + 92, 18) + [-1, 1].map((s) => rect('fig-member', s < 0 ? x - w - 46 : x + w, y + 20, 46, 18) + rect('fig-member', s < 0 ? x - w - 12 : x + w, y + 38, 12, 96) + bolt(x + s * (w + 30))).join('')
      + [-70, -24, 24, 70].map((d) => loadArrow(x + d, y + 76, x + d, y + 22)).join('') + inkText(x, y + 104, `${p} MPa`, 'middle') + dimText(x, 40, `${bolts} bolts, each ${Fi} kN`, 'middle') + span(y + 150, x - w, x + w, `seal ${D} mm`) });
}

export function figLeafSpring({ L, b, t, n: leaves, P }) {
  const [x, y, w] = [250, 128, 170]; const drop = (X, k) => y + k * 9 + 34 * (1 - ((X - x) / w) ** 2); const leaf = (k) => { const a = w * (1 - k / (leaves + 0.6)); return curve('fig-ink', many(24, (s) => [x - a + 2 * a * s, drop(x - a + 2 * a * s, k)])); };
  const low = drop(x, leaves - 1);
  return svgFigure({ height: R(low + 126), label: `Leaf spring with ${leaves} leaves of ${b} mm by ${t} mm. The longest leaf spans ${L} mm, and the axle presses with ${P} kN at the middle.`,
    body: [...Array(leaves)].map((_, k) => leaf(k)).join('') + [x - w, x + w].map((X) => circle('fig-member', X, y - 7, 6)).join('') + loadArrow(x, R(low + 74), x, R(low + 6)) + inkText(x + 16, n(low + 54), `${P} kN`) + dimText(x, 30, `${leaves} leaves, ${b} × ${t} mm`, 'middle') + dimensionLine({ y: 84, xs: [x - w, x + w], above: [''], below: '' }) + dimText(x, 74, `${L} mm`, 'middle') });
}

export function figRailBed({ P, I, k, s }) {
  const [y, g] = [100, 90]; const xs = [70, 160, 250, 340, 430];
  return svgFigure({ height: 256, label: `Rail on sleepers ${s} mm apart, on ballast. A wheel presses with ${P} kN above one sleeper. The bed stiffness is ${k} N per square millimeter.`,
    body: circle('fig-member', 250, y - 34, 32) + circle('fig-ink-fill', 250, y - 34, 4) + rect('fig-member', 30, y, 440, 12) + xs.map((X) => rect('fig-wall', X - 18, y + 13, 36, 16)).join('') + poly('fig-soil', [[20, y + 60], [40, y + 30], [460, y + 30], [480, y + 60]]) + loadArrow(250, 8, 250, y - 36) + inkText(292, 34, `${P} kN`) + dimText(40, y - 12, `rail: I = ${I} × 10⁶ mm⁴`) + dimText(470, y - 12, `k = ${k} N/mm²`, 'end') + span(y + 78, 250, 250 + g, `${s} mm`) });
}

export function figBrakedTruck({ m: mass, b, c, h }) {
  const k = 46; const [r, g] = [130, 206]; const f = r + b * k; const G = [r + c * k, g - h * k - 18];
  return svgFigure({ height: 300, label: `Truck of ${mass} t with axles ${m(b)} m apart. The center of gravity is ${m(c)} m in front of the rear axle and ${m(h)} m above the road.`,
    body: poly('fig-member', [[r - 50, 86], [f - 56, 86], [f - 56, 178], [r - 50, 178]]) + poly('fig-member', [[f - 46, 104], [f + 14, 104], [f + 36, 142], [f + 36, 178], [f - 46, 178]]) + [r, f].map((X) => circle('fig-wall', X, g - 22, 22) + circle('fig-ink-fill', X, g - 22, 4)).join('') + ground(40, 470, g) + circle('fig-ink-fill', G[0], G[1], 5) + inkText(n(G[0] + 10), n(G[1] - 8), `${mass} t`)
      + line('fig-guide', n(G[0]), n(G[1]), n(G[0]), g + 24) + line('fig-guide', 60, n(G[1]), n(G[0]), n(G[1])) + verticalDimension({ x: 60, ys: [R(G[1]), g], labels: [`${m(h)}`], side: 'left' }) + dimensionLine({ y: g + 28, xs: [r, R(G[0]), R(f)], above: ['', ''], below: '' }) + dimText(n((r + G[0]) / 2), g + 52, `${m(c)} m`, 'middle') + span(g + 60, r, f, `${m(b)} m`) });
}

export function figCastellated({ d, bf, tf, tw, a, e, M, V }) {
  const k = 150 / (d + a); const [x, y] = [40, 44]; const H = (d + a) * k; const c = y + H / 2; const A = a * k; const E = e * k; const s = A / Math.sqrt(3); const p = 2 * (E + s); const W = 390; const cnt = Math.floor((W - 20) / p); const x0 = x + (W - cnt * p) / 2 + E / 2; const t = Math.max(5, tf * k);
  const holes = [...Array(cnt)].map((_, i) => { const q = x0 + i * p; return poly('fig-hole', [[q, c], [q + s, c - A], [q + s + E, c - A], [q + 2 * s + E, c], [q + s + E, c + A], [q + s, c + A]]); }).join('');
  return svgFigure({ height: R(y + H + 104), label: `Beam with six-sided holes, made from an I-beam ${d} mm deep with a cut ${a} mm high. Between two holes the web is welded over ${e} mm. Flanges ${bf} by ${tf} mm, web ${tw} mm.`,
    body: rect('fig-member', x, y, W, n(H)) + holes + line('fig-ink', x, n(y + t), x + W, n(y + t)) + line('fig-ink', x, n(y + H - t), x + W, n(y + H - t)) + dimText(x, 28, `first depth ${d}, flanges ${bf} × ${tf}, web ${tw} mm`) + verticalDimension({ x: x + W + 16, ys: [R(c - A), R(c)], labels: [`${a}`] }) + dimensionLine({ y: R(y + H + 24), xs: [R(x0 + 2 * s + E), R(x0 + p)], above: [''], below: '' }) + dimText(n(x0 + p - E / 2), n(y + H + 50), `weld ${e} mm`, 'middle') + dimText(x + W, n(y + H + 82), `at a hole: ${M} kN·m, ${V} kN`, 'end') });
}

export function figCoupling({ ln, b, h, c, Vu }) {
  const k = Math.min(230 / ln, 170 / h); const [w, H] = [ln * k, h * k]; const [x, y] = [300 - w / 2, 50]; const C = c * k;
  return svgFigure({ height: R(y + H + 88), label: `Beam ${ln} mm long and ${h} mm deep between two walls, with two crossed groups of diagonal bars. At each wall the middle of a group is ${c} mm from the edge.`,
    body: rect('fig-wall', n(x - 80), 24, 80, n(H + 52)) + rect('fig-wall', n(x + w), 24, 80, n(H + 52)) + rect('fig-member', n(x), y, n(w), n(H)) + [1, -1].map((s) => { const dy = H / 2 - C; const e = 0.22 * w; const sl = (2 * dy) / w; return line('fig-line-moment', n(x - e), n(y + H / 2 + s * (dy + e * sl)), n(x + w + e), n(y + H / 2 - s * (dy + e * sl))); }).join('')
      + verticalDimension({ x: R(x + w + 100), ys: [y, R(y + H)], labels: [`${h}`] }) + line('fig-guide', n(x + w + 80), n(y + H), n(x + w + 104), n(y + H)) + span(y + H + 40, x, x + w, `${ln} mm`) + dimText(n(x - 90), n(y + C / 2 + 6), `${c} mm`, 'end') + line('fig-guide', n(x - 86), y, n(x), y) + line('fig-guide', n(x - 86), n(y + C), n(x), n(y + C)) + dimText(300, 34, `${b} mm wide`, 'middle') });
}

export function figHeadedAnchor({ hef, ca, fc }) {
  const k = 100 / hef; const [e, y] = [120, 100]; const x = e + ca * k; const r = 150;
  return svgFigure({ height: 288, label: `Headed bolt with an effective depth of ${hef} mm, ${ca} mm from the edge of a concrete foundation, pulled up. The cone of concrete reaches 1.5 times the depth from the bolt.`,
    body: poly('fig-member', [[e, y], [470, y], [470, 250], [e, 250]]) + line('fig-guide', n(x), y + 100, n(x + r), y) + line('fig-guide', n(x), y + 100, e, n(y + 100 - (x - e) / 1.5)) + rect('fig-ink-fill', n(x - 5), y - 18, 10, 118) + rect('fig-ink-fill', n(x - 13), y + 100, 26, 9) + loadArrow(R(x), y - 20, R(x), 14) + dimText(n(x + r), y - 12, 'cone', 'middle') + dimensionLine({ y: y - 36, xs: [e, R(x)], above: [''], below: '' }) + dimText(n(Math.min((e + x) / 2, x - 12)), y - 48, `${ca} mm`, x - e > 90 ? 'middle' : 'end') + verticalDimension({ x: 96, ys: [y, y + 100], labels: [`${hef}`], side: 'left' }) + dimText(456, 236, `f'c = ${fc} MPa`, 'end') });
}

export function figLiftedPile({ b, L, Pe }) {
  const [x, w, y] = [60, 380, 150]; const s = 0.207 * w;
  return svgFigure({ height: 268, label: `Square pile of ${b} mm, ${m(L)} m long, lifted level by two slings at 0.207 of its length from each end.`,
    body: rect('fig-member', x, y, w, 20) + [x + s, x + w - s].map((X) => line('fig-ink', n(X), y, n(X), 66) + circle('fig-ink-fill', X, y, 4)).join('') + rect('fig-wall', n(x + s - 14), 56, n(w - 2 * s + 28), 12) + loadArrow(250, 54, 250, 10) + dimText(250, y - 44, `${b} × ${b} mm`, 'middle') + dimText(250, y - 16, `prestress ${Pe} kN`, 'middle')
      + dimensionLine({ y: y + 42, xs: [x, R(x + s), R(x + w - s), x + w], above: ['', '', ''], below: '' }) + dimText(n(x + s / 2), y + 66, '0.207L', 'middle') + dimText(n(x + w - s / 2), y + 66, '0.207L', 'middle') + span(y + 78, x, x + w, `L = ${m(L)} m`) });
}
