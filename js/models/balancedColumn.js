// Tied rectangular column at the balanced condition, equal steel at the two faces. fy = 415 MPa, Es = 200 GPa, concrete strain 0.003.
//   b, h  width and depth, mm;  dp  face to the center of the bars, mm;  As  steel at each face, mm^2;  fc  MPa, at most 28
// Pure function. c, a, mm;  fs, stress of the compression bars, MPa;  Cc, Cs, T, Pn, kN;  Mn, kN.m;  e, mm. The concrete that the compression bars displace is deducted.
export function balancedColumn({ b, h, dp, As, fc }) {
  if (!([b, h, dp, As, fc].every((x) => Number.isFinite(x) && x > 0) && dp < h / 4 && fc <= 28)) throw new RangeError('inputs out of range');
  const d = h - dp; const c = (600 * d) / 1015; const a = 0.85 * c; const fs = Math.min(415, (600 * (c - dp)) / c); const Cc = (0.85 * fc * b * a) / 1000; const Cs = (As * (fs - 0.85 * fc)) / 1000; const T = (As * 415) / 1000; const Pn = Cc + Cs - T; const Mn = (Cc * (h - a)) / 2000 + ((Cs + T) * (h / 2 - dp)) / 1000;
  return { d, c, a, fs, Cc, Cs, T, Pn, Mn, e: (1000 * Mn) / Pn };
}
