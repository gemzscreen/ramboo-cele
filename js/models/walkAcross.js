// Green time for a group of people who cross a road.
//   W  width, m;  v  walking speed, m/s;  N  people;  a  time to start, s;  k  time for each person to step off, s
// Pure function. w, walking, q, group, G, total, s.
export function walkAcross({ W, v, N, a, k }) {
  if (!([W, v, N, a, k].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const w = W / v; const q = k * N; return { w, q, G: a + w + q };
}
