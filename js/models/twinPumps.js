// Equal pumps side by side on one main: pump H = H0 - a Q^2, main H = Hs + k Q^2.
//   H0, Hs  m;  a, k  m per (L/s)^2
// Pure function. Q1, one pump, Q2, two pumps, L/s;  H1, H2, heads, m;  P, power given to the water by both, kW.
export function twinPumps({ H0, Hs, a, k }) {
  if (!([H0, Hs, a, k].every((x) => Number.isFinite(x) && x > 0) && H0 > Hs)) throw new RangeError('inputs out of range');
  const Q1 = Math.sqrt((H0 - Hs) / (a + k)); const Q2 = Math.sqrt((H0 - Hs) / (a / 4 + k)); const H1 = Hs + k * Q1 * Q1; const H2 = Hs + k * Q2 * Q2; return { Q1, Q2, H1, H2, P: (9.81 * Q2 * H2) / 1000 };
}
