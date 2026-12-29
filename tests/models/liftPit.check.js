// Stage 3 checks for js/models/liftPit.js.
import { liftPit } from '../../js/models/liftPit.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // By hand: 1 L/s in, 4 out, 600 L: 10 min to fill, 600/180 = 3.3333 to empty, 4.5 starts an hour; after 5 min 300 L and 0.3 + 0.25 = 0.55 m
  const h = liftPit({ qi: 1, qp: 4, V: 600, t: 5 }); near(h.tf, 10, 'tf'); near(h.te, 10 / 3, 'te'); near(h.starts, 4.5, 'starts'); near(h.level, 0.55, 'level');
  // 3 in, 2 out, 600 L: full after 3.3333 min, then 60 L a minute: 600 L more at 13.3333 min, 100 L spilled at 15 min.
  near(liftPit({ qi: 3, qp: 2, V: 600, t: 15 }).over, 100, 'spill');
  for (let i = 0; i < runs; i++) { const v = { qi: u(0.2, 3), qp: u(3.1, 8), V: u(100, 1500), t: u(0, 30) }; const r = liftPit(v); near(r.te * v.qp, (r.tf + r.te) * v.qi, 'pumped = inflow'); if (r.vol < -1e-6 || r.vol > v.V + 1e-6) failures.push('level outside the switches'); }
  for (const bad of [{ qi: 0, qp: 4, V: 600, t: 5 }]) { let threw = false; try { liftPit(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
