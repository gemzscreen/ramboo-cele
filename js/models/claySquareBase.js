// Square footing on saturated clay loaded fast (phi = 0), Terzaghi: qu = 1.3 c Nc + yD, Nc = 5.7. Safety factor on the net capacity.
//   c  kPa;  D  depth, m;  B  width, m;  y  unit weight, kN/m^3;  n  factor of safety
// Pure function. qu, qa (gross allowable), kPa;  P  load on the base, kN.
export function claySquareBase({ c, D, B, y, n }) {
  if (!([c, D, B, y, n].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const net = 7.41 * c; const q = y * D; return { net, q, qu: net + q, qa: net / n + q, P: (net / n + q) * B * B };
}
