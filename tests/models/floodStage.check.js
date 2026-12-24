// Stage 3 checks for js/models/floodStage.js.
import { floodStage } from '../../js/models/floodStage.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 10 m wide, 2.5 m deep, 0.4 m/km, 0.03: 25/15 = 1.666667: V = 0.02(1.405721)/0.03 = 0.937147; Q = 23.4287
  const h = floodStage({ b1: 10, b2: 20, y: 2.5, h: 3, S: 0.4, n1: 0.03, n2: 0.06 });
  near(h.V1, 0.9371474058908326, 'V1', 1e-05); near(h.Q, 23.428685147270812, 'Q', 1e-05); near(h.share, 0, 'share', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { b1: u(6, 30), b2: u(10, 100), y: u(0.5, 6), h: u(1, 4), S: u(0.2, 1), n1: 0.03, n2: 0.06 }; let r; try { r = floodStage(v); } catch { continue; }
    near(r.Q1 + r.Q2, r.Q, 'parts'); near(r.V1 * v.b1 * v.y, r.Q1, 'main channel'); const e = 1e-7; const a = floodStage({ ...v, y: v.h - e }); const b = floodStage({ ...v, y: v.h + e }); near(a.Q, b.Q, 'no jump at the bank', 1e-3);
  }
  for (const bad of [{ b1: 10, b2: 20, y: 0, h: 3, S: 0.4, n1: 0.03, n2: 0.06 }]) { let threw = false; try { floodStage(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
