// How far the headlights light the road on a sag curve, for a car at the start of the curve. Lamps 0.6 m high, beam 1 degree (slope 0.0175) above the road under the car.
//   g1  grade down, g2  grade up, %;  L  length of the curve, m;  V  speed, km/h
// Pure function. A, change of grade, %;  S, lit distance, D, stopping distance on a level road (2.5 s, 3.4 m/s^2), Lm, least length for D, m;  y(x), height of the road at x m, m.
export function headlightSag({ g1, g2, L, V }) {
  if (!([g1, g2, L, V].every((x) => Number.isFinite(x) && x > 0) && g1 + g2 > 1.75)) throw new RangeError('inputs out of range');
  const A = g1 + g2; const a = A / L; const s = (3.5 + Math.sqrt(12.25 + 480 * a)) / (2 * a); const S = s <= L ? s : (A * L + 120) / (2 * A - 3.5); const D = (2.5 * V) / 3.6 + V ** 2 / (6.8 * 12.96); const lm = (A * D * D) / (120 + 3.5 * D);
  return { A, S, D, Lm: lm >= D ? lm : Math.max(0, 2 * D - (120 + 3.5 * D) / A), y: (x) => (-g1 * x) / 100 + (x <= L ? (a * x * x) / 200 : (A * (x - L / 2)) / 100) };
}
