// Newton's method on x^3 - a x - b = 0, from a first guess.
//   a, b  coefficients;  x0  first guess
// Pure function. xs, the guesses, at most nine;  root, the largest real root;  n, steps until two guesses differ by less than 0.0005, or null.
export function newtonWalk({ a, b, x0 }) {
  if (!([a, b, x0].every(Number.isFinite))) throw new RangeError('inputs out of range');
  const f = (x) => x * x * x - a * x - b; const d = (x) => 3 * x * x - a; const xs = [x0]; let n = null;
  for (let j = 1; j <= 8; j++) { const x = xs[j - 1]; if (Math.abs(d(x)) < 1e-9) break; xs.push(x - f(x) / d(x)); if (n === null && Math.abs(xs[j] - x) < 5e-4) n = j; }
  let lo = -20; let hi = 20; for (let x = 20; x > -20; x -= 0.001) if (f(x) <= 0) { lo = x; hi = x + 0.001; break; } for (let j = 0; j < 50; j++) { const c = (lo + hi) / 2; if (f(c) > 0) hi = c; else lo = c; }
  return { xs, x1: xs[1] ?? null, root: (lo + hi) / 2, n, f0: f(x0), d0: d(x0) };
}
