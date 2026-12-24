// Two equal wells in one confined sand layer, both pumped steadily.
//   Q  flow of a well, L/s;  k  permeability, m/day;  b  layer, x  between the wells, Ro  radius of influence, m;  rw  radius of a well, mm
// Pure function. s1, drawdown in a well pumped alone, s2, drawdown one well causes in the other, m;  Qb, flow of each when both run with drawdown s1, L/s.
export function twoWells({ Q, k, b, x, Ro, rw }) {
  if (!([Q, k, b, x, Ro, rw].every((x) => Number.isFinite(x) && x > 0) && x < Ro && rw / 1000 < x)) throw new RangeError('inputs out of range');
  const c = (86.4 * Q) / (2 * Math.PI * k * b); const [a, d] = [Math.log((1000 * Ro) / rw), Math.log(Ro / x)]; return { s1: c * a, s2: c * d, Qb: (Q * a) / (a + d) };
}
