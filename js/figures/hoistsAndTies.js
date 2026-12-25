// Exam figures: chain hoist, bar with a hole, joint of three members, column with two eccentricities, prestressed tie, base plate with a moment, footing pushed sideways, cylinder in a press. Givens only.
import { svgFigure, dimText, inkText, line, rect, verticalDimension, dimensionLine, ground, loadArrow, metres as m } from './parts.js';

const n = (x) => Number(x.toFixed(1));
const circle = (cls, x, y, r) => `<circle class="${cls}" cx="${n(x)}" cy="${n(y)}" r="${n(r)}"/>`;
const poly = (cls, list) => `<polygon class="${cls}" points="${list.map(([x, y]) => `${n(x)},${n(y)}`).join(' ')}"/>`;
const span = (y, x1, x2, text) => dimensionLine({ y, xs: [n(x1), n(x2)], above: [''], below: '' }) + dimText(n((x1 + x2) / 2), y + 24, text, 'middle');
// An arc with an arrowhead at its end, for a moment. Angles in degrees, from the right and counterclockwise.
const turn = (x, y, r, a1, a2) => { const at = (a) => [x + r * Math.cos((a * Math.PI) / 180), y - r * Math.sin((a * Math.PI) / 180)]; const list = [...Array(25)].map((_, i) => at(a1 + ((a2 - a1) * i) / 24)); const [ex, ey] = at(a2); const s = Math.sign(a2 - a1); const q = (a2 * Math.PI) / 180; const [ux, uy] = [-Math.sin(q) * s, -Math.cos(q) * s]; return `<g class="fig-load-arc"><polyline fill="none" points="${list.map(([a, b]) => `${n(a)},${n(b)}`).join(' ')}"/></g><g class="fig-load">${poly('', [[ex + 13 * ux, ey + 13 * uy], [ex - 6 * uy, ey + 6 * ux], [ex + 6 * uy, ey - 6 * ux]]).replace(' class=""', '')}</g>`; };

export function figChainHoist({ R, r, W, h }) {
  const [x, y] = [270, 96]; const k = 62 / R; const big = 62; const small = r * k; const rp = (big + small) / 2; const px = x + (small - big) / 2; const py = 236;
  return svgFigure({ height: 380, label: `Chain hoist with two wheels of ${R} mm and ${r} mm in radius on one axle. A loose pulley in the chain carries ${W} t, which is to be lifted by ${m(h)} m.`,
    body: rect('fig-wall', 180, 8, 180, 12) + line('fig-ink', x, 20, x, y) + circle('fig-member', x, y, big) + circle('fig-wall', x, y, small) + circle('fig-ink-fill', x, y, 5)
      + line('fig-ink', x - big, y, x - big, py) + line('fig-ink', n(x + small), y, n(x + small), py) + circle('fig-member', px, py, rp) + circle('fig-ink-fill', px, py, 4) + line('fig-ink', n(px), py, n(px), py + 78) + rect('fig-wall', n(px - 36), py + 78, 72, 34) + inkText(n(px), py + 101, `${W} t`, 'middle')
      + line('fig-ink', x + big, y, x + big, 268) + line('fig-guide', n(x - small), y, n(x - small), 364) + line('fig-guide', n(x - small), 364, x + big, 364) + line('fig-guide', x + big, 272, x + big, 364) + dimText(x + big + 14, 356, 'loose chain') + loadArrow(x + big, 210, x + big, 272) + dimText(x + big + 14, 262, 'pull')
      + dimText(x + 84, y - 30, `${R} mm radius`) + dimText(x + 84, y - 4, `${r} mm radius`) + line('fig-guide', x + 40, y - 40, x + 80, y - 36) + line('fig-guide', x + 20, y - 8, x + 80, y - 10) + dimText(60, py + 6, `lift ${m(h)} m`) });
}

export function figHoleStress({ b, d, t }) {
  const k = 130 / Math.max(b, 120); const H = b * k; const y = 96; const [x1, x2] = [130, 430];
  return svgFigure({ height: 216, label: `Flat steel bar ${b} mm wide and ${t} mm thick with a round hole of ${d} mm in its middle, pulled at both ends.`,
    body: rect('fig-member', x1, n(y - H / 2), x2 - x1, n(H)) + circle('fig-hole-open', 280, y, (d * k) / 2) + line('fig-guide', x1, y, x2, y) + loadArrow(x1 - 4, y, x1 - 64, y) + loadArrow(x2 + 4, y, x2 + 64, y) + inkText(x1 - 36, y - 14, 'P', 'middle') + inkText(x2 + 36, y - 14, 'P', 'middle')
      + verticalDimension({ x: 392, ys: [n(y - H / 2), n(y + H / 2)], labels: [''] }) + dimText(384, n(y - 14), `${b} mm`, 'end') + dimText(280, n(y + H / 2 + 26), `hole ${d} mm, thickness ${t} mm`, 'middle') });
}

