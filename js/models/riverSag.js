// Oxygen that a river lacks at a time of travel t below a sewer outlet (Streeter and Phelps).
//   k1  use of oxygen, k2  uptake from the air, 1/day;  L0  oxygen demand, D0  lack at the outlet, mg/L;  t  days
// Pure function. D, lack at t, B, demand left at t, mg/L;  tc, time of the largest lack, days;  Dc, that lack, mg/L.
export function riverSag({ k1, k2, L0, D0, t }) {
  if (!([k1, k2, L0].every((x) => Number.isFinite(x) && x > 0) && [D0, t].every((x) => Number.isFinite(x) && x >= 0) && k1 !== k2)) throw new RangeError('inputs out of range');
  const lack = (s) => ((k1 * L0) / (k2 - k1)) * (Math.exp(-k1 * s) - Math.exp(-k2 * s)) + D0 * Math.exp(-k2 * s); const q = (k2 / k1) * (1 - (D0 * (k2 - k1)) / (k1 * L0)); const tc = q > 0 ? Math.max(0, Math.log(q) / (k2 - k1)) : 0;
  return { D: lack(t), B: L0 * Math.exp(-k1 * t), tc, Dc: lack(tc) };
}
