// Area under y = 4 + 2 sin x + x/4 between two limits, exactly and by three rules with n equal strips (n even).
//   a, b  limits;  n  strips
// Pure function. f(x);  exact;  mid, rectangles at the middle of each strip;  trap, trapezoids;  simpson;  h, width of a strip.
export function areaUnder({ a, b, n }) {
  if (!(Number.isFinite(a) && Number.isFinite(b) && b > a && Number.isInteger(n) && n >= 2 && n % 2 === 0)) throw new RangeError('inputs out of range');
  const f = (x) => 4 + 2 * Math.sin(x) + x / 4; const F = (x) => 4 * x - 2 * Math.cos(x) + (x * x) / 8; const h = (b - a) / n; let mid = 0; let trap = 0; let simpson = 0;
  for (let i = 0; i <= n; i++) { const y = f(a + i * h); if (i < n) mid += f(a + (i + 0.5) * h) * h; trap += (i === 0 || i === n ? 0.5 : 1) * y * h; simpson += ((i === 0 || i === n ? 1 : i % 2 ? 4 : 2) * y * h) / 3; }
  return { f, exact: F(b) - F(a), mid, trap, simpson, h };
}
