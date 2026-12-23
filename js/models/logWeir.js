// Round log across a flume, water up to its top on one side and none on the other.
//   D  diameter, L  length, m;  s  specific gravity of the log
// Pure function. FH, FV, push of the water across and up, W, weight, N, on the floor, F, resultant of the water, kN;  up, its angle above the level, degrees.
export function logWeir({ D, L, s }) {
  if (!([D, L, s].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const FH = (9.81 * D * D * L) / 2; const FV = (9.81 * Math.PI * D * D * L) / 8; const W = (s * 9.81 * Math.PI * D * D * L) / 4; return { FH, FV, W, N: W - FV, F: Math.hypot(FH, FV), up: (Math.atan2(FV, FH) * 180) / Math.PI };
}
