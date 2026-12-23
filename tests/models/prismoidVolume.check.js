// Stage 3 checks for js/models/prismoidVolume.js.
import { prismoidVolume } from '../../js/models/prismoidVolume.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 20, 30, 46 m2 on 30 m: 5(186) = 930; 990
  const h = prismoidVolume({ A1: 20, Am: 30, A2: 46, L: 30 });
  near(h.V, 930, 'V', 1e-05); near(h.ends, 990, 'ends', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { A1: u(5, 60), Am: u(5, 60), A2: u(5, 60), L: u(20, 60) }; let r; try { r = prismoidVolume(v); } catch { continue; }
    near((r.ends + 2 * r.middle) / 3, r.V, 'mix of the two simple rules');
  }
  for (const bad of [{ A1: 20, Am: 0, A2: 46, L: 30 }]) { let threw = false; try { prismoidVolume(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
