// Cylinder tests, bolted plate and beam with stirrups. Exam figures: givens
// only; nothing here names a governing limit state.
import { sub, svgFigure, dimensionLine, verticalDimension, dimText, inkText, line, rect, loadArrow } from './parts.js';

export function figCylinderTests({ d, Pc, Ps }) {
  const out = []; const a = 190; const top = 92; const w = 74; const h = 148; const bot = top + h;
  out.push(rect('fig-wall', a - 50, top - 14, 100, 14), rect('fig-wall', a - 50, bot, 100, 14), rect('fig-member', a - w / 2, top, w, h));
  out.push(loadArrow(a, 34, a, top - 15, `${Pc} kN`, a + 14, 50));
  out.push(verticalDimension({ x: a - 74, ys: [top, bot], labels: [`${2 * d} mm`], side: 'left' }), dimensionLine({ y: bot + 38, xs: [a - w / 2, a + w / 2], above: [], below: `${d} mm` }));
  const x = 356; const y = top + 40;
  out.push(rect('fig-wall', x, y - 12, h, 12), rect('fig-wall', x, y + w, h, 12), rect('fig-member', x, y, h, w));
  out.push(loadArrow(x + h / 2, y - 72, x + h / 2, y - 13, `${Ps} kN`, x + h / 2 + 14, y - 52));
  out.push(dimensionLine({ y: bot + 38, xs: [x, x + h], above: [], below: `${2 * d} mm` }), verticalDimension({ x: x + h + 20, ys: [y, y + w], labels: [`${d} mm`] }));
  out.push(inkText(a - 92, 26, 'first cylinder'), inkText(x + h / 2, 26, 'second cylinder, on its side', 'middle'));
  return svgFigure({ height: bot + 74, label: `Two concrete cylinders ${d} mm in diameter and ${2 * d} mm long. The first stands upright and fails under an axial load of ${Pc} kN. The second lies on its side and splits under a load of ${Ps} kN along its length.`, body: out.join('') });
}

export function figBoltedPlate({ db, t, s, Le, gage, edge: side }) {
  const k = 1.2; const x0 = 150; const cy = 150; const half = (gage / 2) * k; const edge = side * k;
  const xb = [x0 + Le * k, x0 + (Le + s) * k]; const x1 = 480; const y0 = cy - half - edge; const y1 = cy + half + edge;
  const out = [rect('fig-wall', 40, y0 - 12, xb[1] + 40 - 40, y1 - y0 + 24), rect('fig-member', x0, y0, x1 - x0, y1 - y0)];
  for (const x of xb) for (const y of [cy - half, cy + half]) out.push(`<circle class="fig-hole" cx="${x}" cy="${y}" r="${(db * k) / 2}"/>`, line('fig-thin', x - 20, y, x + 20, y), line('fig-thin', x, y - 20, x, y + 20));
  out.push(loadArrow(x1, cy, x1 + 70, cy, sub('P', 'u'), x1 + 78, cy + 6), inkText(50, cy + 6, 'gusset'));
  out.push(verticalDimension({ x: xb[1] + 52, ys: [y0, cy - half, cy + half, y1], labels: [`${side} mm`, `${gage} mm`, `${side} mm`] }));
  const dy = y1 + 36;
  out.push(line('fig-dim', x0, dy, xb[1], dy), ...[x0, ...xb].map((x) => line('fig-dim', x - 5, dy + 5, x + 5, dy - 5)), dimText((x0 + xb[0]) / 2, dy + 26, `${Le}`, 'middle'), dimText((xb[0] + xb[1]) / 2, dy + 26, `${s} mm`, 'middle'));
  out.push(inkText(40, dy + 62, `plate ${t} mm thick, four ${db} mm bolts, single shear`));
  return svgFigure({ height: dy + 76, label: `Tension plate ${t} mm thick lapped on a gusset with four ${db} mm bolts, two along the load by two across. End distance ${Le} mm, pitch ${s} mm, distance between bolt lines ${gage} mm, from each line to the side of the plate ${side} mm.`, body: out.join('') });
}

export function figStirrupBeam({ b, d, fc, fyt, Vu }) {
  const k = 0.36; const x = 40; const top = 40; const w = b * k; const h = (d + 65) * k; const dd = d * k; const bot = top + h;
  const out = [rect('fig-member', x, top, w, h), `<rect class="fig-tie" x="${x + 12}" y="${top + 12}" width="${w - 24}" height="${h - 24}" rx="5"/>`];
  for (const cx of [x + 22, x + w / 2, x + w - 22]) out.push(`<circle class="fig-bar" cx="${cx}" cy="${top + dd}" r="7"/>`);
  for (const cx of [x + 22, x + w - 22]) out.push(`<circle class="fig-bar" cx="${cx}" cy="${top + 21}" r="5"/>`);
  out.push(dimensionLine({ y: bot + 22, xs: [x, x + w], above: [], below: `${b} mm` }), verticalDimension({ x: x + w + 22, ys: [top, top + dd], labels: [`d = ${d} mm`] }));
  const t = 384; const y = top + h / 2 - 48;
  [`${sub('V', 'u')}= ${Vu} kN`, `f′<tspan dy="4" font-size="0.72em">c</tspan><tspan dy="-4"> </tspan>= ${fc} MPa`, `10 mm stirrups, two legs`, `${sub('f', 'yt')}= ${fyt} MPa`].forEach((s, i) => out.push(inkText(t, y + i * 32, s)));
  return svgFigure({ height: bot + 58, label: `Concrete beam section ${b} mm wide with an effective depth of ${d} mm and two-legged 10 mm stirrups. Factored shear ${Vu} kN, concrete ${fc} MPa, stirrup steel ${fyt} MPa.`, body: out.join('') });
}
