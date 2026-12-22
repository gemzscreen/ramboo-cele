// Crate on a ramp held by a cable parallel to the slope. Exam figure: givens
// only (no friction force, whose direction is part of the question).
import { svgFigure, inkText, line, loadArrow } from './parts.js';

export function figCrateIncline({ W, theta, mu }) {
  const a = (theta * Math.PI) / 180;
  const c = Math.cos(a); const s = Math.sin(a);
  const len = 350; const x0 = 130; const yb = len * s + 84;
  const at = (along, off) => [x0 + along * c - off * s, yb - along * s - off * c]; // off: above the slope
  const pts = (list) => list.map((p) => p.map((v) => v.toFixed(1)).join(',')).join(' ');
  const out = [];
  out.push(line('fig-ink', x0 - 60, yb, x0 + len * c + 60, yb));
  out.push(`<polygon class="fig-wall" points="${pts([[x0, yb], [x0 + len * c, yb], at(len, 0)])}"/>`);
  out.push(`<polygon class="fig-member" points="${pts([at(150, 0), at(226, 0), at(226, 54), at(150, 54)])}"/>`);
  const [px, py] = at(226, 27); const [qx, qy] = at(318, 27); const [tx, ty] = at(318, 44);
  out.push(loadArrow(px, py, qx, qy, 'P', tx - 4, ty, 'end'));
  const [gx, gy] = at(188, 27);
  out.push(loadArrow(gx, gy, gx, gy + 84, `W = ${W} kN`, gx + 14, gy + 80));
  const r = 58;
  out.push(`<path class="fig-arc" d="M${x0 + r},${yb} A${r},${r} 0 0 0 ${(x0 + r * c).toFixed(1)},${(yb - r * s).toFixed(1)}"/>`);
  out.push(inkText(x0 + (r + 10) * Math.cos(a / 2), yb - (r + 10) * Math.sin(a / 2) + 8, `${theta}°`));
  const [mx, my] = at(84, 16);
  out.push(inkText(mx, my, `μ = ${mu}`, 'end'));
  return svgFigure({
    height: yb + 14,
    label: `Crate weighing ${W} kN on a ramp inclined at ${theta} degrees, held by a cable force P parallel to the ramp and directed up the slope. Coefficient of static friction ${mu}.`,
    body: out.join(''),
  });
}
