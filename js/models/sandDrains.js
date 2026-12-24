// Sand drains in a triangular pattern: radial consolidation with equal strain (Barron), no smear.
//   s  spacing, dw  diameter, m;  ch  m^2 per year;  t  months;  Uv  degree reached by upward and downward flow alone, %
// Pure function. de, m;  Ae, area served, m^2;  n;  F;  T, radial time factor;  Ur, U, degrees of consolidation, %.
export function sandDrains({ s, dw, ch, t, Uv }) {
  if (!([s, dw, ch, t, Uv].every((x) => Number.isFinite(x) && x > 0) && 1.05 * s > dw && Uv < 100)) throw new RangeError('inputs out of range');
  const de = 1.05 * s; const n = de / dw; const F = ((n * n) / (n * n - 1)) * Math.log(n) - (3 * n * n - 1) / (4 * n * n); const T = (ch * t) / 12 / (de * de); const Ur = 100 * (1 - Math.exp((-8 * T) / F)); return { de, n, F, T, Ae: (Math.PI * de * de) / 4, Ur, U: 100 - ((100 - Ur) * (100 - Uv)) / 100 };
}
