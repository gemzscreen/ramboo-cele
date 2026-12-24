// Gusset plate behind a bolted brace: width that works, strength in yielding and in buckling (LRFD, 0.9). K = 0.65, E = 200 GPa.
//   s  between the two rows, l  from the first bolt to the last, t  plate, u  free length behind the last bolts, mm;  Fy  MPa
// Pure function. w, width, mm;  Py, Pb, strengths, kN;  k, slenderness;  Fe, Fc, MPa.
export function whitmore({ s, l, t, u, Fy }) {
  if (!([s, l, t, u, Fy].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const w = s + 2 * l * Math.tan(Math.PI / 6); const Py = (0.9 * Fy * w * t) / 1000; const k = (0.65 * u * Math.sqrt(12)) / t; const Fe = (Math.PI ** 2 * 200000) / (k * k); const Fc = Fy <= 2.25 * Fe ? 0.658 ** (Fy / Fe) * Fy : 0.877 * Fe; return { w, Py, k, Fe, Fc, Pb: (0.9 * Fc * w * t) / 1000 };
}
