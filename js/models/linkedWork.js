// Three activities that overlap, each done without a break, tied by lags.
//   a, b, c  durations;  S  days from the start of one to the start of the next;  F  days from the end of one to the end of the next
// Pure function. e2, end of the second;  s2, its start;  T, end of the third, all in days.
export function linkedWork({ a, b, c, S, F }) {
  if (!([a, b, c, S, F].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const e2 = Math.max(S + b, a + F); const s2 = e2 - b; const e3 = Math.max(s2 + S + c, e2 + F); return { e2, s2, s3: e3 - c, T: e3 };
}
