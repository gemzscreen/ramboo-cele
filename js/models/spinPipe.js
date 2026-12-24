// Level pipe with closed ends that turns about an upright axis at its middle, where an open tube holds water.
//   r  closed end from the axis, z  water above the pipe, m;  d  pipe, mm;  N  rpm;  pm  largest allowed pressure, kPa
// Pure function. w, rad/s;  p, pressure at a closed end, kPa;  F, force on it, N;  N2, speed for pm, rpm.
export function spinPipe({ r, z, d, N, pm }) {
  if (!([r, z, d, N, pm].every((x) => Number.isFinite(x) && x > 0) && pm > 9.81 * z)) throw new RangeError('inputs out of range');
  const w = (N * Math.PI) / 30; const p = 9.81 * z + (w * w * r * r) / 2; return { w, p, F: (p * Math.PI * d * d) / 4000, N2: ((Math.sqrt(2 * (pm - 9.81 * z)) / r) * 30) / Math.PI };
}
