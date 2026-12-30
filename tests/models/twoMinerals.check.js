// Stage 3 checks for js/models/twoMinerals.js.
import { twoMinerals } from '../../js/models/twoMinerals.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 40% of 4, 60% of 2.5, 18 kN/m3: 1/(0.1 + 0.24) = 2.94118; 28.8529/18 - 1 = 0.602941; 18 + 9.81 - 18/2.94118 = 21.69
  const h = twoMinerals({ x: 40, a: 4, b: 2.5, d: 18 });
  near(h.G, 2.941176470588235, 'G', 1e-05); near(h.e, 0.6029411764705881, 'e', 1e-05); near(h.y, 21.69, 'y', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { x: u(5, 60), a: u(3.5, 5.2), b: u(2.6, 2.7), d: u(14, 19) }; let r; try { r = twoMinerals(v); } catch { continue; }
    near(v.d + 9.81 - v.d / r.G, r.y, 'pores as the rest of the volume'); if (r.G <= v.b || r.G >= v.a) failures.push('mean outside its limits');
  }
  for (const bad of [{ x: 40, a: 4, b: 2.5, d: 48 }]) { let threw = false; try { twoMinerals(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
