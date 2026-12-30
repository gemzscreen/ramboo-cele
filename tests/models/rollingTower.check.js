// Stage 3 checks for js/models/rollingTower.js.
import { rollingTower } from '../../js/models/rollingTower.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 6 kN, 400 N at 6 m, 2: 2.4 kN m; 9.6/6 = 1.6
  const h = rollingTower({ G: 6, F: 400, H: 6, n: 2 });
  near(h.Mo, 2.4, 'Mo', 1e-05); near(h.b, 1.6, 'b', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { G: u(2, 10), F: u(200, 700), H: u(2, 10), n: u(1.3, 3) }; let r; try { r = rollingTower(v); } catch { continue; }
    near((v.G * r.b) / 2, v.n * r.Mo, 'moments about the outer wheels');
  }
  for (const bad of [{ G: 6, F: 0, H: 6, n: 2 }]) { let threw = false; try { rollingTower(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
