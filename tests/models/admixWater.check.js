// Stage 3 checks for js/models/admixWater.js.
import { admixWater } from '../../js/models/admixWater.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 400 kg, 0.4, 1 L per 100 kg, 1.2 kg/L, 30% solids, 5 m3: 20 L with 16.8 kg of water; 800 - 16.8
  const h = admixWater({ C: 400, w: 0.4, a: 1, d: 1.2, s: 30, V: 5 });
  near(h.La, 20, 'La', 1e-05); near(h.wa, 16.8, 'wa', 1e-05); near(h.W, 783.2, 'W', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { C: u(300, 500), w: u(0.3, 0.5), a: u(0.5, 3), d: u(1.05, 1.25), s: u(20, 40), V: u(1, 9) }; let r; try { r = admixWater(v); } catch { continue; }
    near((r.W + r.wa) / (v.C * v.V), v.w, 'ratio');
  }
  for (const bad of [{ C: 400, w: 0.4, a: 1, d: 1.2, s: 100, V: 5 }]) { let threw = false; try { admixWater(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
