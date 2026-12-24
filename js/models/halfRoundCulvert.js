// Half-round shell on the bed of a lake, dry inside.
//   R  outer radius, L  length, H  water above the crown, m
// Pure function. Fh, level force on one side, Fv, downward force on the whole shell, F, resultant on one half, kN;  q, its slope, degrees.
export function halfRoundCulvert({ R, L, H }) {
  if (!([R, L, H].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const Fh = 9.81 * L * R * (H + R / 2); const Fv = 9.81 * L * (2 * R * (H + R) - (Math.PI * R * R) / 2); return { Fh, Fv, F: Math.hypot(Fh, Fv / 2), q: (Math.atan2(Fv / 2, Fh) * 180) / Math.PI };
}
