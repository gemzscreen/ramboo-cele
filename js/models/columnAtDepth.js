// Tied column with equal bars at two faces and a given neutral axis, bars of 415 MPa, Es 200 GPa.
//   b, h  width and depth, dp  bars to the face, mm;  As  bars at each face, mm^2;  fc  up to 28 MPa;  c  neutral axis, mm
// Pure function. a, block, mm;  fs, stress of the far bars (tension positive), f2, of the near bars, MPa;  Cc, Cs, T, kN (Cs less the concrete displaced);  Pn, kN;  Mn, about the middle, kN m;  e, mm.
export function columnAtDepth({ b, h, dp, As, fc, c }) {
  if (!([b, h, dp, As, fc, c].every((x) => Number.isFinite(x) && x > 0) && fc <= 28 && c < h - dp && c > 2 * dp)) throw new RangeError('inputs out of range');
  const d = h - dp; const a = 0.85 * c; const fs = Math.min(415, (600 * (d - c)) / c); const f2 = Math.min(415, (600 * (c - dp)) / c); const Cc = (0.85 * fc * a * b) / 1000; const Cs = (As * (f2 - 0.85 * fc)) / 1000; const T = (As * fs) / 1000; const Pn = Cc + Cs - T; const Mn = (Cc * (h - a)) / 2000 + ((Cs + T) * (h / 2 - dp)) / 1000; return { d, a, fs, f2, Cc, Cs, T, Pn, Mn, e: (1000 * Mn) / Pn };
}
