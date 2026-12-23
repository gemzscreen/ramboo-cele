// T-section in sagging bending: a flange on top of a web.
//   b, tf  flange width and thickness   tw, hw  web thickness and height (mm)   M  bending moment (kN·m)
// Pure function. y is measured from the bottom of the web; I in 10^6 mm4; stresses in MPa.
export function teeSection({ b, tf, tw, hw, M }) {
  if (![b, tf, tw, hw, M].every((x) => Number.isFinite(x) && x > 0)) throw new RangeError('invalid section input');
  const A1 = b * tf; const y1 = hw + tf / 2; const A2 = tw * hw; const y2 = hw / 2;
  const y = (A1 * y1 + A2 * y2) / (A1 + A2); const h = hw + tf;
  const I1 = (b * tf ** 3) / 12 + A1 * (y1 - y) ** 2; const I2 = (tw * hw ** 3) / 12 + A2 * (y - y2) ** 2; const I = (I1 + I2) / 1e6;
  return { A1, y1, A2, y2, y, h, I1: I1 / 1e6, I2: I2 / 1e6, I, ft: (M * y) / I, fcTop: (M * (h - y)) / I };
}
