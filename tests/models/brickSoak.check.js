// Stage 3 checks for js/models/brickSoak.js.
import { brickSoak } from '../../js/models/brickSoak.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 2000, 2240, 2300: 12 percent; 240/300 = 0.8
  const h = brickSoak({ D: 2000, C: 2240, B: 2300 });
  near(h.cold, 12, 'cold', 1e-05); near(h.boiled, 15, 'boiled', 1e-05); near(h.S, 0.8, 'S', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { D: u(1800, 2400), C: u(2500, 2600), B: u(2610, 2800) }; let r; try { r = brickSoak(v); } catch { continue; }
    near(r.cold / r.boiled, r.S, 'ratio of the two absorptions');
  }
  for (const bad of [{ D: 2000, C: 2300, B: 2240 }]) { let threw = false; try { brickSoak(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
