// Stage 3 checks for js/models/limeSubgrade.js.
import { limeSubgrade } from '../../js/models/limeSubgrade.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 75%, 55 and 25: 40(0.275) + 0.6(20) = 23; after 46 and 34: 40(0.23) + 0.6(2) = 10.4; 0.2(1600)(0.05) = 16 kg
  const h = limeSubgrade({ F: 75, LL: 55, PL: 25, LL2: 46, PL2: 34, t: 200, g: 1600, c: 5 });
  near(h.G1, 23, 'G1', 1e-05); near(h.G2, 10.4, 'G2', 1e-05); near(h.m, 16, 'm', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { F: u(50, 95), LL: u(50, 75), PL: u(18, 30), LL2: u(41, 48), PL2: u(25, 31), t: u(150, 300), g: u(1400, 1800), c: u(3, 8) }; let r; try { r = limeSubgrade(v); } catch { continue; }
    const a = limeSubgrade({ ...v, F: 36 }); near(r.G1 - a.G1, (v.F - 36) * (0.2 + 0.005 * (v.LL - 40) + 0.01 * (r.PI - 10)), 'grows evenly with the fines');
  }
  for (const bad of [{ F: 30, LL: 55, PL: 25, LL2: 46, PL2: 34, t: 200, g: 1600, c: 5 }]) { let threw = false; try { limeSubgrade(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
