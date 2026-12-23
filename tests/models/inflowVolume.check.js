// Stage 3 checks for js/models/inflowVolume.js.
import { inflowVolume } from '../../js/models/inflowVolume.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 12 + 4t - 0.5t², 1 to 5: 48 + 48 - 20.6666667 = 75.3333333
  const h = inflowVolume({ a: 12, b: 4, c: 0.5, t1: 1, t2: 5 });
  near(h.V, 75.3333333, 'V', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { a: u(5, 20), b: u(2, 6), c: u(0.1, 0.5), t1: u(0, 3), t2: u(4, 9) }; let r; try { r = inflowVolume(v); } catch { continue; }
    const m = (v.t1 + v.t2) / 2; near(((v.t2 - v.t1) / 6) * (r.at(v.t1) + 4 * r.at(m) + r.at(v.t2)), r.V, 'Simpson is exact here');
  }
  for (const bad of [{ a: 12, b: 4, c: 0.5, t1: 5, t2: 1 }]) { let threw = false; try { inflowVolume(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
