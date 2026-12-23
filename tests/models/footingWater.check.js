// Stage 3 checks for js/models/footingWater.js.
import { footingWater } from '../../js/models/footingWater.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: B 2, D 1.5, 17 and 19.81, c 10: 372 + 573.75 + 334.9 = 1280.65; third term 197 gives 1142.75; 372 + 337.5 + 197 = 906.5
  const h = footingWater({ B: 2, D: 1.5, g: 17, gsat: 19.81, c: 10 });
  near(h.deep, 1280.65, 'deep', 1e-05); near(h.base, 1142.75, 'base', 1e-05); near(h.top, 906.5, 'top', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { B: u(1, 3), D: u(0.8, 2.5), g: u(16, 18.5), gsat: u(18.6, 21), c: u(0, 25) }; let r; try { r = footingWater(v); } catch { continue; }
    near(r.deep - r.base, 9.85 * v.B * (v.g - r.sub), 'below the base'); near(r.base - r.top, 22.5 * v.D * (v.g - r.sub), 'above the base');
  }
  for (const bad of [{ B: 2, D: 1.5, g: 17, gsat: 9, c: 10 }]) { let threw = false; try { footingWater(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
