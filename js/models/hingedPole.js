// Uniform wooden pole hinged at the bed of a pond, longer than the water is deep. It floats at an angle.
//   L  length, h  depth of the water, m;  s  specific gravity;  A  cross section, cm^2;  water at 9.81 kN/m^3
// Pure function. x, length under water, m;  q, angle with the level, degrees;  T, downward pull of the hinge, N.
export function hingedPole({ L, h, s, A }) {
  if (!([L, h, s, A].every((x) => Number.isFinite(x) && x > 0) && s < 1 && h < L * Math.sqrt(s))) throw new RangeError('inputs out of range');
  const x = L * Math.sqrt(s); return { x, q: (Math.asin(h / x) * 180) / Math.PI, W: 0.981 * A * s * L, B: 0.981 * A * x, T: 0.981 * A * (x - s * L) };
}
