// Concrete cantilever retaining wall per meter: stem 0.4 m, base slab 0.5 m, level dry backfill of 18 kN/m^3 up to the top, concrete 24 kN/m^3. Soil in front of the wall is left out.
//   H  height with the base, m;  B  width of the base, m;  T  toe in front of the stem, m;  phi  friction angle of the fill, degrees;  mu  friction under the base
// Pure function. Pa  push, kN/m;  W  weight, kN/m;  MR, MO  moments about the toe, kN.m/m;  FSO, FSS;  x  of the resultant from the toe, m;  qt, qh  pressure at the two ends of the base, kPa (null when it overturns);  bear, length in contact, m.
export function wallStability({ H, B, T, phi, mu }) {
  if (!([H, B, T, phi, mu].every((x) => Number.isFinite(x) && x > 0) && H > 0.5 && B > T + 0.4 && phi < 90)) throw new RangeError('inputs out of range');
  const Ka = Math.tan(((45 - phi / 2) * Math.PI) / 180) ** 2; const Pa = 9 * H * H * Ka; const heel = B - T - 0.4; const hs = H - 0.5;
  const W1 = 9.6 * hs; const W2 = 12 * B; const W3 = 18 * heel * hs; const W = W1 + W2 + W3; const MR = W1 * (T + 0.2) + (W2 * B) / 2 + W3 * (B - heel / 2); const MO = (Pa * H) / 3; const x = (MR - MO) / W; const e = B / 2 - x;
  let qt = null; let qh = null; let bear = 0;
  if (x > 0) { if (Math.abs(e) <= B / 6) { qt = (W / B) * (1 + (6 * e) / B); qh = (W / B) * (1 - (6 * e) / B); bear = B; } else if (e > 0) { bear = 3 * x; qt = (2 * W) / bear; qh = 0; } else { bear = 3 * (B - x); qh = (2 * W) / bear; qt = 0; } }
  return { Ka, Pa, heel, W, MR, MO, FSO: MR / MO, FSS: (mu * W) / Pa, x, e, qt, qh, bear };
}
