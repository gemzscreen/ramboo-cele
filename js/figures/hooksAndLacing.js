// Exam figures: curved bar, coil spring, beam with elastic connections, bucket on a drum, flat plate, lacing, drift of a storey, end of a post-tensioned beam. Givens only.
import { metres as m, svgFigure, verticalDimension, dimensionLine, dimText, inkText, line, rect, ground, loadArrow } from './parts.js';

const n = (x) => x.toFixed(1);
const R = Math.round;
const poly = (cls, pts) => `<polygon class="${cls}" points="${pts.map((p) => p.map(n).join(',')).join(' ')}"/>`;
const circle = (cls, x, y, r) => `<circle class="${cls}" cx="${n(x)}" cy="${n(y)}" r="${n(r)}"/>`;
const curve = (cls, pts) => `<polyline class="${cls}" fill="none" points="${pts.map((p) => p.map(n).join(',')).join(' ')}"/>`;
const many = (k, f) => [...Array(k + 1)].map((_, i) => f(i / k));
const span = (y, x1, x2, text) => dimensionLine({ y: R(y), xs: [R(x1), R(x2)], above: [''], below: '' }) + dimText(n((x1 + x2) / 2), n(y + 26), text, 'middle');

export function figCurvedBar({ b, h, ri, P }) {
  const k = 100 / (ri + h); const [x, y] = [172, 156]; const arc = (r) => many(40, (t) => [x + r * k * Math.sin(Math.PI * t), y - r * k * Math.cos(Math.PI * t)]); const o = x + (ri + h) * k; const mid = (ri + h / 2) * k; const s = 84 / h;
  return svgFigure({ height: 316, label: `Half ring with an inside radius of ${ri} mm, pulled open by ${P} kN along the line through its center of curvature. The section is ${b} mm wide and ${h} mm deep.`,
    body: poly('fig-member', [...arc(ri + h), ...arc(ri).reverse()]) + loadArrow(x, n(y - mid), x, n(y - mid - 66)) + loadArrow(x, n(y + mid), x, n(y + mid + 66)) + inkText(x - 14, n(y - mid - 36), `${P} kN`, 'end') + inkText(x - 14, n(y + mid + 50), `${P} kN`, 'end') + circle('fig-ink-fill', x, y, 4) + line('fig-guide', x, y, n(o + 16), y) + dimText(x - 12, y + 6, `radius ${ri} mm`, 'end')
      + rect('fig-member', 370, 114, n(h * s), n(b * s)) + dimText(n(370 + (h * s) / 2), 96, 'section', 'middle') + dimText(362, n(120 + (b * s) / 2), 'inside', 'end') + span(114 + b * s + 18, 370, 370 + h * s, `${h} mm`) + verticalDimension({ x: R(370 + h * s + 16), ys: [114, R(114 + b * s)], labels: [`${b}`] }) });
}

export function figCoilSpring({ D, d, n: coils, P }) {
  const [x, y, w] = [210, 84, 60]; const s = 150 / coils; const turns = [...Array(coils)].map((_, i) => line('fig-ink', x - w, n(y + s * i), x + w, n(y + s * (i + 0.5))) + line('fig-thin', x + w, n(y + s * (i + 0.5)), x - w, n(y + s * (i + 1)))).join('');
  return svgFigure({ height: 306, label: `Coil spring with a mean diameter of ${D} mm, a wire of ${d} mm and ${coils} working coils, under a load of ${P} N.`,
    body: rect('fig-member', x - 90, y - 16, 180, 14) + turns + rect('fig-member', x - 90, y + 152, 180, 12) + ground(x - 110, x + 110, y + 164) + loadArrow(x, 16, x, y - 18) + inkText(x + 14, 40, `${P} N`) + dimText(x + 112, y + 60, `wire ${d} mm`) + dimText(x + 112, y + 88, `${coils} working coils`) + span(y + 188, x - w, x + w, `${D} mm`) });
}

export function figSemiRigid({ L, w, I, k }) {
  const [a, b, y] = [90, 430, 110]; const spring = (x, s) => curve('fig-ink', many(30, (t) => [x + s * 9 * t * Math.cos(4 * Math.PI * t), y + 9 * t * Math.sin(4 * Math.PI * t)])) + circle('fig-member', x, y, 11);
  return svgFigure({ height: 232, label: `Beam of ${m(L)} m between two stiff columns, with ${w} kN/m on it. Each end is held by a connection that turns, with a stiffness of ${k} MN·m per radian.`,
    body: rect('fig-wall', a - 32, 40, 22, 140) + rect('fig-wall', b + 10, 40, 22, 140) + line('fig-ink', a + 8, 72, b - 8, 72) + many(10, (t) => loadArrow(R(a + 8 + (b - a - 16) * t), 72, R(a + 8 + (b - a - 16) * t), y - 7)).join('') + inkText((a + b) / 2, 54, `${w} kN/m`, 'middle') + rect('fig-member', a + 10, y - 6, b - a - 20, 12) + spring(a, 1) + spring(b, -1) + dimText((a + b) / 2, y + 34, `I = ${I} × 10⁶ mm⁴`, 'middle') + dimText(a + 6, y + 60, `${k} MN·m/rad`) + dimText(b - 6, y + 60, 'the same', 'end') + span(196, a, b, `${m(L)} m`) });
}

