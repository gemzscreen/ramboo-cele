// Two wells in one confined sand layer, pumped steadily with different flows.
//   Qa, Qb  flows, L/s;  k  permeability, m/day;  b  layer, x  between the wells, Ro  radius of influence, m;  rw  radius of a well, mm
// Pure function. sa, sb, drawdowns in the wells, ab, part of sa that well B causes, mid, drawdown halfway, m;  one(Q, d), drawdown of one well at the distance d, at(X), of both at X m from well A toward B, m.
export function wellPair({ Qa, Qb, k, b, x, Ro, rw }) {
  if (!([Qa, k, b, x, Ro, rw].every((y) => Number.isFinite(y) && y > 0) && Number.isFinite(Qb) && Qb >= 0 && x < Ro && rw / 1000 < x)) throw new RangeError('inputs out of range');
  const one = (Q, d) => ((86.4 * Q) / (2 * Math.PI * k * b)) * Math.max(0, Math.log(Ro / Math.max(Math.abs(d), rw / 1000))); const at = (X) => one(Qa, X) + one(Qb, X - x);
  return { sa: at(0), sb: at(x), ab: one(Qb, x), ba: one(Qa, x), mid: at(x / 2), one, at };
}