export function figJointShare({ a, c, h, n: q, M }) {
  const k = Math.min(30, 380 / (a + c)); const x = 96 + a * k; const [xa, xc] = [96, x + c * k]; const y = 90; const yd = y + Math.min(150, h * 32);
  return svgFigure({ height: 330, label: `Joint B of two beams and a column. Beam AB of ${m(a)} m is fixed at A, beam BC of ${m(c)} m rests on a pin at C, and column BD of ${m(h)} m is fixed at D. A moment of ${M} kN·m acts at B.`,
    body: rect('fig-wall', xa - 14, y - 30, 14, 60) + line('fig-line-ink', xa, y, n(xc), y) + line('fig-line-ink', n(x), y, n(x), yd) + poly('fig-wall', [[xc, y + 3], [xc - 12, y + 22], [xc + 12, y + 22]]) + ground(Math.round(xc - 24), Math.round(xc + 24), y + 22) + rect('fig-wall', n(x - 30), yd, 60, 12) + circle('fig-ink-fill', x, y, 5)
      + turn(x, y, 32, 160, 20) + inkText(n(x), y - 46, `${M} kN·m`, 'middle') + inkText(xa + 8, y - 12, 'A') + inkText(n(xc + 6), y - 12, 'C') + inkText(n(x + 12), y + 26, 'B') + inkText(n(x + 38), yd + 12, 'D')
      + verticalDimension({ x: n(x - 24), ys: [y, yd], labels: [`${m(h)} m`], side: 'left' }) + dimText(n(x + 14), n((y + yd) / 2 + 16), q === 1 ? 'EI' : `${q} EI`) + dimText(n((xa + x) / 2), y - 12, 'EI', 'middle') + dimText(n((x + xc) / 2 + 8), y - 12, 'EI', 'middle') + dimensionLine({ y: 284, xs: [xa, n(x), n(xc)], above: ['', ''], below: '' }) + dimText(n((xa + x) / 2), 310, `${m(a)} m`, 'middle') + dimText(n((x + xc) / 2), 310, `${m(c)} m`, 'middle') });
}

export function figBiaxial({ b, S }) {
  const [x, y, s] = [290, 126, 164]; const at = (i) => -s / 2 + 22 + ((s - 44) * i) / 2; const bars = [0, 1, 2].flatMap((i) => [0, 1, 2].filter((j) => i !== 1 || j !== 1).map((j) => circle('fig-ink-fill', x + at(i), y + at(j), 7))).join('');
  return svgFigure({ height: 268, label: `Square column section of ${b} mm by ${b} mm with ${S} square millimeters of steel around its sides. The load P acts away from both axes.`,
    body: rect('fig-member', x - s / 2, y - s / 2, s, s) + rect('fig-thin', x - s / 2 + 12, y - s / 2 + 12, s - 24, s - 24).replace('<rect ', '<rect fill="none" ') + bars + line('fig-guide', x - 120, y, x + 120, y) + line('fig-guide', x, y - 104, x, y + 104) + dimText(x + 126, y + 6, 'x') + dimText(x + 8, 20, 'y')
      + line('fig-dim', x, y - 30, x + 40, y - 30) + line('fig-dim', x + 40, y, x + 40, y - 30) + circle('fig-hole', x + 40, y - 30, 7) + inkText(x + 52, y - 26, 'P') + dimText(40, y - 8, `${S} mm²`) + dimText(40, y + 16, 'of steel') + span(y + s / 2 + 20, x - s / 2, x + s / 2, `${b} mm by ${b} mm`) });
}

