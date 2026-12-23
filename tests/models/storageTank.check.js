// Stage 3 checks for js/models/storageTank.js.
import { storageTank } from '../../js/models/storageTank.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 12,000 people, 200 L, 50 L/s for 3 h, 6 m: avg 2400; swing 624; fire 540; total 1164; D = sqrt(4656/18.8495559) = 15.71655
  const h = storageTank({ pop: 12000, use: 200, Qf: 50, tf: 3, h: 6 });
  near(h.swing, 624, 'swing', 1e-05); near(h.fire, 540, 'fire', 1e-05); near(h.D, 15.71655, 'D', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { pop: u(3000, 40000), use: u(120, 300), Qf: u(20, 90), tf: u(1, 6), h: u(3, 9) }; let r; try { r = storageTank(v); } catch { continue; }
    near((Math.PI * r.D ** 2 * v.h) / 4 - v.Qf * v.tf * 3.6, (0.26 * v.pop * v.use) / 1000, 'volume');
  }
  for (const bad of [{ pop: 12000, use: 200, Qf: 50, tf: 3, h: 0 }]) { let threw = false; try { storageTank(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
