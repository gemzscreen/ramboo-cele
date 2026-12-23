// Vehicle on a banked circular curve.
//   R  radius, m;  v0  speed at which no side friction is needed, km/h;  mu  coefficient of side friction
//   v  another speed, km/h, above v0
// Pure function. bank in degrees, vmax (about to skid outward) in km/h; need is the friction coefficient used at v.
export function bankedCurve({ R, v0, mu, v, g = 9.81 }) {
  if (![R, v0, mu, v, g].every((x) => Number.isFinite(x) && x > 0)) throw new RangeError('inputs must be positive');
  const tan = (v0 / 3.6) ** 2 / (g * R);
  if (!(mu * tan < 1)) throw new RangeError('no skidding speed');
  const c = (v / 3.6) ** 2 / (g * R);
  return { tan, bank: (Math.atan(tan) * 180) / Math.PI, vmax: 3.6 * Math.sqrt((g * R * (tan + mu)) / (1 - mu * tan)), need: (c - tan) / (1 + c * tan), ratio: c };
}
