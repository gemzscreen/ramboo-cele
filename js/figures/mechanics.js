// Exam figures: ladder, guyed mast, banked road, pretensioned beam, tensile tests of concrete and
// wind on a building. Givens only.
import { metres as m, sub, svgFigure, dimensionLine, verticalDimension, dimText, inkText, line, rect, ground, loadArrow } from './parts.js';

export function figLadder({ L, theta, W, P, s }) {
  const t = (theta * Math.PI) / 180; const k = 250; const y = 300; const wall = 400; const x = wall - k * Math.cos(t); const top = y - k * Math.sin(t);
  const at = (part) => [x + part * k * Math.cos(t), y - part * k * Math.sin(t)]; const [px, py] = at(s / L); const [gx, gy] = at(0.5);
  return svgFigure({ height: 366, label: `Ladder ${m(L)} m long at ${theta} degrees with the floor, against a smooth wall. The ladder weighs ${W} N, and a painter of ${P} N stands ${m(s)} m from its foot.`,
    body: ground(110, wall, y) + rect('fig-wall', wall, 30, 22, y - 30) + line('fig-bar', x, y, wall, top) + `<path class="fig-arc" d="M${x + 46},${y} A46,46 0 0 0 ${(x + 46 * Math.cos(t)).toFixed(1)},${(y - 46 * Math.sin(t)).toFixed(1)}"/>` + inkText(x - 14, y - 12, `${theta}°`, 'end')
      + `<circle class="fig-ink-fill" cx="${px}" cy="${py}" r="6"/>` + loadArrow(px, py - 62, px, py - 7, `${P} N`, px - 14, py - 38, 'end') + loadArrow(gx, gy + 3, gx, gy + 58, `${W} N`, gx + 14, gy + 52)
      + inkText(wall + 34, 60, 'smooth') + dimText(120, y + 44, `ladder ${m(L)} m, painter ${m(s)} m from the foot`) });
}

export function figGuyedMast({ F, h, a, b }) {
  // Oblique view: east to the right, north up and to the right.
  const P = (e, n, z) => [300 + e * 26 + n * 8, 292 - n * 9 - z * 15]; const foot = P(0, 0, 0); const top = P(0, 0, h); const A = P(-a, b, 0); const B = P(-a, -b, 0); const C = P(-a, 0, 0);
  const seg = (cls, p, q) => line(cls, p[0].toFixed(1), p[1].toFixed(1), q[0].toFixed(1), q[1].toFixed(1));
  return svgFigure({ height: 380, label: `Mast ${h} m high pulled at its top by ${F} kN to the east, held by two cables to anchors ${m(a)} m west of the foot, one ${m(b)} m to the north and one ${m(b)} m to the south.`,
    body: seg('fig-guide', foot, C) + seg('fig-guide', A, B) + seg('fig-ink', top, A) + seg('fig-ink', top, B) + seg('fig-bar', foot, top) + [A, B].map((p) => `<circle class="fig-ink-fill" cx="${p[0]}" cy="${p[1]}" r="5"/>`).join('') + `<circle class="fig-hole" cx="${foot[0]}" cy="${foot[1]}" r="6"/>`
      + loadArrow(top[0] + 4, top[1], top[0] + 84, top[1], `${F} kN`, top[0] + 94, top[1] + 6)
      + inkText(foot[0] + 16, (foot[1] + top[1]) / 2 + 30, `mast ${h} m`) + inkText(400, 330, `a = ${m(a)} m west`) + inkText(400, 360, `b = ${m(b)} m north, south`) + inkText(A[0] + 11, A[1] + 6, 'N') + inkText(B[0], B[1] + 26, 'S', 'middle') });
}

export function figBankedCurve({ R, v0, mu, v }) {
  const x = 110; const y = 236; const x2 = 500; const rise = 62; const ang = Math.atan(rise / (x2 - x)); const deg = (ang * 180) / Math.PI; const cx = 320; const cy = y - ((cx - x) / (x2 - x)) * rise;
  return svgFigure({ height: 296, label: `Section across a banked road on a curve of radius ${R} m, higher on the outside. No side friction is needed at ${v0} km/h. The friction coefficient is ${mu}, and a van moves at ${v} km/h.`,
    body: `<polygon class="fig-soil" points="${x},${y} ${x2},${y - rise} ${x2 + 60},${y - rise} ${x2 + 60},${y} "/>` + line('fig-ink', x, y, x2, y - rise) + line('fig-guide', x, y, x2 + 60, y) + `<path class="fig-arc" d="M${x + 120},${y} A120,120 0 0 0 ${(x + 120 * Math.cos(ang)).toFixed(1)},${(y - 120 * Math.sin(ang)).toFixed(1)}"/>` + inkText(x + 130, y - 5, 'θ')
      + `<g transform="translate(${cx} ${cy}) rotate(${-deg})">${rect('fig-member', -44, -78, 88, 62, 8)}${rect('fig-wall', -40, -20, 16, 20, 3)}${rect('fig-wall', 24, -20, 16, 20, 3)}</g>`
      + line('fig-dim', x - 70, y - 100, x + 30, y - 100) + `<polygon class="fig-ink-fill" points="${x - 82},${y - 100} ${x - 68},${y - 106} ${x - 68},${y - 94}"/>` + dimText(x - 70, y - 116, 'to the center') + inkText(28, y + 42, `R = ${R} m`) + inkText(190, y + 42, `no friction at ${v0} km/h`) + inkText(500, y + 42, `μ = ${mu}`) + inkText(28, 36, `van at ${v} km/h`) });
}

