// Stage 3 checks for js/models/slingLeg.js.
import { slingLeg } from '../../js/models/slingLeg.js';
const near = (x, y, tol = 1e-9) => Math.abs(x - y) <= tol * Math.max(1, Math.abs(x), Math.abs(y));
const rejects = (fn, cases, failures) => { for (const bad of cases) { let threw = false; try { fn(bad); } catch { threw = true; } if (!threw) failures.push(`accepted invalid input ${JSON.stringify(bad)}`); } };
const refCheck = (ref, want, failures, tol = 5e-4) => { for (const [k, val] of Object.entries(want)) if (!(Math.abs(ref[k] - val) <= tol * Math.abs(val))) failures.push(`reference instance: ${k} = ${ref[k]}, hand value ${val}`); };

export function check(rng, runs) {
  const failures = [];
  const fail = (msg, v) => { if (failures.length < 10) failures.push(`${msg} for ${JSON.stringify(v)}`); };
  for (let i = 0; i < Math.min(runs, 300); i++) {
    const v = { W: 20 + rng() * 60, th: 30 + rng() * 40, SF: 4 + rng() * 2 };
    const r = slingLeg(v);
    // Joint at the hook: the two legs and the load must sum to zero.
    const a = (v.th * Math.PI) / 180; if (!near(2 * r.T * Math.sin(a), v.W)) fail('vertical equilibrium', v);
    if (!near(r.T ** 2, (v.W / 2) ** 2 + (v.W / 2 / Math.tan(a)) ** 2)) fail('force triangle', v); if (!near(r.B / v.SF, r.T)) fail('safety factor', v);
  }
  // Hand-solved: 23.094 and 115.47 kN.
  refCheck(slingLeg({ W: 40, th: 60, SF: 5 }), { T: 23.094, B: 115.47 }, failures);
  rejects(slingLeg, [{ W: 40, th: 0, SF: 5 }, { W: 40, th: 100, SF: 5 }], failures);
  return failures;
}
