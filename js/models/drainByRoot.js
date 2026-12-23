// Tank that drains by dh/dt = -k sqrt(h).
//   H  first depth, h  later depth, m;  t  minutes between them
// Pure function. k, m^0.5 a minute;  T, minutes from the start until empty;  left, minutes from the second reading.
export function drainByRoot({ H, h, t }) {
  if (!([H, h, t].every((x) => Number.isFinite(x) && x > 0) && h < H)) throw new RangeError('inputs out of range');
  const k = (2 * (Math.sqrt(H) - Math.sqrt(h))) / t; const T = (2 * Math.sqrt(H)) / k; return { k, T, left: T - t };
}
