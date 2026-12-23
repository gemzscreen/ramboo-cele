// Roof purlin on a slope: bending about both axes, without and with a sag rod at midspan.
//   w  vertical load on the purlin, kN/m;  th  slope, degrees;  L  distance between trusses, m;  Sx, Sy  section moduli, 10^3 mm^3
// Pure function. wn, wt, loads square to the roof and down the slope, kN/m;  s0, s1, largest bending stress without and with the sag rod, MPa;  T, pull of the purlin on the sag rod, kN.
export function roofPurlin({ w, th, L, Sx, Sy }) {
  if (!([w, th, L, Sx, Sy].every((x) => Number.isFinite(x) && x > 0) && th < 90)) throw new RangeError('inputs out of range');
  const t = (th * Math.PI) / 180; const wn = w * Math.cos(t); const wt = w * Math.sin(t); const Mx = (wn * L * L) / 8; const My = (wt * L * L) / 8;
  return { wn, wt, Mx, My, s0: 1000 * (Mx / Sx + My / Sy), s1: 1000 * (Mx / Sx + My / 4 / Sy), T: 0.625 * wt * L };
}
