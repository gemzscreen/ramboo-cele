// Round plate that closes a hole in the floor of a tank, pulled open by a float on a chain. Air below the hole.
//   D, d  diameters of the float and the plate, m;  Wf, Wp  weights of the float, and of the plate with the chain, kN;  c  length of the chain, m
// Pure function. h1, depth of water at which the chain is tight, h, depth at which the plate lifts, m;  F, water force on the plate then, kN.
export function floatValve({ D, d, Wf, Wp, c }) {
  if (!([D, d, Wf, Wp, c].every((x) => Number.isFinite(x) && x > 0) && d < D)) throw new RangeError('inputs out of range');
  const Af = (Math.PI * D * D) / 4; const Ap = (Math.PI * d * d) / 4; const k = 9.81 * Af; const h = (Wf + Wp + k * c) / (9.81 * (Af - Ap)); return { Af, Ap, h1: c + Wf / k, h, y: h - c, F: 9.81 * Ap * h };
}
