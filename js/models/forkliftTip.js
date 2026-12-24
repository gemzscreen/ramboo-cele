// Forklift with a load on its fork.
//   W  truck, P  load, kN;  L  between the wheels, b  center of the truck behind the front wheels, a  load in front of them, ht, hp  heights of the two centers, m
// Pure function. Rr, both rear wheels, Rf, both front wheels, Pm, load that lifts the rear wheels at rest, kN;  d, braking that lifts them with P, m/s^2.
export function forkliftTip({ W, P, L, b, a, ht, hp }) {
  if (!([W, P, L, b, a, ht, hp].every((x) => Number.isFinite(x) && x > 0) && b < L && P * a < W * b)) throw new RangeError('inputs out of range');
  const Rr = (W * b - P * a) / L; return { Rr, Rf: W + P - Rr, Pm: (W * b) / a, d: (9.81 * (W * b - P * a)) / (W * ht + P * hp) };
}
