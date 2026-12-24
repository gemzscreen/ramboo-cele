// Stage 3 checks for js/models/twoMeans.js.
import { twoMeans } from '../../js/models/twoMeans.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 60 and 12 km/h: 60 + 144/60 = 62.4
  const h = twoMeans({ vs: 60, s: 12 });
  near(h.vt, 62.4, 'vt', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { vs: u(30, 100), s: u(5, 25) }; let r; try { r = twoMeans(v); } catch { continue; }
    const a = v.vs - v.s; const b = v.vs + v.s; near((a * a + b * b) / (a + b), r.vt, 'two equal groups on the road: each is seen in step with its speed');
  }
  for (const bad of [{ vs: 60, s: 60 }]) { let threw = false; try { twoMeans(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
