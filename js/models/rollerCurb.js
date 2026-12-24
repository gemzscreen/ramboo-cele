// Roller pulled over a step by a force at its axle, at the moment it leaves the ground.
//   W  weight, kN;  D  diameter, c  height of the step, mm
// Pure function. P, level force, Pm, least force, kN;  q, angle of the least force above level, degrees.
export function rollerCurb({ W, D, c }) {
  if (!([W, D, c].every((x) => Number.isFinite(x) && x > 0) && c < D / 2)) throw new RangeError('inputs out of range');
  const R = D / 2; const y = R - c; const x = Math.sqrt(R * R - y * y); return { x, y, P: (W * x) / y, Pm: (W * x) / R, q: (Math.atan2(x, y) * 180) / Math.PI };
}
