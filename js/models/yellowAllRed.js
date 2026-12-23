// Yellow and all-red time of a signal on a level road.
//   V  speed, km/h;  t  reaction time, s;  a  deceleration, m/s^2;  W  width of the crossing, m;  C  length of a car, m
// Pure function. yellow = t + v/(2a), red = (W + C)/v, total, s.
export function yellowAllRed({ V, t, a, W, C }) {
  if (!([V, t, a, W, C].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const v = V / 3.6; const yellow = t + v / (2 * a); const red = (W + C) / v; return { v, yellow, red, total: yellow + red };
}
