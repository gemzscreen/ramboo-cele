// Load on a cable that is let go at an angle and swings through the lowest point.
//   m  kg;  L  cable, m;  q  angle from the vertical, degrees
// Pure function. v, speed at the bottom, m/s;  T, pull there, kN;  W, weight, kN.
export function swingingLoad({ m, L, q }) {
  if (!([m, L, q].every((x) => Number.isFinite(x) && x > 0) && q <= 90)) throw new RangeError('inputs out of range');
  const v = Math.sqrt(19.62 * L * (1 - Math.cos((q * Math.PI) / 180))); return { v, W: 0.00981 * m, T: (m * (9.81 + (v * v) / L)) / 1000 };
}