export function figDrumDrop({ m: mass, M, h }) {
  const [x, y, r] = [210, 70, 44]; const X = x + r;
  return svgFigure({ height: 306, label: `Bucket of ${mass} kg on a rope that unwinds from a drum of ${M} kg. The bucket falls ${h} m.`,
    body: rect('fig-member', x - 12, 8, 24, 62) + ground(x - 40, x + 40, 8) + circle('fig-member', x, y, r) + circle('fig-ink-fill', x, y, 5) + line('fig-ink', X, y, X, 150) + poly('fig-member', [[X - 26, 150], [X + 26, 150], [X + 20, 186], [X - 20, 186]]) + poly('fig-guide-box', [[X - 26, 246], [X + 26, 246], [X + 20, 282], [X - 20, 282]]).replace('fig-guide-box', 'fig-soil') + dimText(x - r - 12, y + 6, `drum ${M} kg`, 'end') + inkText(X - 38, 174, `${mass} kg`, 'end') + verticalDimension({ x: X + 50, ys: [186, 282], labels: [`${h} m`] }) });
}

export function figFlatPlate({ l1, l2, c }) {
  const k = 150 / Math.max(l1, l2); const [x, y] = [150, 50]; const [a, b] = [l1 * k, l2 * k]; const s = Math.max(9, (c / 1000) * k); const xs = [x, x + a]; const ys = [y, y + b];
  return svgFigure({ height: R(y + b + 86), label: `Plan of a flat plate. The interior panel measures ${m(l1)} m by ${m(l2)} m between the centers of square columns of ${c} mm. The moments act along the ${m(l1)} m span.`,
    body: rect('fig-member', n(x - 70), n(y - 30), n(a + 140), n(b + 60)) + xs.map((X) => line('fig-guide', n(X), y - 30, n(X), n(y + b + 30))).join('') + ys.map((Y) => line('fig-guide', x - 70, n(Y), n(x + a + 70), n(Y))).join('') + xs.flatMap((X) => ys.map((Y) => rect('fig-ink-fill', n(X - s / 2), n(Y - s / 2), n(s), n(s)))).join('') + loadArrow(R(x + a / 2), R(y + b / 2), R(x + a / 2 + 50), R(y + b / 2)) + loadArrow(R(x + a / 2), R(y + b / 2), R(x + a / 2 - 50), R(y + b / 2)) + dimText(n(x + a / 2), n(y + b / 2 - 14), 'moments', 'middle') + dimText(n(x + a + 84), y - 12, `columns ${c} mm`) + verticalDimension({ x: R(x + a + 90), ys: [y, R(y + b)], labels: [`${m(l2)} m`] }) + span(y + b + 46, x, x + a, `${m(l1)} m`) });
}

export function figLacing({ a, w, t, q }) {
  const [x, y, W, H] = [150, 24, 110, 220]; const s = W / Math.tan((q * Math.PI) / 180); const k = Math.floor((H - 12) / s); const y0 = y + (H - k * s) / 2; const p = [...Array(k + 1)].map((_, i) => [x + (i % 2 ? W : 0), y0 + i * s]);
  return svgFigure({ height: 308, label: `Side of a column of two channels, laced with flat bars ${w} mm by ${t} mm at ${q} degrees to its axis. The bolt lines are ${a} mm apart.`,
    body: [x - 14, x + W - 14].map((X) => rect('fig-member', X, y, 28, H)).join('') + p.slice(1).map((e, i) => line('fig-ink', n(p[i][0]), n(p[i][1]), n(e[0]), n(e[1]))).join('') + p.map((e) => circle('fig-ink-fill', e[0], e[1], 5)).join('') + dimText(x + W + 34, 90, `bars ${w} × ${t} mm`) + dimText(x + W + 34, 118, `at ${q}° to the axis`) + dimText(x + W + 34, 146, 'lacing on two faces') + span(262, x, x + W, `${a} mm`) });
}

export function figStoreyDrift({ P, V, h, ds }) {
  const [a, b, t, g] = [130, 330, 100, 236]; const s = 34;
  return svgFigure({ height: 266, label: `Storey ${m(h)} m high that sways by ${ds} mm under a shear of ${V} kN. The floors above bring down ${P} kN.`,
    body: [a, b].map((x) => line('fig-guide', x, g, x, t) + line('fig-ink', x, g, x + s, t)).join('') + rect('fig-member', a + s - 14, t - 12, b - a + 28, 12) + ground(a - 40, b + 40, g) + loadArrow(R((a + b) / 2 + s), 24, R((a + b) / 2 + s), t - 14) + inkText((a + b) / 2 + s + 14, 48, `${P} kN`) + loadArrow(a - 54, t - 6, a + s - 18, t - 6) + inkText(a - 54, t - 20, `${V} kN`) + dimText(b + s + 30, t + 16, `sway ${ds} mm`) + verticalDimension({ x: a - 40, ys: [t, g], labels: [`${m(h)} m`], side: 'left' }) });
}

export function figBurst({ Pj, H, ha, e }) {
  const k = 170 / H; const [x, y] = [190, 24]; const c = y + 85; const p = c + e * k; const hh = (ha * k) / 2;
  return svgFigure({ height: 250, label: `End of a beam ${H} mm deep. A tendon with a force of ${Pj} kN is anchored with a plate ${ha} mm high, ${e} mm below the centroid.`,
    body: rect('fig-member', x, y, 230, 170) + line('fig-guide', x - 20, c, x + 230, c) + rect('fig-ink-fill', x - 10, n(p - hh), 10, n(2 * hh)) + line('fig-guide', x, n(p), x + 230, n(p)) + loadArrow(x - 90, R(p), x - 12, R(p)) + inkText(x - 24, n(p - 12), `${Pj} kN`, 'end') + dimText(x - 20, n(p + hh + 24), `plate ${ha} mm high`, 'end') + dimText(x + 218, c - 10, 'centroid', 'end') + dimText(x + 218, n(p + 20), `${e} mm below`, 'end') + verticalDimension({ x: x + 250, ys: [y, y + 170], labels: [`${H}`] }) });
}
