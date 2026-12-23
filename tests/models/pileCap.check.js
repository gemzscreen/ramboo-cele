// Stage 3 checks for js/models/pileCap.js.
import { pileCap } from '../../js/models/pileCap.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 4200 kN, 630 kN.m, 1.2 m, 0.5 m: 700 ± 131.25; 1662.5(0.95) = 1579.375
  const h = pileCap({ P: 4200, M: 630, s: 1.2, c: 0.5 });
  near(h.most, 831.25, 'most', 1e-05); near(h.least, 568.75, 'least', 1e-05); near(h.Mu, 1579.375, 'Mu', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { P: u(2000, 8000), M: u(100, 900), s: u(0.9, 1.6), c: u(0.4, 0.7) }; let r; try { r = pileCap(v); } catch { continue; }
    near(2 * (r.most + r.avg + r.least), v.P, 'vertical forces'); near(2 * r.most * v.s - 2 * r.least * v.s, v.M, 'moments');
  }
  for (const bad of [{ P: 0, M: 630, s: 1.2, c: 0.5 }]) { let threw = false; try { pileCap(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
