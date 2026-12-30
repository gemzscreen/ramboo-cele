// Curvature of a singly reinforced beam when the steel yields and at its nominal strength. NSCP 2015 Section 422.2, f'c up to 28 MPa.
//   b, d  width and effective depth, mm;  q  bars of z mm;  f  f'c, y  fy, MPa
// Pure function. A, steel, mm^2;  c, neutral axis at nominal strength, k, at yield (cracked elastic section), mm;  U, Y, curvatures, 1/km;  D, their ratio;  n, modular ratio.
export function ductileBeam({ b, d, q, z, f, y }) {
  if (!([b, d, q, z, f, y].every((x) => Number.isFinite(x) && x > 0) && f <= 28)) throw new RangeError('inputs out of range');
  const A = (q * Math.PI * z * z) / 4; const a = (A * y) / (0.85 * f * b); const c = a / 0.85; const n = 200000 / (4700 * Math.sqrt(f)); const k = (-n * A + Math.sqrt((n * A) ** 2 + 2 * b * n * A * d)) / b; const U = 3000 / c; const Y = (y / 200000 / (d - k)) * 1e6; return { A, a, c, n, k, U, Y, D: U / Y };
}
