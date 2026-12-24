// Exam figures: stone columns, hydraulic ram, well near a coast, wet front, wave in a canal, floating dock, pier with a bell, pressuremeter. Givens only.
import { metres as m, svgFigure, verticalDimension, dimensionLine, dimText, inkText, line, rect, ground, loadArrow } from './parts.js';

const n = (x) => x.toFixed(1);
const R = Math.round;
const poly = (cls, pts) => `<polygon class="${cls}" points="${pts.map((p) => p.map(n).join(',')).join(' ')}"/>`;
const circle = (cls, x, y, r) => `<circle class="${cls}" cx="${n(x)}" cy="${n(y)}" r="${n(r)}"/>`;
const curve = (cls, pts) => `<polyline class="${cls}" fill="none" points="${pts.map((p) => p.map(n).join(',')).join(' ')}"/>`;
const many = (k, f) => [...Array(k + 1)].map((_, i) => f(i / k));
const span = (y, x1, x2, text) => dimensionLine({ y: R(y), xs: [R(x1), R(x2)], above: [''], below: '' }) + dimText(n((x1 + x2) / 2), n(y + 26), text, 'middle');
const water = (y, x1, x2) => line('fig-line-shear', x1, y, x2, y);

export function figStoneColumns({ D, s, n: ratio, q }) {
  const k = 78 / s; const d = D * k; const [x, y] = [70, 74]; const cols = [0, 1, 2, 3].map((i) => 34 + i * 78); const [px, py] = [400, 80]; const h = 78 * 0.866;
  const dots = [0, 1, 2].flatMap((r) => [0, 1, 2].map((i) => [px + i * 78 + (r % 2 ? 39 : 0), py + r * h])).filter((p) => p[0] < 600);
  return svgFigure({ height: 294, label: `Section and plan of stone columns ${m(D)} m in diameter in soft clay, ${m(s)} m apart in a triangular pattern, under a load of ${q} kPa. The stress on a column is ${ratio} times the stress on the clay.`,
    body: poly('fig-soil', [[x - 40, y], [x + 262, y], [x + 262, y + 130], [x - 40, y + 130]]) + cols.map((c) => rect('fig-wall', n(x + c - 40 - d / 2 + 6), y, n(d), 130)).join('') + rect('fig-member', x - 40, y - 16, 302, 16) + [0, 1, 2, 3, 4].map((i) => loadArrow(x - 10 + i * 58, 20, x - 10 + i * 58, y - 18)).join('') + inkText(x + 236, 44, `${q} kPa`) + ground(x - 40, x + 262, y + 132) + span(y + 158, x, x + 78, `${m(s)} m`) + dimText(x + 262, y + 184, `diameter ${m(D)} m`, 'end')
      + dots.map((p) => circle('fig-wall', p[0], p[1], d / 2)).join('') + poly('fig-hole-open', [[px, py], [px + 78, py], [px + 39, py + h]]) + dimText(px + 78, 34, 'plan', 'middle') + dimText(px + 78, y + 184, `${m(s)} m between centers`, 'middle') });
}

export function figRamPump({ Q, h, H }) {
  const g = 230; const a = 46 + 40 * (h / 6); const top = 44;
  return svgFigure({ height: 280, label: `Hydraulic ram ${m(h)} m below the level of a stream that sends it ${Q} L/min. The ram lifts a part of the water to a tank ${H} m above it.`,
    body: poly('fig-soil', [[30, n(g - a) * 1], [130, g - a], [230, g], [470, g], [470, g + 20], [30, g + 20]]) + water(g - a - 12, 30, 120) + line('fig-ink', 116, n(g - a - 4), 250, g - 12) + rect('fig-member', 250, g - 30, 40, 30) + circle('fig-member', 270, g - 44, 14) + line('fig-ink', 290, g - 12, 400, g - 12) + line('fig-ink', 400, g - 12, 400, top + 26) + rect('fig-member', 366, top - 16, 68, 42) + water(top, 368, 432) + loadArrow(262, g + 2, 262, g + 34) + dimText(276, g + 34, 'runs off')
      + dimText(34, n(g - a - 26), `${Q} L/min`) + verticalDimension({ x: 330, ys: [R(g - a - 12), g - 30], labels: [`${m(h)} m`] }) + line('fig-guide', 120, n(g - a - 12), 334, n(g - a - 12)) + verticalDimension({ x: 470, ys: [top, g - 30], labels: [`${H} m`] }) + line('fig-guide', 432, top, 474, top) + line('fig-guide', 290, g - 30, 474, g - 30) });
}

