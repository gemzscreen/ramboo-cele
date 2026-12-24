// Stage 3 checks for js/models/levelForStorage.js.
import { levelForStorage } from '../../js/models/levelForStorage.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 20, 50, 100 at 2 m steps, 72.5 wanted: 10s^2 + 20s = 52.5, s = 1.5, 3 m
  const h = levelForStorage({ h: 2, S0: 20, S1: 50, S2: 100, S: 72.5 });
  near(h.a, 30, 'a', 1e-05); near(h.b, 20, 'b', 1e-05); near(h.s, 1.5, 's', 1e-05); near(h.z, 3, 'z', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { h: u(1, 4), S0: u(5, 20), S1: u(35, 45), S2: u(90, 130), S: u(50, 85) }; let r; try { r = levelForStorage(v); } catch { continue; }
    near(v.S0 + r.s * r.a + (r.s * (r.s - 1) * r.b) / 2, v.S, 'storage at this level'); if (r.s < 1 || r.s > 2) failures.push('between the upper two levels');
  }
  for (const bad of [{ h: 2, S0: 20, S1: 50, S2: 80, S: 72 }]) { let threw = false; try { levelForStorage(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
