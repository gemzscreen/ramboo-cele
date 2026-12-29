// Stage 3 checks for js/models/girderStages.js.
import { girderStages } from '../../js/models/girderStages.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // By hand: 2400 kN, 300 mm, 20 m: P/A = 6.64820; Mg = 433.2; net 720 − 433.2 = 286.8 kN.m: bottom +2.83010, top −3.45108; later 1920 kN, w 16: 5.31856, net 576 − 1233.2 = −657.2: bottom −6.48514, top +7.90806
  const h = girderStages({ P: 2400, e: 300, w: 16, loss: 20, L: 20 }); near(h.b1, 9.4783, 'yard bottom', 1e-4); near(h.t1, 3.19712, 'yard top', 1e-4); near(h.b2, -1.16658, 'later bottom', 1e-4); near(h.t2, 13.22662, 'later top', 1e-4);
  for (let i = 0; i < runs; i++) { const v = { P: u(1000, 4500), e: u(0, 420), w: u(0, 40), loss: u(0, 30), L: u(12, 30) }; const r = girderStages(v); const mean = (b, t) => (b * 628 + t * 515) / 1143; near(mean(r.b1, r.t1), v.P / 361, 'P/A'); near(mean(r.b2, r.t2), r.Pe / 361, 'Pe/A'); }
  let threw = false; try { girderStages({ P: 0, e: 1, w: 1, loss: 1, L: 1 }); } catch { threw = true; } if (!threw) failures.push('accepted bad input');
  return failures;
}
