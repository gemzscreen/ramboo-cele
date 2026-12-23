// Braced cut in soft to medium clay, Peck's pressure diagram: a rise over the top quarter, then uniform to the bottom.
//   H  depth, m;  c  undrained shear strength, kPa;  g  unit weight, kN/m^3;  s  level spacing of the struts, m
// Pure function. N, stability number;  p, greatest pressure, kPa;  P, load on all struts of one line, kN;  Hc, depth at which N reaches 4, m.
export function clayCut({ H, c, g, s }) {
  if (!([H, c, g, s].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const N = (g * H) / c; if (!(N > 4)) throw new RangeError('stiff clay has another diagram'); const p = Math.max(g * H - 4 * c, 0.3 * g * H); return { N, p, P: 0.875 * p * H * s, Hc: (4 * c) / g };
}
