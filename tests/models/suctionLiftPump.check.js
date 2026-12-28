// Stage 3 checks for js/models/suctionLiftPump.js.
import { suctionLiftPump } from '../../js/models/suctionLiftPump.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // By hand: 3 L/s in 50 mm: V 1.527887, head 0.118983; pipe 6 m: (3 + 4)(0.118983) = 0.832881; 9.892966 - 3 - 0.832881 = 6.060085; p = -9.81(3 + 0.832881 + 0.118983) = -38.767808
  const h = suctionLiftPump({ z: 3, Q: 3, D: 50 }); near(h.V, 1.527887, 'V', 1e-5); near(h.NPSHa, 6.060085, 'NPSHa', 1e-5); near(h.p, -38.767808, 'p', 1e-5); near(h.NPSHr, 1.95, 'NPSHr');
  for (let i = 0; i < runs; i++) {
    const v = { z: u(-2, 9), Q: u(1, 8), D: u(40, 100) }; const r = suctionLiftPump(v);
    near(r.NPSHa, (r.p + 101.3 - 4.25) / 9.81 + (r.V * r.V) / 19.62, 'from the inlet pressure'); if (r.zmax === null) continue; const w = suctionLiftPump({ ...v, z: r.zmax }); near(w.NPSHa, w.NPSHr, 'highest place', 1e-5);
  }
  for (const bad of [{ z: 3, Q: 0, D: 50 }]) { let threw = false; try { suctionLiftPump(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
