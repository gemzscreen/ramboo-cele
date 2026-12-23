// Rectangular beam with compression steel that does not yield. Steel 420 MPa, Es = 200 GPa; the concrete displaced by the bars is left out.
//   b, d, dp  width, effective depth, depth of the compression steel, mm;  As, Ap  tension and compression steel, mm^2;  fc  MPa
// Pure function. c, neutral axis, mm;  fs, stress in the compression steel, MPa;  design, 0.90 Mn, kN.m, for a tension-controlled section.
export function rcDoubly({ b, d, dp, As, Ap, fc }) {
  if (!([b, d, dp, As, Ap, fc].every((x) => Number.isFinite(x) && x > 0) && dp < d)) throw new RangeError('inputs out of range');
  const beta = fc <= 28 ? 0.85 : Math.max(0.65, 0.85 - (0.05 * (fc - 28)) / 7); const A = 0.85 * fc * b * beta; const B = 600 * Ap - 420 * As; const C = -600 * Ap * dp; const c = (-B + Math.sqrt(B * B - 4 * A * C)) / (2 * A); const fs = (600 * (c - dp)) / c; if (!(fs < 420 && c < 0.375 * d)) throw new RangeError('compression steel yields, or the section is not tension-controlled');
  const a = beta * c; const Cc = (0.85 * fc * b * a) / 1000; const Cs = (Ap * fs) / 1000; return { beta, c, a, fs, Cc, Cs, T: 0.42 * As, design: (0.9 * (Cc * (d - a / 2) + Cs * (d - dp))) / 1000 };
}
