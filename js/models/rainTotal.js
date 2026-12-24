// Rain whose intensity falls as i = a/(t + b).
//   a  mm;  b, T  h
// Pure function. P, depth of the rain from 0 to T, mm;  i0, i1, intensity at the start and at the end, mm/h.
export function rainTotal({ a, b, T }) {
  if (!([a, b, T].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  return { P: a * Math.log((T + b) / b), i0: a / b, i1: a / (T + b) };
}
