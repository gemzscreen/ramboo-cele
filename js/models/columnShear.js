// Shear strength of the concrete in a column with axial load, and the spacing of its ties (NSCP 2015, 422.5.6 and 422.5.7).
//   b, h, d  mm;  fc, fyt  MPa;  N  compression, T  tension, V  factored shear, kN;  Av  area of the legs, mm^2
// Pure function. Fc, with compression, F0, without axial load, Ft, with tension, all with phi = 0.75, kN;  s, spacing of the ties with tension, mm.
export function columnShear({ b, h, d, fc, fyt, N, T, V, Av }) {
  if (!([b, h, d, fc, fyt, N, T, V, Av].every((x) => Number.isFinite(x) && x > 0) && d < h)) throw new RangeError('inputs out of range');
  const A = b * h; const V0 = (0.17 * Math.sqrt(fc) * b * d) / 1000; const Vt = V0 * (1 - (290 * T) / A); const Vs = V / 0.75 - Vt; if (Vt <= 0 || Vs <= 0) throw new RangeError('too much tension or too little shear');
  return { A, F0: 0.75 * V0, V0, Vt, Vs, Fc: 0.75 * V0 * (1 + (1000 * N) / (14 * A)), Ft: 0.75 * Vt, s: (Av * fyt * d) / (1000 * Vs) };
}
