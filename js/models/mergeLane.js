// Acceleration lane on an upgrade with a stretch to find a gap.
//   v  first speed, w  last speed, km/h;  a  acceleration on level road, m/s^2;  g  upgrade, %;  t  time to find a gap, s
// Pure function. e, acceleration on the upgrade, m/s^2;  x, way to speed up, L, whole lane, m.
export function mergeLane({ v, w, a, g, t }) {
  if (!([v, w, a, g, t].every((x) => Number.isFinite(x) && x > 0) && w > v && a > 0.0981 * g)) throw new RangeError('inputs out of range');
  const e = a - 0.0981 * g; const x = ((w / 3.6) ** 2 - (v / 3.6) ** 2) / (2 * e); return { e, x, L: x + (t * w) / 3.6 };
}
