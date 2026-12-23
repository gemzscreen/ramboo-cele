// Stage 3 checks for js/models/proctorPoint.js.
import { proctorPoint } from '../../js/models/proctorPoint.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 1.9 kg of soil, w = 14%, Gs = 2.7: moist 19.744703, dry 17.319915; solids 1.6666667 kg take 0.6172840 L, water 0.2333333 L of 0.3267160 L of voids: S = 71.417775%.
  // Field 19.2/1.12 = 17.142857, relative compaction 98.977720%.
  const h = proctorPoint({ M: 6.1, M0: 4.2, w: 14, Gs: 2.7, gf: 19.2, wf: 12 });
  near(h.dry, 17.319915, 'dry'); near(h.S, 71.417775, 'S'); near(h.RC, 98.97772, 'RC');
  for (let i = 0; i < runs; i++) {
    const v = { M: u(5.9, 6.2), M0: 4.2, w: u(8, 20), Gs: u(2.6, 2.8), gf: u(16, 21), wf: u(6, 20) }; const r = proctorPoint(v);
    // Masses and volumes in the mold, in kg and L.
    const solids = (v.M - 4.2) / (1 + v.w / 100); const voids = 0.944 - solids / v.Gs; near(r.S, (100 * (v.M - 4.2 - solids)) / voids, 'S'); near(r.dry, (solids * 9.81) / 0.944, 'dry');
    near(((r.RC / 100) * r.dry * (100 + v.wf)) / 100, v.gf, 'field');
  }
  for (const bad of [{ M: 4, M0: 4.2, w: 14, Gs: 2.7, gf: 19.2, wf: 12 }]) { let threw = false; try { proctorPoint(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
