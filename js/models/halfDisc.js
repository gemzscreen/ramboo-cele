// Upright half-round plate under water, straight edge on top.
//   a  radius, c  depth of the straight edge, m
// Pure function. F, push of the water, kN;  y, depth of its line of action below the surface, m;  P, force on the latch at the lowest point, kN.
export function halfDisc({ a, c }) {
  if (!(Number.isFinite(a) && Number.isFinite(c) && a > 0 && c >= 0)) throw new RangeError('inputs out of range');
  const A = (Math.PI * a * a) / 2; const g = (4 * a) / (3 * Math.PI); const F = 9.81 * A * (c + g); const M = 9.81 * (c * A * g + (Math.PI * a ** 4) / 8); return { A, g, F, M, y: c + M / F, P: M / a };
}
