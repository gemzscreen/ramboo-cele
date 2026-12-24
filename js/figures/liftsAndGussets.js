// Exam figures: forklift with a load, punch through a plate, tied arch, stem of a retaining wall, gusset plate, tendon between anchors, tank bolted to a roof, cylinder with a strain gauge. Givens only.
import { metres as m, svgFigure, verticalDimension, dimensionLine, dimText, inkText, line, rect, ground, loadArrow } from './parts.js';

const n = (x) => x.toFixed(1);
const poly = (cls, pts) => `<polygon class="${cls}" points="${pts.map((p) => p.map(n).join(',')).join(' ')}"/>`;
const circle = (cls, x, y, r) => `<circle class="${cls}" cx="${n(x)}" cy="${n(y)}" r="${n(r)}"/>`;
const R = Math.round;

export function figForklift({ W, P, a, b, L, ht, hp }) {
  const k = 95; const x = 330; const g = 280; const back = x - L * k; const gx = x - b * k; const px = x + a * k; const y1 = g - ht * k; const y2 = g - hp * k;
  return svgFigure({ height: 400, label: `Forklift of ${W} kN with a load of ${P} kN on its fork, ${m(a)} m in front of the front wheels.`,
    body: ground(60, 540, g) + rect('fig-wall', n(back - 30), g - 100, n(L * k + 20), 74) + rect('fig-member', n(back + 10), g - 178, 92, 78) + line('fig-line-ink', x + 6, g - 236, x + 6, g - 14) + line('fig-line-ink', x + 6, n(y2 + 34), n(px + 44), n(y2 + 34)) + rect('fig-soil', n(px - 40), n(y2 - 32), 80, 64) + circle('fig-member', back, g - 20, 20) + circle('fig-member', x, g - 20, 20) + circle('fig-ink-fill', gx, y1, 5) + circle('fig-ink-fill', px, y2, 5) + inkText(n(gx + 10), n(y1 + 5), `${W} kN`) + inkText(n(px + 48), n(y2 + 5), `${P} kN`) + dimensionLine({ y: g + 30, xs: [R(gx), x, R(px)], above: ['', ''], below: '' }) + dimText(n((gx + x) / 2), g + 54, `${m(b)} m`, 'middle') + dimText(n((x + px) / 2), g + 54, `${m(a)} m`, 'middle') + dimensionLine({ y: g + 80, xs: [R(back), x], above: [''], below: '' }) + dimText(n((back + x) / 2), g + 104, `${m(L)} m between the wheels`, 'middle') + verticalDimension({ x: 58, ys: [R(y1), g], labels: [''] }) + line('fig-guide', 58, n(y1), n(gx), n(y1)) + dimText(20, n(y1 - 10), `${m(ht)} m`) + verticalDimension({ x: 520, ys: [R(y2), g], labels: [`${m(hp)} m`] }) });
}

export function figPunch({ D, t }) {
  const x = 260; const w = D * 3; const h = t * 3; const y = 170;
  return svgFigure({ height: 300, label: `Round punch of ${D} mm above a steel plate ${t} mm thick on a die.`,
    body: rect('fig-member', n(x - w / 2), 74, n(w), y - 74) + rect('fig-wall', 90, y, 340, h) + rect('fig-soil', 90, y + h, n(170 - w / 2 - 4), 50) + rect('fig-soil', n(x + w / 2 + 4), y + h, n(170 - w / 2 - 4), 50) + loadArrow(x, 20, x, 72) + inkText(x + 14, 42, 'punch force') + line('fig-guide', n(x - w / 2), y, n(x - w / 2), y + h) + line('fig-guide', n(x + w / 2), y, n(x + w / 2), y + h) + dimensionLine({ y: 112, xs: [R(x - w / 2), R(x + w / 2)], above: [''], below: '' }) + dimText(n(x + w / 2 + 12), 118, `${D} mm`) + verticalDimension({ x: 452, ys: [y, y + h], labels: [`${t} mm`] }) + dimText(104, y + h + 32, 'die') + dimText(104, y + h / 2 + 5, 'plate') });
}

