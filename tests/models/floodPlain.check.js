// Stage 3 checks for js/models/floodPlain.js.
import { floodPlain } from '../../js/models/floodPlain.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 10 and 20 m, 3 and 2 m, 0.4 m/km, 0.03 and 0.06: 30/15 = 2: 31.7480; 20/21: 6.45335; 38.2014/50 = 0.764027
  const h = floodPlain({ b1: 10, b2: 20, y: 3, h: 2, S: 0.4, n1: 0.03, n2: 0.06 });
  near(h.Q1, 31.74802103936399, 'Q1', 1e-05); near(h.Q2, 6.453310201999069, 'Q2', 1e-05); near(h.V, 0.7640266248272611, 'V', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { b1: u(6, 30), b2: u(10, 80), y: u(3, 6), h: u(1, 2.5), S: u(0.2, 1), n1: u(0.025, 0.04), n2: u(0.045, 0.09) }; let r; try { r = floodPlain(v); } catch { continue; }
    const x = floodPlain({ ...v, S: 4 * v.S }); near(x.Q1 + x.Q2, 2 * (r.Q1 + r.Q2), 'four times the slope'); near(r.V * (r.A1 + r.A2), r.Q1 + r.Q2, 'whole river');
  }
  for (const bad of [{ b1: 10, b2: 20, y: 2, h: 3, S: 0.4, n1: 0.03, n2: 0.06 }]) { let threw = false; try { floodPlain(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
