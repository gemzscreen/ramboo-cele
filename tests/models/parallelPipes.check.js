// Stage 3 checks for js/models/parallelPipes.js.
import { parallelPipes } from '../../js/models/parallelPipes.js';
const near = (x, y, tol = 1e-9) => Math.abs(x - y) <= tol * Math.max(1, Math.abs(x), Math.abs(y));
const rejects = (fn, cases, failures) => { for (const bad of cases) { let threw = false; try { fn(bad); } catch { threw = true; } if (!threw) failures.push(`accepted invalid input ${JSON.stringify(bad)}`); } };
const refCheck = (ref, want, failures, tol = 5e-4) => { for (const [k, val] of Object.entries(want)) if (!(Math.abs(ref[k] - val) <= tol * Math.abs(val))) failures.push(`reference instance: ${k} = ${ref[k]}, hand value ${val}`); };

export function check(rng, runs) {
  const failures = [];
  const fail = (msg, v) => { if (failures.length < 10) failures.push(`${msg} for ${JSON.stringify(v)}`); };
  for (let i = 0; i < Math.min(runs, 300); i++) {
    const v = { Q: 20 + rng() * 200, L1: 100 + rng() * 900, D1: 100 + rng() * 250, L2: 100 + rng() * 900, D2: 100 + rng() * 250, f: 0.015 + rng() * 0.015 };
    const r = parallelPipes(v);
    if (!near(r.Q1 + r.Q2, v.Q)) fail('flows do not add up', v);
    // The head loss of each pipe from h = 8 f L Q^2/(pi^2 g D^5) must be the same.
    const h = (L, D, Q) => (8 * v.f * L * (Q / 1000) ** 2) / (Math.PI ** 2 * 9.81 * (D / 1000) ** 5);
    if (!near(h(v.L1, v.D1, r.Q1), r.hf) || !near(h(v.L2, v.D2, r.Q2), r.hf)) fail('head losses differ', v);
    if (!near(r.V2, r.Q2 / 1000 / ((Math.PI * (v.D2 / 1000) ** 2) / 4))) fail('velocity in pipe 2', v);
  }
  // Hand-solved: 74.379 L/s, 8.571 m, 1.4498 m/s.
  refCheck(parallelPipes({ Q: 100, L1: 300, D1: 200, L2: 600, D2: 150, f: 0.02 }), { Q1: 74.379, hf: 8.571, V2: 1.4498 }, failures);
  rejects(parallelPipes, [{ Q: 0, L1: 300, D1: 200, L2: 600, D2: 150, f: 0.02 }, { Q: 100, L1: 300, D1: 200, L2: 600, D2: 150, f: 0 }], failures);
  return failures;
}
