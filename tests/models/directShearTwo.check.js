// Stage 3 checks for js/models/directShearTwo.js.
import { directShearTwo } from '../../js/models/directShearTwo.js';
const near = (x, y, tol = 1e-9) => Math.abs(x - y) <= tol * Math.max(1, Math.abs(x), Math.abs(y));
const rejects = (fn, cases, failures) => { for (const bad of cases) { let threw = false; try { fn(bad); } catch { threw = true; } if (!threw) failures.push(`accepted invalid input ${JSON.stringify(bad)}`); } };
const refCheck = (ref, want, failures, tol = 5e-4) => { for (const [k, val] of Object.entries(want)) if (!(Math.abs(ref[k] - val) <= tol * Math.abs(val))) failures.push(`reference instance: ${k} = ${ref[k]}, hand value ${val}`); };

export function check(rng, runs) {
  const failures = [];
  const fail = (msg, v) => { if (failures.length < 10) failures.push(`${msg} for ${JSON.stringify(v)}`); };
  for (let i = 0; i < Math.min(runs, 300); i++) {
    const v = { c0: rng() * 40, p0: 12 + rng() * 25, s1: 40 + rng() * 80, s2: 150 + rng() * 150, s: 30 + rng() * 250 };
    // Make the two tests from a known strength line, then recover it.
    const tan = Math.tan((v.p0 * Math.PI) / 180);
    const r = directShearTwo({ s1: v.s1, t1: v.c0 + v.s1 * tan, s2: v.s2, t2: v.c0 + v.s2 * tan, s: v.s });
    if (!near(r.phi, v.p0, 1e-8) || !near(r.c, v.c0, 1e-8)) fail('strength line was not recovered', v);
    if (!near(r.tf, v.c0 + v.s * tan, 1e-8)) fail('strength on the field plane', v);
  }
  // Hand-solved: tan phi = 0.5, c = 20, tau = 100.
  refCheck(directShearTwo({ s1: 100, t1: 70, s2: 200, t2: 120, s: 160 }), { phi: 26.565, c: 20, tf: 100 }, failures);
  rejects(directShearTwo, [{ s1: 200, t1: 70, s2: 100, t2: 120, s: 160 }, { s1: 100, t1: 120, s2: 200, t2: 70, s: 160 }], failures);
  return failures;
}
