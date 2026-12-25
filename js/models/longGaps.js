// Cars that arrive at random in one lane: gaps of at least a given time.
//   q  mean flow, veh/h;  T  time needed, s
// Pure function. p, chance that a gap is long enough;  N, such gaps in an hour.
export function longGaps({ q, T }) {
  if (!([q, T].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const p = Math.exp((-q * T) / 3600); return { p, N: q * p };
}
