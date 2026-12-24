// Stage 3 checks for js/models/roadForce.js.
import { roadForce } from '../../js/models/roadForce.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 1400 kg, 60 km/h, 80 m: 8.872889 at the top, 18.595111 in the dip; at 30 deg on the hill 1.4(8.495709 - 3.472222) = 7.032882
  const h = roadForce({ m: 1400, V: 60, R: 80, s: 30 });
  near(h.top, 8.87288888892, 'top', 1e-05); near(h.dip, 18.59511111108, 'dip', 1e-05); near(h.N, 7.032881784495482, 'N', 1e-05); near(h.Vf, 100.85141545858441, 'Vf', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { m: u(800, 3000), V: u(20, 80), R: u(60, 200), s: u(-30, 90) }; let r; try { r = roadForce(v); } catch { continue; }
    const c = roadForce({ ...v, s: 0 }); near(c.raw, r.W - (v.m * r.a) / 1000, 'top'); const h = roadForce({ ...v, s: 30 }).raw; const d = roadForce({ ...v, s: 30.000001 }).raw; near(d - h, (2 * v.m * r.a) / 1000, 'step where the bend changes side', 1e-4);
  }
  for (const bad of [{ m: 1400, V: 60, R: 80, s: 100 }]) { let threw = false; try { roadForce(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
