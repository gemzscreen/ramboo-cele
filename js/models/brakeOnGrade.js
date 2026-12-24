// Shortest braking distance of a truck going downhill if the crate on its bed must not slide.
//   V  km/h;  G  grade, %;  mu  static friction;  g = 9.81
// Pure function. v, m/s;  a, greatest deceleration, m/s^2;  d, m along the road.
export function brakeOnGrade({ V, G, mu }) {
  if (!([V, G, mu].every((x) => Number.isFinite(x) && x > 0) && mu > G / 100)) throw new RangeError('inputs out of range');
  const v = V / 3.6; const a = (9.81 * (mu - G / 100)) / Math.hypot(1, G / 100); return { v, a, d: (v * v) / (2 * a) };
}