export function figPretensioned({ b, h, e, Aps, fpi }) {
  const k = 0.34; const x = 70; const y = 40; const w = b * k; const H = h * k; const mid = y + H / 2; const yt = mid + e * k;
  const dots = Array.from({ length: 5 }, (_, i) => `<circle class="fig-ink-fill" cx="${x + 20 + (i * (w - 40)) / 4}" cy="${yt}" r="4"/>`).join('');
  return svgFigure({ height: y + H + 60, label: `Rectangular beam section ${b} by ${h} mm with ${Aps} square millimeters of tendons ${e} mm below the centroid, stressed to ${fpi} MPa.`,
    body: rect('fig-member', x, y, w, H) + line('fig-guide', x - 16, mid, x + w + 80, mid) + dots + line('fig-guide', x + w, yt, x + w + 80, yt) + verticalDimension({ x: x + w + 64, ys: [mid, yt], labels: [`${e} mm`] }) + dimText(x + w + 88, mid - 8, 'centroid')
      + verticalDimension({ x: 50, ys: [y, y + H], labels: [''], side: 'left' }) + dimensionLine({ y: y + H + 20, xs: [x, x + w], above: [], below: `${b} mm` })
      + inkText(390, y + 24, `depth ${h} mm`) + inkText(390, y + 54, `${sub('A', 'ps')}= ${Aps} mm²`) + inkText(390, y + 84, `${fpi} MPa before transfer`) });
}

export function figConcreteTension({ b, L, P, D, H, Ps }) {
  const x1 = 60; const x2 = 330; const y = 110; const third = (x2 - x1) / 3; const cx = 510; const cy = 146;
  const pin = (x) => `<polygon class="fig-member" points="${x},${y + 70} ${x - 12},${y + 90} ${x + 12},${y + 90}"/>`;
  return svgFigure({ height: 276, label: `Two tests. A beam ${b} mm square on a span of ${L} mm is loaded at its third points with a total of ${P} kN. A cylinder ${D} mm in diameter and ${H} mm long, on its side, is pressed with ${Ps} kN.`,
    body: rect('fig-member', x1 - 24, y, x2 - x1 + 48, 70) + pin(x1) + pin(x2) + loadArrow(x1 + third, 58, x1 + third, y - 2, `${P / 2} kN`, x1 + third, 46, 'middle') + loadArrow(x1 + 2 * third, 58, x1 + 2 * third, y - 2, `${P / 2} kN`, x1 + 2 * third, 46, 'middle')
      + dimensionLine({ y: y + 112, xs: [x1, x1 + third, x1 + 2 * third, x2], above: [], below: `span ${L} mm, thirds` }) + inkText((x1 + x2) / 2, y + 42, `${b} × ${b} mm`, 'middle')
      + `<circle class="fig-member" cx="${cx}" cy="${cy}" r="56"/>` + loadArrow(cx, 40, cx, cy - 58, `${Ps} kN`, cx + 16, 58) + ground(cx - 60, cx + 60, cy + 56) + inkText(cx, cy + 6, `${D} mm`, 'middle') + dimText(cx, cy + 92, `${H} mm long`, 'middle') });
}

export function figWindOnWalls({ V, Kz, B, H }) {
  const x = 230; const y = 250; const w = 190; const top = 110;
  const arrows = [130, 165, 200, 235].map((py) => loadArrow(x - 78, py, x - 3, py)).join('') + [130, 165, 200, 235].map((py) => loadArrow(x + w + 3, py, x + w + 52, py)).join('');
  return svgFigure({ height: 300, label: `Closed rectangular building ${m(H)} m high with a wall ${m(B)} m wide facing a wind of ${V} km/h. Exposure coefficient ${Kz}.`,
    body: rect('fig-member', x, top, w, y - top) + arrows + ground(60, 600, y) + inkText(60, 40, `V = ${V} km/h`) + inkText(60, 70, `${sub('K', 'z')}= ${Kz}`) + verticalDimension({ x: x + w + 78, ys: [top, y], labels: [`${m(H)} m`] })
      + inkText(x + w / 2, 176, 'width', 'middle') + inkText(x + w / 2, 206, `${m(B)} m`, 'middle') + dimText(x - 14, y + 34, 'windward', 'end') + dimText(x + w + 14, y + 34, 'leeward') });
}
