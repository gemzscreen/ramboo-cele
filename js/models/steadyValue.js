// Final value of y when Y(s) = (Ks + A)/[s(s + a)(s + b)].
//   K, A, a, b  positive
// Pure function. y, value after a long time;  y1, value at t = 1/a.
export function steadyValue({ K, A, a, b }) {
  if (!([K, A, a, b].every((x) => Number.isFinite(x) && x > 0) && a !== b)) throw new RangeError('inputs out of range');
  const at = (t) => A / (a * b) + ((A - K * a) * Math.exp(-a * t)) / (-a * (b - a)) + ((A - K * b) * Math.exp(-b * t)) / (-b * (a - b)); return { y: A / (a * b), y1: at(1 / a), y0: at(0) };
}
