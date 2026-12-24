// Single lacing of flat bars on both faces of a built-up column (NSCP 2015, Section 505.6: shear of 2 percent, slenderness 140). LRFD, phi = 0.90, E = 200 GPa.
//   P  design strength of the column, kN;  a  distance of the bolt lines, w  width, t  thickness of a bar, mm;  q  angle with the axis of the column, degrees;  Fy  MPa
// Pure function. F, force in a bar, kN;  l  mm;  tm, least thickness, mm;  Pd, design compressive strength of the bar, kN.
export function laceBars({ P, a, w, t, q, Fy }) {
  if (!([P, a, w, t, q, Fy].every((x) => Number.isFinite(x) && x > 0) && q < 90)) throw new RangeError('inputs out of range');
  const s = Math.sin((q * Math.PI) / 180); const V = 0.02 * P; const l = a / s; const rad = t / Math.sqrt(12); const sl = l / rad; const Fe = (Math.PI ** 2 * 200000) / (sl * sl); const Fcr = Fy / Fe <= 2.25 ? 0.658 ** (Fy / Fe) * Fy : 0.877 * Fe; return { V, F: V / (2 * s), l, tm: (l * Math.sqrt(12)) / 140, rad, sl, Fe, Fcr, Pd: (0.9 * Fcr * w * t) / 1000 };
}
