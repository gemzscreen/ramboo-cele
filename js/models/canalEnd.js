// Flow over the end of a nearly level rectangular canal: the depth at the edge is 0.715 of the critical depth.
//   b  width, m;  y  depth at the edge, mm
// Pure function. yc, critical depth, mm;  Q, m^3/s;  V, mean speed at the edge, m/s;  E, energy at the critical depth, m.
export function canalEnd({ b, y }) {
  if (!([b, y].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const yc = y / 0.715; const Q = b * Math.sqrt(9.81 * (yc / 1000) ** 3); return { yc, Q, V: (1000 * Q) / (b * y), E: (1.5 * yc) / 1000 };
}
