// Forklift with a load at any place, also when it is already tipping.
//   W  truck, P  load, kN;  L  between the wheels, b  center of the truck behind the front wheels, a  load in front of them, ht, hp  heights of the two centers, m
// Pure function. Rr, both rear wheels, Rf, both front wheels, kN;  Pm, load that lifts the rear wheels at rest, kN;  d, braking that lifts them, m/s^2 (both forces are zero or whole when it tips).
export function forkliftAt({ W, P, L, b, a, ht, hp }) {
  if (!([W, P, L, b, a, ht, hp].every((x) => Number.isFinite(x) && x > 0) && b < L)) throw new RangeError('inputs out of range');
  const M = W * b - P * a; const Rr = Math.max(M / L, 0); return { Rr, Rf: W + P - Rr, Pm: (W * b) / a, d: Math.max((9.81 * M) / (W * ht + P * hp), 0) };
}
