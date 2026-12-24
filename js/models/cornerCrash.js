// Two vehicles that meet at a right angle and stay together.
//   m1, m2  kg;  v1, v2  km/h
// Pure function. V, speed right after, km/h;  q, direction from the course of the first, degrees;  lost, energy lost, percent.
export function cornerCrash({ m1, v1, m2, v2 }) {
  if (!([m1, v1, m2, v2].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const [x, y] = [m1 * v1, m2 * v2]; const V = Math.hypot(x, y) / (m1 + m2); return { x, y, V, q: (Math.atan2(y, x) * 180) / Math.PI, lost: 100 * (1 - ((m1 + m2) * V * V) / (m1 * v1 * v1 + m2 * v2 * v2)) };
}
