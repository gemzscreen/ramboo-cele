// Stage 3 checks for js/models/rectChannel.js.
import { rectChannel } from '../../js/models/rectChannel.js';
const near = (x, y, tol = 1e-9) => Math.abs(x - y) <= tol * Math.max(1, Math.abs(x), Math.abs(y));
const rejects = (fn, cases, failures) => { for (const bad of cases) { let threw = false; try { fn(bad); } catch { threw = true; } if (!threw) failures.push(`accepted invalid input ${JSON.stringify(bad)}`); } };
const refCheck = (ref, want, failures, tol = 5e-4) => { for (const [k, val] of Object.entries(want)) if (!(Math.abs(ref[k] - val) <= tol * Math.abs(val))) failures.push(`reference instance: ${k} = ${ref[k]}, hand value ${val}`); };

export function check(rng, runs) {
  const failures = [];
  const fail = (msg, v) => { if (failures.length < 10) failures.push(`${msg} for ${JSON.stringify(v)}`); };
  for (let i = 0; i < Math.min(runs, 300); i++) {
    const v = { b: 1 + rng() * 6, y: 0.3 + rng() * 3, S: 0.2 + rng() * 3, n: 0.011 + rng() * 0.01 };
    const r = rectChannel(v);
    // Chezy with C = R^(1/6)/n gives the same velocity.
    const R = 1 / (1 / v.y + 2 / v.b); const C = R ** (1 / 6) / v.n;
    if (!near(r.V, C * Math.sqrt((R * v.S) / 1000))) fail('velocity disagrees with Chezy', v);
    if (!near(r.Q, r.V * v.b * v.y)) fail('discharge', v);
    // At the critical depth the specific energy is least and equals 1.5 yc.
    const E = (y) => y + r.q ** 2 / (2 * 9.81 * y * y);
    if (!near(E(r.yc), 1.5 * r.yc) || E(r.yc * 1.01) <= E(r.yc) || E(r.yc * 0.99) <= E(r.yc)) fail('critical depth', v);
    if ((r.Fr < 1) !== (v.y > r.yc)) fail('Froude number disagrees with the critical depth', v);
  }
  // Hand-solved: V = 1.7403, Q = 7.8312, yc = 0.8856.
  refCheck(rectChannel({ b: 3, y: 1.5, S: 1, n: 0.015 }), { R: 0.75, V: 1.7403, Q: 7.8312, yc: 0.88565 }, failures);
  rejects(rectChannel, [{ b: 0, y: 1.5, S: 1, n: 0.015 }, { b: 3, y: 1.5, S: 0, n: 0.015 }], failures);
  return failures;
}
