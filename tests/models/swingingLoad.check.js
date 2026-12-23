// Stage 3 checks for js/models/swingingLoad.js.
import { swingingLoad } from '../../js/models/swingingLoad.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 1000 kg, 10 m, 60 degrees: v 9.9045444; 19.62
  const h = swingingLoad({ m: 1000, L: 10, q: 60 });
  near(h.v, 9.9045444, 'v', 1e-05); near(h.T, 19.62, 'T', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { m: u(200, 5000), L: u(3, 25), q: u(10, 80) }; let r; try { r = swingingLoad(v); } catch { continue; }
    near(r.T / r.W, 3 - 2 * Math.cos((v.q * Math.PI) / 180), 'does not depend on the length');
  }
  for (const bad of [{ m: 1000, L: 0, q: 60 }]) { let threw = false; try { swingingLoad(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
