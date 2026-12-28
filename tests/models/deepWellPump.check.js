// Stage 3 checks for js/models/deepWellPump.js.
import { deepWellPump } from '../../js/models/deepWellPump.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // By hand: 5 L/s = 432 m³/day, T 100: 432/628.318531 = 0.687549, times ln 3000 = 8.006368: 5.504773; level 25.504773; P = 9.81(5)(40.504773)/600 = 3.311265
  const h = deepWellPump({ Q: 5, sw: 20, d: 50, T: 100 }); near(h.s, 5.504773, 's', 1e-5); near(h.over, 24.495227, 'over', 1e-5); near(h.P, 3.311265, 'P', 1e-5);
  for (let i = 0; i < runs; i++) {
    const v = { Q: u(1, 15), sw: u(5, 60), d: u(70, 100), T: u(40, 300) }; const r = deepWellPump(v); const [a, b] = [u(1, 100), u(100, 299)];
    near(((r.at(a) - r.at(b)) * 2 * Math.PI * v.T) / Math.log(b / a), 86.4 * v.Q, 'flow from two points'); near(deepWellPump({ ...v, Q: r.Qmax }).over, 5, 'largest flow');
  }
  for (const bad of [{ Q: 0, sw: 20, d: 50, T: 100 }]) { let threw = false; try { deepWellPump(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
