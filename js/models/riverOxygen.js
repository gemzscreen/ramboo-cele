// Oxygen that a river lacks below a sewer outlet (Streeter and Phelps): dD/dt = k1 L - k2 D, L = L0 e^(-k1 t).
//   k1  use of oxygen, k2  uptake from the air, 1/day;  L0  oxygen demand, D0  lack at the outlet, mg/L
// Pure function. t, time of the largest lack, days;  D, that lack, mg/L.
export function riverOxygen({ k1, k2, L0, D0 }) {
  if (!([k1, k2, L0, D0].every((x) => Number.isFinite(x) && x > 0) && k1 !== k2)) throw new RangeError('inputs out of range');
  const q = (k2 / k1) * (1 - (D0 * (k2 - k1)) / (k1 * L0)); if (q <= 0 || Math.log(q) / (k2 - k1) <= 0) throw new RangeError('the lack is largest at the outlet'); const t = Math.log(q) / (k2 - k1); return { q, t, D: (k1 * L0 * Math.exp(-k1 * t)) / k2 };
}
