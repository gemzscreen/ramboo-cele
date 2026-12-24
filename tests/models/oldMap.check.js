// Stage 3 checks for js/models/oldMap.js.
import { oldMap } from '../../js/models/oldMap.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 81 cm2 at 1 to 1000, 10% shorter: 81/0.81 = 100 cm2: 1 ha
  const h = oldMap({ A: 81, M: 1000, s: 10 });
  near(h.H, 1, 'H', 1e-05); near(h.M2, 1111.111111111111, 'M2', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { A: u(5, 200), M: u(500, 10000), s: u(0.5, 4) }; let r; try { r = oldMap(v); } catch { continue; }
    const a = Math.sqrt(v.A) / (1 - v.s / 100); near((a * v.M) ** 2 / 1e8, r.H, 'side by side');
  }
  for (const bad of [{ A: 0, M: 1000, s: 10 }]) { let threw = false; try { oldMap(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
