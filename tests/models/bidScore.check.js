// Stage 3 checks for js/models/bidScore.js.
import { bidScore } from '../../js/models/bidScore.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 3(10) = 30: 420/70 = 6
  const h = bidScore({ w: 75, a: 76, b: 86, p: 4.2 });
  near(h.f, 70, 'f', 1e-05); near(h.P, 6, 'P', 1e-05);
  let used = 0;
  for (let i = 0; i < runs; i++) {
    const v = { w: u(30, 80), a: u(60, 80), b: u(80, 95), p: u(1, 20) }; let r; try { r = bidScore(v); } catch { continue; }
    used++;
    near(v.w * v.a + (100 - v.w) * 100, v.w * v.b + ((100 - v.w) * 100 * v.p) / r.P, 'same total');
  }
  if (used < runs / 4) failures.push(`only ${used} of ${runs} random inputs were accepted`);
  for (const bad of [{ w: 100, a: 80, b: 85, p: 4 }]) { let threw = false; try { bidScore(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
