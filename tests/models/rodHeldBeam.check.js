// Stage 3 checks for js/models/rodHeldBeam.js.
import { rodHeldBeam } from '../../js/models/rodHeldBeam.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 20 kN/m, 4 m, rod 3 m of 16 mm, I 120: 26.6666667/(0.888888889 + 0.0746038793) = 27.6770802; 160 - 110.708321 = 49.2916790; 2.06481756
  const h = rodHeldBeam({ w: 20, L: 4, Lr: 3, d: 16, I: 120 });
  near(h.T, 27.6770802, 'T', 1e-05); near(h.M, 49.291679, 'M', 1e-05); near(h.drop, 2.0648176, 'drop', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { w: u(8, 40), L: u(2, 7), Lr: u(1, 6), d: u(10, 32), I: u(40, 500) }; let r; try { r = rodHeldBeam(v); } catch { continue; }
    near(r.free - r.T * r.perKN, r.drop, 'the end moves with the rod'); near(rodHeldBeam({ ...v, d: 5000 }).T, (3 * v.w * v.L) / 8, 'stiff rod: propped cantilever', 1e-3);
  }
  for (const bad of [{ w: 20, L: 4, Lr: 0, d: 16, I: 120 }]) { let threw = false; try { rodHeldBeam(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
