// Yield strength of a deformed bar whose area is found by weighing it.
//   m  mass of the piece, kg;  L  its length, mm;  F  load at yield, kN
// Pure function. A, mean area, mm^2 (steel of 7850 kg/m^3);  d, diameter of a plain bar of this area, mm;  f, MPa.
export function barByWeight({ m, L, F }) {
  if (!([m, L, F].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const A = (m * 1e9) / (7850 * L); return { A, d: Math.sqrt((4 * A) / Math.PI), f: (1000 * F) / A };
}
