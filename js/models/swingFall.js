// Worker on a tight lifeline who slips at the side of the anchor and swings like a pendulum.
//   h  height of the anchor above the harness, x  distance to the side, m
// Pure function. L, length of the line, y, drop to the lowest point, m;  v, speed there, m/s.
export function swingFall({ h, x }) {
  if (!([h, x].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const L = Math.hypot(h, x); const y = L - h; return { L, y, v: Math.sqrt(19.62 * y) };
}
