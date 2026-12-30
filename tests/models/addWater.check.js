// Stage 3 checks for js/models/addWater.js.
import { addWater } from '../../js/models/addWater.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 18 kN, 12%, 2.7: 16.0714; 0.648080; 19.9294; 196.677
  const h = addWater({ g: 18, w: 12, G: 2.7 });
  near(h.e, 0.64808, 'e', 1e-05); near(h.gs, 19.929047619047616, 'gs', 1e-05); near(h.A, 196.64093976020587, 'A', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { g: u(15, 20), w: u(4, 20), G: u(2.6, 2.75) }; let r; try { r = addWater(v); } catch { continue; }
    const vs = r.gd / (9.81 * v.G); const vw = (r.gd * v.w) / 981; near(1000 * (1 - vs - vw), r.A, 'air replaced by water'); near(r.S / 100, vw / (1 - vs), 'saturation');
  }
  for (const bad of [{ g: 28, w: 2, G: 2.7 }]) { let threw = false; try { addWater(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
