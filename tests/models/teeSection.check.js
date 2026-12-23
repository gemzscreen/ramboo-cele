// Stage 3 checks for js/models/teeSection.js.
import { teeSection } from '../../js/models/teeSection.js';
const near = (x, y, tol = 1e-9) => Math.abs(x - y) <= tol * Math.max(1, Math.abs(x), Math.abs(y));
const rejects = (fn, cases, failures) => { for (const bad of cases) { let threw = false; try { fn(bad); } catch { threw = true; } if (!threw) failures.push(`accepted invalid input ${JSON.stringify(bad)}`); } };
const refCheck = (ref, want, failures, tol = 5e-4) => { for (const [k, val] of Object.entries(want)) if (!(Math.abs(ref[k] - val) <= tol * Math.abs(val))) failures.push(`reference instance: ${k} = ${ref[k]}, hand value ${val}`); };

export function check(rng, runs) {
  const failures = [];
  const fail = (msg, v) => { if (failures.length < 10) failures.push(`${msg} for ${JSON.stringify(v)}`); };
  for (let i = 0; i < Math.min(runs, 300); i++) {
    const v = { b: 120 + rng() * 120, tf: 30 + rng() * 30, tw: 30 + rng() * 30, hw: 120 + rng() * 120, M: 4 + rng() * 30 };
    const r = teeSection(v);
    // Integrate thin strips, flange and web apart so that no strip crosses the joint.
    const n = 1500; let A = 0; let Q = 0; let I = 0;
    for (const [w, z0, H] of [[v.tw, 0, v.hw], [v.b, v.hw, v.tf]]) for (let j = 0; j < n; j++) { const z = z0 + ((j + 0.5) * H) / n; const dA = (w * H) / n; A += dA; Q += dA * z; I += dA * z * z; }
    const y = Q / A; I = (I - A * y * y) / 1e6;
    if (!near(y, r.y, 1e-6) || !near(I, r.I, 1e-4)) fail('strips disagree', v);
    if (!near((v.M * y) / I, r.ft, 1e-4) || !near((v.M * (v.hw + v.tf - y)) / I, r.fcTop, 1e-4)) fail('stresses', v);
  }
  // Hand-solved: y = 130; I = 58.133; f = 5(130)/58.133 = 11.181.
  refCheck(teeSection({ b: 200, tf: 40, tw: 50, hw: 160, M: 5 }), { y: 130, I: 58.133, ft: 11.181 }, failures);
  rejects(teeSection, [{ b: 200, tf: 40, tw: 50, hw: 0, M: 5 }, { b: 200, tf: 40, tw: 50, hw: 160, M: -5 }], failures);
  return failures;
}
