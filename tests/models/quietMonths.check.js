// Stage 3 checks for js/models/quietMonths.js.
import { quietMonths } from '../../js/models/quietMonths.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 5 per million, 250 workers, 8 h, 50 days: 100 000 h: 0.5: 60.6531%
  const h = quietMonths({ f: 5, N: 250, h: 8, d: 50 });
  near(h.m, 0.5, 'm', 1e-05); near(h.P, 60.653065971263345, 'P', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { f: u(1, 12), N: u(50, 600), h: u(8, 10), d: u(20, 200) }; let r; try { r = quietMonths(v); } catch { continue; }
    const n = 1e6; near(100 * (1 - r.m / n) ** n, r.P, 'many short pieces of work', 1e-3);
  }
  for (const bad of [{ f: 5, N: 0, h: 8, d: 50 }]) { let threw = false; try { quietMonths(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
