// Coefficients of a round hole in the side of a tank, found from the path of the jet and the measured flow.
//   d  hole, mm;  h  head on its center, x, y  level and vertical distance of a point on the jet from the narrowest section, m;  Q  flow, L/s
// Pure function. v, speed of the jet, t, speed without loss, m/s;  Cv, Cd, Cc;  l, head lost, m.
export function jetHole({ d, h, x, y, Q }) {
  if (!([d, h, x, y, Q].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const v = x * Math.sqrt(9.81 / (2 * y)); const t = Math.sqrt(2 * 9.81 * h); const Cv = v / t; if (Cv >= 1) throw new RangeError('faster than without loss'); const Cd = Q / 1000 / ((Math.PI * d * d * t) / 4e6); return { v, t, Cv, Cd, Cc: Cd / Cv, l: h * (1 - Cv * Cv) };
}
