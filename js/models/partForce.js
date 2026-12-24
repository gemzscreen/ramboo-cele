// Earthquake force on equipment bolted to a building, NSCP 2015 section 208.7 (a_p = 1.0, R_p = 3.0), and the pull on its bolts.
//   W  equipment, kN;  Ca;  I  importance;  hx  floor, hr  roof, c  center of the tank above the roof, s  between the two rows of bolts, m;  two bolts in a row
// Pure function. F1, force on the floor hx, F2, on the roof, T, pull on a bolt on the roof with 0.9 of the weight, kN;  lo, hi, limits on the force, kN.
export function partForce({ W, Ca, I, hx, hr, c, s }) {
  if (!([W, Ca, I, hx, hr, c, s].every((x) => Number.isFinite(x) && x > 0) && hx <= hr)) throw new RangeError('inputs out of range');
  const lo = 0.7 * Ca * I * W; const hi = 4 * Ca * I * W; const at = (x) => Math.min(hi, Math.max(lo, ((Ca * I) / 3) * (1 + (3 * x) / hr) * W)); const F2 = at(hr); return { lo, hi, F1: at(hx), F2, Mo: F2 * c, Mr: (0.9 * W * s) / 2, T: (F2 * c - (0.9 * W * s) / 2) / (2 * s) };
}
