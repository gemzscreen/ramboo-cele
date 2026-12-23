// Stage 3 checks for js/models/poissonOver.js.
import { poissonOver } from '../../js/models/poissonOver.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 36 an hour in 5 minutes: mean 3; more than 2: 1 - e^-3(1 + 3 + 4.5) = 57.6809919%.
  const h = poissonOver({ rate: 36, t: 5, k: 2 }); near(h.mean, 3, 'mean'); near(h.more, 57.6809919, 'more');
  for (let i = 0; i < Math.min(runs, 200); i++) { const v = { rate: u(6, 120), t: 1 + Math.floor(5 * rng()), k: 1 + Math.floor(5 * rng()) }; const r = poissonOver(v); const m = (v.rate * v.t) / 60; let f = 1; for (let j = 2; j <= v.k; j++) f *= j; const n = 2000; const s = m / n; let area = 0; for (let j = 0; j <= n; j++) { const x = j * s; area += (j === 0 || j === n ? 1 : j % 2 ? 4 : 2) * x ** v.k * Math.exp(-x); } near(r.more, (100 * area * s) / (3 * f), 'gamma integral', 1e-5); }
  for (const bad of [{ rate: 36, t: 5, k: 2.5 }]) { let threw = false; try { poissonOver(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
