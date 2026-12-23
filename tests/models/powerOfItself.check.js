// Stage 3 checks for js/models/powerOfItself.js.
import { powerOfItself } from '../../js/models/powerOfItself.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 2 and 2.5: 2(9.8821177) = 19.764235; times 1.9162907 = 37.874021
  const h = powerOfItself({ k: 2, x: 2.5 });
  near(h.y, 19.764235, 'y', 1e-05); near(h.s, 37.874021, 's', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { k: u(1, 6), x: u(1.2, 3) }; let r; try { r = powerOfItself(v); } catch { continue; }
    const d = 1e-5; near(r.s, (v.k * (v.x + d) ** (v.x + d) - v.k * (v.x - d) ** (v.x - d)) / (2 * d), 'difference', 1e-5);
  }
  for (const bad of [{ k: 2, x: 0 }]) { let threw = false; try { powerOfItself(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
