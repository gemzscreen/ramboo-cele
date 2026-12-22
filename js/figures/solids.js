// Strength-of-materials figures: shaft, stress element, pressure vessel.
// Exam figures: givens only.
import { metres as m, sub, svgFigure, dimensionLine, verticalDimension, dimText, inkText, line, rect, loadArrow } from './parts.js';

export function figShaftTorsion({ d, L, T, N, G }) {
  const x0 = 130; const x1 = 480; const cy = 100; const h = 30 + (d - 50) * 0.5; const e = h * 0.22;
  const out = [];
  out.push(`<path class="fig-member" d="M${x0},${cy - h / 2} H${x1} A${e},${h / 2} 0 0 1 ${x1},${cy + h / 2} H${x0} Z"/>`);
  out.push(`<ellipse class="fig-member" cx="${x0}" cy="${cy}" rx="${e}" ry="${h / 2}"/>`, line('fig-guide', x0 - 60, cy, x1 + 70, cy));
  // Equal and opposite torques, drawn as arcs round the axis at each end.
  const R = h / 2 + 22;
  const arc = (x, dir) => {
    const y1 = cy + R; const y2 = cy - R;
    return `<g class="fig-load"><path class="fig-load-arc" d="M${x},${dir > 0 ? y1 : y2} A16,${R} 0 0 ${dir > 0 ? 1 : 0} ${x - 4},${dir > 0 ? y2 : y1}"/>`
      + `<polygon points="${x + 12},${dir > 0 ? y2 + 2 : y1 - 2} ${x - 5},${(dir > 0 ? y2 : y1) - 7} ${x - 5},${(dir > 0 ? y2 : y1) + 7}"/></g>`;
  };
  out.push(arc(x0 - 34, 1), arc(x1 + 46, -1));
  out.push(`<g class="fig-load"><text x="${x0 - 60}" y="${cy + 32}" text-anchor="end">T</text><text x="${x1 + 64}" y="${cy + 32}" text-anchor="start">T</text></g>`);
  out.push(verticalDimension({ x: 300, ys: [cy - h / 2, cy + h / 2], labels: [''] }), dimText(312, cy - h / 2 - 10, `d = ${d} mm`));
  out.push(dimensionLine({ y: cy + 78, xs: [x0, x1], above: [], below: `L = ${m(L)} m` }));
  out.push(inkText(320, cy + 138, `T = ${T} kN·m, ${N} rev/min, G = ${G} GPa`, 'middle'));
  return svgFigure({
    height: cy + 154,
    label: `Solid circular shaft ${d} mm in diameter and ${m(L)} m long carrying a torque of ${T} kN·m at ${N} revolutions per minute. Shear modulus ${G} GPa.`,
    body: out.join(''),
  });
}

export function figPlaneStress({ sx, sy, txy }) {
  const cx = 300; const cy = 170; const a = 58;
  const out = [rect('fig-member', cx - a, cy - a, 2 * a, 2 * a)];
  out.push(loadArrow(cx + a + 20, cy, cx + a + 78, cy), loadArrow(cx - a - 20, cy, cx - a - 78, cy));
  out.push(loadArrow(cx, cy - a - 20, cx, cy - a - 70), loadArrow(cx, cy + a + 20, cx, cy + a + 70));
  // Shear on each face, drawn parallel to it; the sense is positive.
  const g = 11;
  out.push(loadArrow(cx + a + g, cy + a - 6, cx + a + g, cy - a + 6), loadArrow(cx - a - g, cy - a + 6, cx - a - g, cy + a - 6));
  out.push(loadArrow(cx - a + 6, cy - a - g, cx + a - 6, cy - a - g), loadArrow(cx + a - 6, cy + a + g, cx - a + 6, cy + a + g));
  out.push(inkText(cx + a + 86, cy + 6, `${sub('σ', 'x')}= ${sx} MPa`));
  out.push(inkText(cx + 16, cy - a - 52, `${sub('σ', 'y')}= ${sy} MPa`));
  out.push(inkText(cx + a + 26, cy - a - 6, `${sub('τ', 'xy')}= ${txy} MPa`));
  out.push(line('fig-ink', 50, 300, 100, 300), line('fig-ink', 50, 300, 50, 250), inkText(106, 306, 'x'), inkText(45, 242, 'y'));
  return svgFigure({
    height: 318,
    label: `Plane stress element with tensile stresses of ${sx} MPa along x and ${sy} MPa along y, and a positive shear stress of ${txy} MPa (upward on the right face, to the right on the top face).`,
    body: out.join(''),
  });
}

export function figPressureVessel({ D, t, p }) {
  const y0 = 50; const h = 140; const cy = y0 + h / 2;
  const out = [];
  out.push(`<path class="fig-member" d="M80,${y0} H320 A34,${h / 2} 0 0 1 320,${y0 + h} H80 A34,${h / 2} 0 0 1 80,${y0} Z"/>`);
  out.push(line('fig-thin', 80, y0, 80, y0 + h), line('fig-thin', 320, y0, 320, y0 + h));
  for (const x of [130, 270]) out.push(`<polygon class="fig-wall" points="${x - 16},${y0 + h} ${x + 16},${y0 + h} ${x + 22},${y0 + h + 24} ${x - 22},${y0 + h + 24}"/>`);
  out.push(line('fig-ink', 60, y0 + h + 24, 340, y0 + h + 24));
  out.push(inkText(200, cy + 6, `p = ${p} MPa`, 'middle'));
  const cx = 490; const r = h / 2;
  out.push(`<circle class="fig-wall" cx="${cx}" cy="${cy}" r="${r + 7}"/><circle class="fig-member" cx="${cx}" cy="${cy}" r="${r}"/>`);
  out.push(line('fig-dim', cx - r, cy, cx + r, cy), line('fig-dim', cx - r - 5, cy + 5, cx - r + 5, cy - 5), line('fig-dim', cx + r - 5, cy + 5, cx + r + 5, cy - 5));
  out.push(dimText(cx, cy - 10, `${D} mm`, 'middle'), dimText(cx, cy + 26, 'inside', 'middle'));
  out.push(dimText(cx, y0 + h + 40, `wall t = ${t} mm`, 'middle'), inkText(cx, 26, 'Section', 'middle'), inkText(200, 26, 'Side view', 'middle'));
  return svgFigure({
    height: y0 + h + 52,
    label: `Horizontal closed steel cylinder, inside diameter ${D} mm, wall ${t} mm thick, under an internal gauge pressure of ${p} MPa. Side view and cross-section.`,
    body: out.join(''),
  });
}
