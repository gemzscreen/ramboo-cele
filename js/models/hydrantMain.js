// Main from an elevated tank to a hydrant, Hazen-Williams. Losses in fittings and the velocity head are left out.
//   h  water in the tank above the hydrant, m;  L  length, m;  D  diameter, mm;  C  roughness coefficient;  Q  flow, L/s
// Pure function. hf, m;  p, pressure at the hydrant, kPa;  still, the same without flow;  Qm, flow that leaves 140 kPa at the hydrant, L/s.
export function hydrantMain({ h, L, D, C, Q }) {
  if (!([h, L, D, C, Q].every((x) => Number.isFinite(x) && x > 0) && 9.81 * h > 140)) throw new RangeError('inputs out of range');
  const f = (10.67 * L) / (C ** 1.852 * (D / 1000) ** 4.87); const hf = f * (Q / 1000) ** 1.852; return { hf, p: 9.81 * (h - hf), still: 9.81 * h, Qm: 1000 * ((h - 140 / 9.81) / f) ** (1 / 1.852) };
}
