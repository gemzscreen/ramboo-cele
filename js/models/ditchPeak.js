// Peak runoff with the time of concentration from Kirpich's formula.
//   L  longest path, m;  S  slope, m/m;  C  runoff coefficient;  A  hectares;  a, b  of the rain formula i = a/(t + b), mm/h with t in minutes
// Pure function. t, minutes;  i, mm/h;  Q, m^3/s.
export function ditchPeak({ L, S, C, A, a, b }) {
  if (!([L, S, C, A, a, b].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const t = 0.0195 * L ** 0.77 * S ** -0.385; const i = a / (t + b); return { t, i, Q: (C * i * A) / 360 };
}
