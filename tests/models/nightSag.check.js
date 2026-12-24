// Stage 3 checks for js/models/nightSag.js.
import { nightSag } from '../../js/models/nightSag.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 3% down, 3% up, 120 m: 6(14 400)/540 = 160 m
  const h = nightSag({ g1: 3, g2: 3, S: 120 });
  near(h.A, 6, 'A', 1e-05); near(h.L, 160, 'L', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { g1: u(2, 5), g2: u(2, 5), S: u(80, 180) }; let r; try { r = nightSag(v); } catch { continue; }
    const y = (v.S * v.S * r.A) / (200 * r.L); near(y, 0.6 + v.S * 0.0175, 'the beam meets the road at the end of the sight distance');
  }
  for (const bad of [{ g1: 1, g2: 1, S: 60 }]) { let threw = false; try { nightSag(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