export function figTiedArch({ L, h, w, s }) {
  const [x1, x2, y] = [60, 500, 230]; const k = (x2 - x1) / L; const H = h * k; const Y = (z) => y - H * (1 - ((z - 280) / 220) ** 2); const N = R(L / s); const pts = [...Array(41)].map((_, i) => { const z = x1 + i * 11; return `${z},${n(Y(z))}`; }).join(' '); let hang = ''; for (let i = 1; i < N; i++) { const z = x1 + (i * 440) / N; hang += line('fig-ink', n(z), n(Y(z)), n(z), y); }
  return svgFigure({ height: 330, label: `Tied arch of ${m(L)} m with a rise of ${m(h)} m and hangers every ${m(s)} m. The deck carries ${w} kN/m.`,
    body: `<polyline class="fig-line-ink" fill="none" style="stroke-width:7" points="${pts}"/>` + hang + line('fig-line-shear', x1, y, x2, y) + poly('fig-member', [[x1, y + 4], [x1 - 14, y + 28], [x1 + 14, y + 28]]) + circle('fig-member', x2, y + 16, 12) + ground(30, 90, y + 28) + ground(470, 530, y + 28) + inkText(280, y + 24, `deck: ${w} kN/m`, 'middle') + dimText(110, y + 22, 'tie') + verticalDimension({ x: 528, ys: [R(y - H), y], labels: [''] }) + line('fig-guide', 280, n(y - H), 528, n(y - H)) + dimText(516, n(y - H / 2 + 5), `${m(h)} m`, 'end') + dimensionLine({ y: y + 56, xs: [x1, x2], above: [''], below: '' }) + dimText(280, y + 82, `${m(L)} m, hangers every ${m(s)} m`, 'middle') });
}

export function figWallStem({ H, t, g, q }) {
  const k = 48; const b = 300; const y = b - H * k; const x = 250; const w = t * 0.14;
  return svgFigure({ height: 380, label: `Retaining wall ${m(H)} m high above its base, ${t} mm thick, with level sand behind it.`,
    body: rect('fig-soil', x + w, n(y), 210, n(b - y)) + rect('fig-member', x, n(y), n(w), n(b - y)) + rect('fig-member', x - 80, b, n(w + 210), 34) + line('fig-line-shear', n(x + w - 9), n(y + 10), n(x + w - 9), b + 20) + ground(120, x - 6, b) + dimText(x + w + 20, n(y + 34), 'sand') + dimText(x + w + 20, n(y + 58), `${g} kN/m³`) + dimText(x + w + 20, n(y + 82), `φ = ${q}°`) + verticalDimension({ x: 200, ys: [R(y), b], labels: [`${m(H)} m`], side: 'left' }) + dimText(n(x + w / 2), 360, `wall ${t} mm thick`, 'middle') });
}

export function figGusset({ s, l, t, u }) {
  const k = 0.4; const x = 280; const e = 56; const top = e + u * k; const y = top + l * k; const w = s * k; const f = l * k * Math.tan(Math.PI / 6); let holes = ''; for (let i = 0; i < 4; i++) for (const o of [-1, 1]) holes += circle('fig-hole', x + (o * w) / 2, y - (i * l * k) / 3, 5); let hatch = ''; for (let z = 100; z <= 460; z += 18) hatch += line('fig-thin', z, e - 12, z - 9, e - 3);
  const [ax, r] = [x - w / 2, l * k * 0.55];
  return svgFigure({ height: 430, label: `Gusset plate ${t} mm thick with two rows of bolts ${s} mm apart. The rows are ${l} mm long from the first bolt to the last, and ${u} mm of plate are free behind them.`,
    body: poly('fig-wall', [[90, e], [470, e], [420, y + 24], [140, y + 24]]) + rect('fig-line-ink', 84, e - 4, 392, 4) + hatch + rect('fig-member', n(x - w / 2 - 14), n(top - 12), n(w + 28), n(l * k + 60)) + holes + line('fig-guide', n(ax), y, n(ax - f), n(top)) + line('fig-guide', n(x + w / 2), y, n(x + w / 2 + f), n(top)) + `<path class="fig-line-shear" fill="none" d="M ${n(ax)} ${n(y - r)} A ${n(r)} ${n(r)} 0 0 0 ${n(ax - r / 2)} ${n(y - r * 0.866)}"/>` + line('fig-line-shear', n(ax - f), n(top), n(x + w / 2 + f), n(top)) + dimText(x, n(top - 20), 'width?', 'middle') + dimText(n(ax - f * 0.55 - 12), n(y - r * 0.8), '30°', 'end') + verticalDimension({ x: 494, ys: [e, R(top), R(y)], labels: [`${u} mm`, `${l} mm`] }) + dimText(x, 32, `gusset plate ${t} mm, held along this edge`, 'middle') + dimensionLine({ y: R(y + 64), xs: [R(x - w / 2), R(x + w / 2)], above: [''], below: '' }) + dimText(n(x + w / 2 + 14), R(y + 70), `${s} mm`) });
}

