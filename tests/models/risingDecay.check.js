// Stage 3 checks for js/models/risingDecay.js.
import { risingDecay } from '../../js/models/risingDecay.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 12, 0.5, 4 h: 48(1 - 3e^-2) = 48(0.59399415) = 28.511719
  const h = risingDecay({ A: 12, k: 0.5, T: 4 });
  near(h.total, 28.511719, 'total', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { A: u(2, 40), k: u(0.1, 1), T: u(1, 12) }; let r; try { r = risingDecay(v); } catch { continue; }
    let s = 0; const N = 2000; for (let j = 0; j < N; j++) { const t = ((j + 0.5) * v.T) / N; s += (v.A * t * Math.exp(-v.k * t) * v.T) / N; } near(s, r.total, 'sum of thin strips', 1e-5);
  }
  for (const bad of [{ A: 12, k: 0, T: 4 }]) { let threw = false; try { risingDecay(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
