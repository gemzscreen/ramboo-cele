// Storage length of a left-turn lane for twice the mean arrivals of a cycle, car 7 m, truck 14 m.
//   q  left-turning vehicles an hour;  C  cycle, s;  p  share of trucks, %
// Pure function. L, length, m.
export function turnBay({ q, C, p }) {
  if (!([q, C, p].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  return { L: (2 * 7 * q * C * (1 + p / 100)) / 3600 };
}
