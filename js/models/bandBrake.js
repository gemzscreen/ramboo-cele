// Band brake: one end of the band at the pivot of the lever, the other end on the lever.
//   T  torque to hold, N m;  D  drum, mm;  beta  contact, degrees;  mu  friction;  a  band end on the lever from the pivot, L  lever, mm
// Pure function. k, ratio of the pulls;  T2, slack pull, T1, tight pull, P, force on the lever with the slack end on it, P2, with the tight end on it, N.
export function bandBrake({ T, D, beta, mu, a, L }) {
  if (!([T, D, beta, mu, a, L].every((x) => Number.isFinite(x) && x > 0) && a < L)) throw new RangeError('inputs out of range');
  const k = Math.exp((mu * beta * Math.PI) / 180); const df = (2000 * T) / D; const T2 = df / (k - 1); const T1 = k * T2; return { k, df, T2, T1, P: (T2 * a) / L, P2: (T1 * a) / L };
}