export function figSaltWell({ h, rs, b }) {
  const sea = 96; const [x, w] = [60, 420]; const top = (t) => sea - 34 * Math.sin((Math.PI * t) / 2); const low = (t) => sea + 150 * Math.sin((Math.PI * t) / 2); const X = 330;
  const tw = top((X - x - 60) / (w - 60));
  return svgFigure({ height: 290, label: `Section of a coast. The water table at a well is ${m(h)} m above sea level. Fresh water floats on salt water with a density of ${rs} kg/m³. The well reaches ${b} m below sea level.`,
    body: poly('fig-soil', [[x + 40, sea + 10], [x + 100, sea - 60], [x + w, sea - 76], [x + w, sea + 170], [x, sea + 170], [x, sea + 40]]) + water(sea, 10, x + 48) + dimText(12, sea - 10, 'sea') + line('fig-guide', x + 48, sea, x + w, sea) + dimText(x + w + 8, sea + 6, 'sea level') + curve('fig-ink-line', many(30, (t) => [x + 60 + (w - 60) * t, top(t)])) + curve('fig-ink-line', many(30, (t) => [x + 60 + (w - 60) * t, low(t)])) + rect('fig-hole', X - 6, sea - 84, 12, 164)
      + dimText(X + 20, sea + 60, 'fresh water') + dimText(x + 20, sea + 154, `salt water, ${rs} kg/m³`) + verticalDimension({ x: X - 26, ys: [R(tw), sea], labels: [`${m(h)} m`], side: 'left' }) + verticalDimension({ x: X - 26, ys: [sea, sea + 80], labels: [`${b} m`], side: 'left' }) });
}

export function figWetFront({ K, p, d, L }) {
  const k = 110 / L; const [x, y] = [110, 74]; const f = y + 110;
  return svgFigure({ height: 270, label: `Rain soaks into dry soil. The wet front is ${L} mm deep. The permeability of the wet soil is ${K} mm/h and the suction head at the front is ${p} mm.`,
    body: poly('fig-soil', [[x, y], [x + 230, y], [x + 230, y + 170], [x, y + 170]]) + poly('fig-wall', [[x, y], [x + 230, y], [x + 230, f], [x, f]]) + [0, 1, 2, 3, 4].map((i) => loadArrow(x + 25 + i * 45, 22, x + 25 + i * 45, y - 4)).join('') + inkText(x + 115, y + 60, `wet, ${K} mm/h`, 'middle') + dimText(x + 115, f + 36, 'dry', 'middle') + dimText(x + 250, f + 6, `suction ${p} mm`) + dimText(x + 250, 48, 'rain') + dimText(x + 250, f + 34, `${d} of the volume fills`) + verticalDimension({ x: x - 18, ys: [y, R(y + L * k)], labels: [`${L} mm`], side: 'left' }) });
}

export function figCanalSurge({ y1, V1, y2, L }) {
  const k = 90 / y2; const g = 190; const [a, b] = [g - y1 * k, g - y2 * k]; const X = 270;
  return svgFigure({ height: 268, label: `A wave runs up a canal. Before it the water is ${m(y1)} m deep and flows at ${V1} m/s, behind it the water is ${m(y2)} m deep. A bridge is ${m(L)} km above the gate.`,
    body: poly('fig-wall', [[40, a], [X, a], [X + 14, b], [450, b], [450, g], [40, g]]) + ground(30, 480, g) + line('fig-ink', 450, 60, 450, g - 26) + dimText(450, 50, 'gate', 'middle') + loadArrow(100, R((a + g) / 2), 170, R((a + g) / 2)) + inkText(180, n((a + g) / 2 + 6), `${V1} m/s`) + loadArrow(X + 40, R(b - 16), X - 30, R(b - 16)) + dimText(X + 50, n(b - 12), 'wave') + verticalDimension({ x: 26, ys: [R(a), g], labels: [`${m(y1)} m`], side: 'right' }).replace('x="37"', 'x="46"') + verticalDimension({ x: 466, ys: [R(b), g], labels: [`${m(y2)} m`] }) + rect('fig-member', 60, 74, 60, 12) + line('fig-ink', 90, 86, 90, n(a)) + dimText(60, 64, 'bridge') + span(g + 34, 90, 450, `${m(L)} km`) });
}

export function figFloatingDock({ B, H, f, Md, Ms }) {
  const k = 250 / B; const [x, w, y, h] = [110, 250, 150, Math.max(46, H * k)]; const sea = y + Math.max(10, f * k);
  return svgFigure({ height: R(y + h + 74), label: `Cross section of a floating dock ${B} m wide with a hull ${m(H)} m high. The deck is ${m(f)} m above the sea and carries a ship of ${Ms} t. The dock has a mass of ${Md} t.`,
    body: rect('fig-member', x, y, w, n(h)) + rect('fig-member', x, y - 100, 16, 100) + rect('fig-member', x + w - 16, y - 100, 16, 100) + poly('fig-wall', [[x + 60, y - 84], [x + w - 60, y - 84], [x + w - 72, y - 20], [x + w / 2 + 14, y - 6], [x + w / 2 - 14, y - 6], [x + 72, y - 20]]) + rect('fig-ink-fill', x + w / 2 - 14, y - 6, 28, 6) + inkText(x + w / 2, y - 44, `ship ${Ms} t`, 'middle') + inkText(x + w / 2, n(y + h / 2 + 8), `dock ${Md} t`, 'middle') + water(n(sea), 30, x) + water(n(sea), x + w, 440) + dimText(32, n(sea - 8), 'sea')
      + verticalDimension({ x: x + w + 90, ys: [y, R(y + h)], labels: [`${m(H)} m`] }) + line('fig-guide', x + w, y, x + w + 94, y) + line('fig-guide', x + w, n(y + h), x + w + 94, n(y + h)) + dimText(x + w + 16, y - 10, `deck ${m(f)} m up`) + span(y + h + 26, x, x + w, `${B} m`) });
}

