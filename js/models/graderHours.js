// Time of a road grader for a number of passes at two speeds.
//   L  km;  n1, n2  passes at  s1, s2  km/h;  f  share of the hour worked, percent
// Pure function. net, h;  T, h.
export function graderHours({ L, n1, s1, n2, s2, f }) {
  if (!([L, n1, s1, n2, s2, f].every((x) => Number.isFinite(x) && x > 0) && f <= 100)) throw new RangeError('inputs out of range');
  const net = (n1 * L) / s1 + (n2 * L) / s2; return { net, T: (100 * net) / f };
}
