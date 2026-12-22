// Layered soil profiles. Exam figures: givens only. Thin layers are drawn
// thicker than scale so their labels fit; each figure says so.
import { metres as m, sub, svgFigure, verticalDimension, dimText, inkText, line, rect, ground } from './parts.js';

const X = 60; const W = 340; const TOP = 40;
const thickness = (h) => 28 + 16 * h;

// Dots for sand, dashes for clay, both for silt, in a strip at the left edge.
function texture(kind, y, h) {
  let s = '';
  for (let j = 0; 8 + j * 11 < h - 4; j++) {
    for (let i = 0; i < 4; i++) {
      const x = X + 8 + i * 12 + (j % 2) * 6; const yy = y + 8 + j * 11;
      s += kind === 'clay' || (kind === 'silt' && (i + j) % 2) ? line('fig-thin', x - 3, yy, x + 4, yy) : `<circle class="fig-ink-fill" cx="${x}" cy="${yy}" r="1.3"/>`;
    }
  }
  return s;
}
const layer = (kind, y, h, label, labelY = y + h / 2 + 6) => rect('fig-soil', X, y, W, h) + texture(kind, y, h) + inkText(X + 66, labelY, label) + line('fig-ink', X, y + h, X + W, y + h);
const note = (y) => dimText(X, y, 'Not to scale');

export function figSoilStress({ H1, dw, gamma1, gammaSat1, gammaSat2, z2 }) {
  const wt = TOP + thickness(dw); const clay = wt + thickness(H1 - dw); const point = clay + thickness(z2);
  const right = X + W;
  const out = [
    layer('sand', TOP, wt - TOP, `sand, γ = ${gamma1} kN/m³`),
    layer('sand', wt, clay - wt, `sand, ${sub('γ', 'sat')}= ${gammaSat1} kN/m³`),
    layer('clay', clay, point - clay + 30, `clay, ${sub('γ', 'sat')}= ${gammaSat2} kN/m³`, clay + 28),
    ground(X - 30, right, TOP),
    `<polygon class="fig-member" points="${X - 24},${wt - 14} ${X - 8},${wt - 14} ${X - 16},${wt - 2}"/>`, line('fig-ink', X - 30, wt, X, wt),
    `<circle class="fig-ink-fill" cx="${right - 24}" cy="${point}" r="5"/>`, inkText(right - 38, point + 6, 'point', 'end'),
    line('fig-guide', right - 24, point, right + 110, point), line('fig-guide', right, wt, right + 22, wt), line('fig-guide', right, clay, right + 110, clay), line('fig-guide', right, TOP, right + 110, TOP),
    verticalDimension({ x: right + 18, ys: [TOP, wt], labels: [`${m(dw)} m`] }),
    verticalDimension({ x: right + 110, ys: [TOP, clay, point], labels: [`${m(H1)} m`, `${m(z2)} m`] }),
    note(point + 56),
  ];
  return svgFigure({
    height: point + 66,
    label: `Soil profile: ${m(H1)} m of sand over clay, water table ${m(dw)} m below the ground surface. Unit weights: sand ${gamma1} kN/m³ above the water table and ${gammaSat1} kN/m³ below it, clay ${gammaSat2} kN/m³. The point is ${m(z2)} m below the top of the clay.`,
    body: out.join(''),
  });
}

export function figSoilLayersPermeability({ H1, k1, H2, k2, H3, k3 }) {
  const layers = [['sand', 'silty sand', H1, k1], ['sand', 'gravelly sand', H2, k2], ['silt', 'sandy silt', H3, k3]];
  const ys = [TOP - 20];
  const out = [];
  for (const [kind, name, h, k] of layers) {
    const y = ys[ys.length - 1];
    out.push(layer(kind, y, thickness(h), `${name}, k = ${k} m/day`));
    ys.push(y + thickness(h));
  }
  out.push(ground(X, X + W, ys[0]), verticalDimension({ x: X + W + 24, ys, labels: [H1, H2, H3].map((h) => `${m(h)} m`) }), note(ys[3] + 26));
  return svgFigure({
    height: ys[3] + 36,
    label: `Three horizontal soil layers from the top: ${m(H1)} m of silty sand, k = ${k1} m/day; ${m(H2)} m of gravelly sand, k = ${k2} m/day; ${m(H3)} m of sandy silt, k = ${k3} m/day.`,
    body: out.join(''),
  });
}

export function figConsolidation({ H, e0, Cc, p0, dp }) {
  const gy = 104; const clay = gy + 56; const h = 136; const mid = clay + h / 2; const right = X + W;
  const cx = X + W / 2;
  const out = [
    rect('fig-member', cx - 44, gy - 62, 88, 62), `<polygon class="fig-member" points="${cx - 44},${gy - 62} ${cx + 44},${gy - 62} ${cx},${gy - 90}"/>`,
    inkText(cx, gy - 24, 'silo', 'middle'),
    rect('fig-soil', X, gy, W, 56), inkText(X + 66, gy + 36, 'soil above the clay'),
    line('fig-ink', X, clay, right, clay), rect('fig-soil', X, clay, W, h), texture('clay', clay, h),
    inkText(X + 66, clay + 32, `clay, ${sub('e', '0')}= ${e0}, ${sub('C', 'c')}= ${Cc}`), line('fig-ink', X, clay + h, right, clay + h),
    ground(X - 30, right + 30, gy),
    line('fig-guide', X + 66, mid, right, mid), `<circle class="fig-ink-fill" cx="${X + 74}" cy="${mid}" r="5"/>`,
    inkText(X + 66, mid + 28, `p′<tspan dy="4" font-size="0.72em">0</tspan><tspan dy="-4"> </tspan>= ${p0} kPa, Δp = ${dp} kPa`),
    verticalDimension({ x: right + 24, ys: [clay, clay + h], labels: [`${m(H)} m`] }),
    note(clay + h + 26),
  ];
  return svgFigure({
    height: clay + h + 36,
    label: `Grain silo above a ${m(H)} m thick clay layer with initial void ratio ${e0} and compression index ${Cc}. At the middle of the clay the effective overburden pressure is ${p0} kPa and the silo adds ${dp} kPa.`,
    body: out.join(''),
  });
}