export function figBelledPier({ Ds, Db, L, hb, cs, cb }) {
  const k = 190 / L; const [x, y] = [230, 46]; const a = Math.max(13, (Ds * k) / 2); const b = a * (Db / Ds); const e = y + 190; const t = e - hb * k;
  return svgFigure({ height: 316, label: `Drilled pier ${m(L)} m long with a shaft of ${m(Ds)} m and a bell of ${m(Db)} m, ${m(hb)} m high, in clay with ${cs} kPa along the shaft and ${cb} kPa under the bell.`,
    body: poly('fig-soil', [[98, y], [420, y], [420, e + 30], [98, e + 30]]) + ground(98, 420, y) + poly('fig-member', [[x - a, y - 6], [x + a, y - 6], [x + a, t], [x + b, e - 4], [x + b, e], [x - b, e], [x - b, e - 4], [x - a, t]]) + loadArrow(x, 4, x, y - 8) + dimText(n(x + a + 14), 24, `shaft ${m(Ds)} m`) + dimText(290, y + 80, `clay ${cs} kPa`) + dimText(n(x + b + 14), n(e + 20), `clay ${cb} kPa`) + verticalDimension({ x: 84, ys: [y, e], labels: [`${m(L)} m`], side: 'left' }) + verticalDimension({ x: 434, ys: [R(t), e], labels: [`${m(hb)} m`] }) + line('fig-guide', n(x + a), n(t), 438, n(t)) + line('fig-guide', n(x + b), e, 438, e) + span(e + 44, x - b, x + b, `bell ${m(Db)} m`) });
}

export function figPressureProbe({ V1, V2, p1, p2, pl, z, zw }) {
  const [x, y] = [80, 40]; const D = 170; const yw = y + (zw / z) * D; const [ox, oy, W, H] = [270, 226, 210, 180]; const Y = (p) => oy - (p / (1.08 * pl)) * H; const X = (v) => ox + (v / (V2 * 2.6)) * W; const t = many(20, (s) => { const p = p2 + (pl - p2) * s; return [X(V2 + (V2 - V1) * ((p - p2) / (p2 - p1)) + V2 * 0.9 * s ** 5), Y(p)]; });
  return svgFigure({ height: 290, label: `Pressuremeter cell ${m(z)} m deep in a bore hole with the water table at ${m(zw)} m, and its curve: straight from ${V1} cm³ at ${p1} kPa to ${V2} cm³ at ${p2} kPa, with a limit pressure of ${pl} kPa.`,
    body: poly('fig-soil', [[20, y], [140, y], [140, y + 216], [20, y + 216]]) + rect('fig-hole', x - 9, y, 18, 204) + ground(20, 140, y) + rect('fig-wall', x - 13, y + D - 26, 26, 52, 8) + line('fig-ink', x, 18, x, y + D - 26) + line('fig-guide', 20, n(yw), 140, n(yw)) + dimText(96, n(yw - 6), 'water') + verticalDimension({ x: 152, ys: [y, y + D], labels: [`${m(z)} m`] })
      + line('fig-ink', ox, oy, ox + W + 10, oy) + line('fig-ink', ox, oy, ox, oy - H - 6) + curve('fig-line-moment', [[ox, Y(0)], [X(V1 * 0.8), Y(p1 * 0.55)], [X(V1), Y(p1)], [X(V2), Y(p2)], ...t]) + line('fig-guide', ox, n(Y(pl)), ox + W, n(Y(pl))) + circle('fig-ink-fill', X(V1), Y(p1), 4) + circle('fig-ink-fill', X(V2), Y(p2), 4) + dimText(ox + 8, n(Y(pl) - 8), `limit ${pl} kPa`) + dimText(n(X(V1) + 14), n(Y(p1) + 14), `${V1} cm³, ${p1} kPa`) + dimText(n(X(V2) + 14), n(Y(p2) + 14), `${V2} cm³, ${p2} kPa`) + dimText(ox + W / 2, oy + 28, 'water pushed in', 'middle') });
}