export function figPrestressedTie({ n: q, a, N }) {
  const [x1, x2, y] = [120, 390, 84]; const H = 34 + a / 12; const c = 500;
  return svgFigure({ height: 204, label: `Square concrete tie of ${a} mm by ${a} mm with ${q} strands along its axis, pulled at both ends with ${N} kN.`,
    body: rect('fig-member', x1, n(y - H / 2), x2 - x1, n(H)) + [-1, 0, 1].map((i) => line('fig-tendon', x1 - 8, y + i * 7, x2 + 8, y + i * 7)).join('') + rect('fig-wall', x1 - 6, n(y - H / 2 - 4), 6, n(H + 8)) + rect('fig-wall', x2, n(y - H / 2 - 4), 6, n(H + 8)) + loadArrow(x1 - 12, y, x1 - 68, y) + loadArrow(x2 + 12, y, x2 + 60, y) + inkText(x1 - 54, y - 16, `${N} kN`, 'middle')
      + rect('fig-member', n(c - H / 2), n(y - H / 2), n(H), n(H)) + [...Array(q)].map((_, i) => { const w = q > 9 ? 4 : 3; const rows = Math.ceil(q / w); const row = Math.floor(i / w); const here = Math.min(w, q - row * w); return circle('fig-ink-fill', c + ((i % w) - (here - 1) / 2) * 9, y + (row - (rows - 1) / 2) * 9, 2.6); }).join('') + dimText(c, n(y + H / 2 + 28), `${a} × ${a} mm`, 'middle') + dimText((x1 + x2) / 2, n(y + H / 2 + 28), `${q} strands, 140 mm² each`, 'middle') });
}

export function figBaseMoment({ P, M, N, B }) {
  const k = 0.5; const x = 290; const [x1, x2] = [x - (N * k) / 2, x + (N * k) / 2]; const y = 190; const bolt = x1 + 50 * k;
  return svgFigure({ height: 336, label: `Side view of a column on a base plate ${N} mm long and ${B} mm wide, with a load of ${P} kN and a moment of ${M} kN·m. The anchor bolts on the left stand 50 mm from the edge.`,
    body: rect('fig-soil', n(x1 - 46), y + 12, n(x2 - x1 + 92), 74) + rect('fig-member', n(x1), y, n(x2 - x1), 12) + rect('fig-member', x - 34, 74, 68, y - 74) + line('fig-thin', x - 26, 74, x - 26, y) + line('fig-thin', x + 26, 74, x + 26, y) + [bolt, x2 - 50 * k].map((b) => line('fig-line-ink', n(b), y - 14, n(b), y + 66) + rect('fig-wall', n(b - 8), y - 9, 16, 9)).join('')
      + loadArrow(x, 18, x, 72) + inkText(x - 12, 40, `${P} kN`, 'end') + turn(x, 100, 54, 150, 30) + inkText(x + 62, 62, `${M} kN·m`) + dimensionLine({ y: y + 106, xs: [n(x1), n(bolt)], above: [''], below: '' }) + dimText(n(x1 - 8), y + 112, '50 mm', 'end') + line('fig-guide', n(x1), y + 14, n(x1), y + 112) + span(y + 106, bolt, x2, `plate ${N} mm long, ${B} mm wide`) });
}

export function figSidePush({ P, H, B, D }) {
  const k = 62; const x = 280; const w = (B * k) / 2; const g = 116; const f = g + D * k; const t = 26;
  return svgFigure({ height: 300, label: `Footing ${m(B)} m wide with its bottom ${m(D)} m below the ground. At ground level it gets a load of ${P} kN and a horizontal push of ${H} kN.`,
    body: rect('fig-soil', 60, g, 396, n(f - g + 30)) + line('fig-ink', 60, g, 456, g) + rect('fig-member', n(x - w), n(f - t), n(2 * w), t) + rect('fig-member', x - 18, g, 36, n(f - t - g)) + loadArrow(x, 40, x, g - 2) + inkText(x + 12, 58, `${P} kN`) + loadArrow(x - 84, g - 8, x - 20, g - 8) + inkText(x - 92, g - 14, `${H} kN`, 'end')
      + verticalDimension({ x: 476, ys: [g, n(f)], labels: [`${m(D)} m`] }) + span(n(f + 44), x - w, x + w, `${m(B)} m`) });
}

export function figCylinderLoading({ D, C }) {
  const w = D * 0.5; const h = 2 * w; const x = 250; const b = 214;
  return svgFigure({ height: 266, label: `Concrete cylinder ${D} mm in diameter and ${2 * D} mm high between the plates of a press that can give ${C} kN.`,
    body: rect('fig-wall', x - 80, b, 160, 14) + rect('fig-wall', x - 80, n(b - h - 14), 160, 14) + rect('fig-member', n(x - w / 2), n(b - h), n(w), n(h)) + loadArrow(x, n(b - h - 52), x, n(b - h - 16)) + dimText(x + 100, n(b - h - 20), `press: up to ${C} kN`) + verticalDimension({ x: n(x + w / 2 + 20), ys: [n(b - h), b], labels: [`${2 * D} mm`] }) + dimText(x, b + 38, `${D} mm in diameter`, 'middle') });
}
