// Direction carried down a shaft with two hanging wires: sideways error at the end of the tunnel.
//   D  distance between the wires, m;  e  sideways standard error of each wire, mm;  L  length of the tunnel, km
// Pure function. s, standard error at the end, mm;  a, error of the direction, seconds.
export function shaftWires({ D, e, L }) {
  if (!([D, e, L].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const q = (Math.SQRT2 * e) / (1000 * D); return { q, a: (q * 648000) / Math.PI, s: q * L * 1e6 };
}
