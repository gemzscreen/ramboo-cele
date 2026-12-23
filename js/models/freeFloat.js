// Network: A first, then B and C side by side; D after both B and C, E after C alone; the work ends when D and E end. Days.
//   a, b, c, d, e  durations
// Pure function. T, whole duration;  FF, free float of B;  TF, its total float;  slackD, total float of D.
export function freeFloat({ a, b, c, d, e }) {
  if (!([a, b, c, d, e].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const startD = a + Math.max(b, c); const T = Math.max(startD + d, a + c + e); const slackD = T - d - startD; const FF = startD - (a + b); return { startD, T, FF, slackD, TF: FF + slackD };
}
