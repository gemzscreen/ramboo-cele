// Stage 3 checks for js/models/continuousGrowth.js.
import { continuousGrowth } from '../../js/models/continuousGrowth.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 500 to 800 at 8%: ln 1.6 = 0.4700036; 5.875045 years
  const h = continuousGrowth({ P: 500, F: 800, r: 8 });
  near(h.t, 5.875045365571696, 't', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { P: u(100, 500), F: u(550, 1500), r: u(3, 14) }; let r; try { r = continuousGrowth(v); } catch { continue; }
    near(v.P * (1 + r.e / 100) ** r.t, v.F, 'sum by the effective rate');
  }
  for (const bad of [{ P: 800, F: 500, r: 8 }]) { let threw = false; try { continuousGrowth(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
