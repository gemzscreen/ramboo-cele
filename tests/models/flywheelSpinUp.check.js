// Stage 3 checks for js/models/flywheelSpinUp.js.
import { flywheelSpinUp } from '../../js/models/flywheelSpinUp.js';
const near = (x, y, tol = 1e-9) => Math.abs(x - y) <= tol * Math.max(1, Math.abs(x), Math.abs(y));
const rejects = (fn, cases, failures) => { for (const bad of cases) { let threw = false; try { fn(bad); } catch { threw = true; } if (!threw) failures.push(`accepted invalid input ${JSON.stringify(bad)}`); } };
const refCheck = (ref, want, failures, tol = 5e-4) => { for (const [k, val] of Object.entries(want)) if (!(Math.abs(ref[k] - val) <= tol * Math.abs(val))) failures.push(`reference instance: ${k} = ${ref[k]}, hand value ${val}`); };

export function check(rng, runs) {
  const failures = [];
  const fail = (msg, v) => { if (failures.length < 10) failures.push(`${msg} for ${JSON.stringify(v)}`); };
  for (let i = 0; i < Math.min(runs, 400); i++) {
    const v = { m: 5 + rng() * 200, R: 0.1 + rng(), Tq: 1 + rng() * 100, N: 50 + rng() * 1500 };
    const r = flywheelSpinUp(v);
    // Work of the torque over the angle turned equals the kinetic energy gained.
    const angle = (r.w / 2) * r.t;
    if (!near(v.Tq * angle, 0.5 * (0.5 * v.m * v.R ** 2) * r.w ** 2)) fail('work done is not the kinetic energy', v);
  }
  // Hand-solved: I = 4; alpha = 5; w = 31.416; t = 6.283 s.
  refCheck(flywheelSpinUp({ m: 50, R: 0.4, Tq: 20, N: 300 }), { I: 4, alpha: 5, t: 6.28319 }, failures);
  rejects(flywheelSpinUp, [{ m: 0, R: 0.4, Tq: 20, N: 300 }, { m: 50, R: 0.4, Tq: NaN, N: 300 }], failures);
  return failures;
}
