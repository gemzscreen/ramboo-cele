// Fast crew that follows a slow crew along a line: how much later it may start.
//   L  m;  a  slow crew, b  fast crew, m/day;  B  least time between them at any point, days
// Pure function. ta, tb, times of the crews, D, start of the second crew after the first, T, whole time, days.
export function crewLag({ L, a, b, B }) {
  if (!([L, a, b, B].every((x) => Number.isFinite(x) && x > 0) && b > a)) throw new RangeError('inputs out of range');
  const ta = L / a; const tb = L / b; return { ta, tb, D: ta + B - tb, T: ta + B };
}
