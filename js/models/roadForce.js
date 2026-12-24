// Force of the road on a car at any place of a hill and the dip behind it, two arcs of equal radius that each turn 60 degrees.
//   m  kg;  V  constant speed, km/h;  R  radius, m;  s  angle travelled from the top of the hill, degrees (-30 to 90, dip at 60);  g = 9.81
// Pure function. f, slope of the road, degrees;  hill, true on the hill;  W, weight, N, force of the road (0 when the car flies), top, dip, that force at the top and in the dip, kN;  Vf, speed that lifts the car at the top, km/h.
export function roadForce({ m, V, R, s }) {
  if (!([m, V, R].every((x) => Number.isFinite(x) && x > 0) && s >= -30 && s <= 90)) throw new RangeError('inputs out of range');
  const hill = s <= 30; const f = hill ? s : 60 - s; const a = (V / 3.6) ** 2 / R; const at = (c, sign) => (m * (9.81 * c + sign * a)) / 1000; const raw = at(Math.cos((f * Math.PI) / 180), hill ? -1 : 1);
  return { f, hill, a, W: (m * 9.81) / 1000, raw, N: Math.max(0, raw), flies: raw <= 0, top: Math.max(0, at(1, -1)), dip: at(1, 1), Vf: 3.6 * Math.sqrt(9.81 * R) };
}