export function figTendonSlip({ L, f, u }) {
  return svgFigure({ height: 230, label: `Straight tendon of ${m(L)} m in a concrete beam, jacked from one end.`,
    body: rect('fig-member', 80, 80, 380, 60) + line('fig-tendon', 60, 110, 500, 110) + rect('fig-wall', 68, 92, 12, 36) + rect('fig-wall', 460, 92, 12, 36) + poly('fig-ink-fill', [[56, 102], [68, 98], [68, 122], [56, 118]]) + poly('fig-ink-fill', [[484, 102], [472, 98], [472, 122], [484, 118]]) + loadArrow(500, 110, 556, 110) + inkText(556, 66, `jack: ${f} MPa`, 'end') + dimText(60, 66, 'fixed end') + dimText(556, 160, `slip ${u} mm`, 'end') + dimensionLine({ y: 176, xs: [80, 460], above: [''], below: '' }) + dimText(270, 202, `${m(L)} m`, 'middle') });
}

export function figRoofTank({ W, hx, hr, c, s }) {
  const g = 320; const k = 210 / hr; const top = g - 210; const fy = g - hx * k; const S = s * 22; const C = c * 22; const x = 330;
  return svgFigure({ height: 350, label: `Building ${m(hr)} m high with a tank of ${W} kN bolted to its roof and an equal one on a floor ${m(hx)} m above the ground.`,
    body: ground(40, 560, g) + rect('fig-member', 150, top, 300, 210) + line('fig-line-ink', 150, n(fy), 450, n(fy)) + rect('fig-wall', n(x - S / 2), n(top - 2 * C), n(S), n(2 * C)) + rect('fig-wall', 190, n(fy - 2 * C), n(S), n(2 * C)) + inkText(n(198 + S), n(fy - 8), `${W} kN`) + circle('fig-ink-fill', x, top - C, 4) + inkText(n(x + S / 2 + 12), n(top - 2 * C + 16), `${W} kN`) + verticalDimension({ x: 128, ys: [R(fy), g], labels: [`${m(hx)} m`], side: 'left' }) + verticalDimension({ x: 476, ys: [top, g], labels: [`${m(hr)} m`] }) + line('fig-guide', x, top - C, n(x - S / 2 - 20), top - C) + verticalDimension({ x: R(x - S / 2 - 16), ys: [R(top - C), top], labels: [`${m(c)} m`], side: 'left' }) + dimensionLine({ y: top + 18, xs: [R(x - S / 2), R(x + S / 2)], above: [''], below: '' }) + dimText(x, top + 42, `${m(s)} m`, 'middle') });
}

export function figStrainCylinder({ P }) {
  return svgFigure({ height: 330, label: `Concrete cylinder of 150 mm by 300 mm with a strain gauge, tested up to ${P} kN.`,
    body: rect('fig-wall', 190, 60, 140, 16) + rect('fig-soil', 208, 76, 104, 208) + rect('fig-wall', 190, 284, 140, 16) + loadArrow(260, 8, 260, 58) + inkText(276, 34, `at failure ${P} kN`) + line('fig-line-shear', 200, 130, 320, 130) + line('fig-line-shear', 200, 230, 320, 230) + line('fig-line-ink', 330, 130, 330, 230) + dimText(344, 186, 'strain gauge') + verticalDimension({ x: 176, ys: [76, 284], labels: ['300 mm'], side: 'left' }) + dimText(260, 322, '150 mm across', 'middle') });
}
