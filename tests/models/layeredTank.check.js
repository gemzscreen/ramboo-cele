// Stage 3 checks for js/models/layeredTank.js.
import { layeredTank } from '../../js/models/layeredTank.js';
const near = (x, y, tol = 1e-9) => Math.abs(x - y) <= tol * Math.max(1, Math.abs(x), Math.abs(y));
const rejects = (fn, cases, failures) => { for (const bad of cases) { let threw = false; try { fn(bad); } catch { threw = true; } if (!threw) failures.push(`accepted invalid input ${JSON.stringify(bad)}`); } };
const refCheck = (ref, want, failures, tol = 5e-4) => { for (const [k, val] of Object.entries(want)) if (!(Math.abs(ref[k] - val) <= tol * Math.abs(val))) failures.push(`reference instance: ${k} = ${ref[k]}, hand value ${val}`); };

export function check(rng, runs) {
  const failures = [];
  const fail = (msg, v) => { if (failures.length < 10) failures.push(`${msg} for ${JSON.stringify(v)}`); };
  for (let i = 0; i < Math.min(runs, 300); i++) {
    const v = { pa: 1 + rng() * 60, s: 0.6 + rng() * 0.3, h1: 0.5 + rng() * 3, h2: 0.5 + rng() * 3 };
    const r = layeredTank(v);
    // Replace the air and the oil by the depth of water that gives the same pressure.
    const head = v.pa / 9.81 + v.s * v.h1;
    if (!near(r.p1, 9.81 * head)) fail('interface pressure', v);
    if (!near(r.hp, head + v.h2) || !near(r.p2, 9.81 * r.hp)) fail('height in the tube', v);
  }
  // Hand-solved: 35.696 kPa, 50.411 kPa, 5.1387 m.
  refCheck(layeredTank({ pa: 20, s: 0.8, h1: 2, h2: 1.5 }), { p1: 35.696, p2: 50.411, hp: 5.1387 }, failures);
  rejects(layeredTank, [{ pa: 20, s: 0, h1: 2, h2: 1.5 }, { pa: 20, s: 0.8, h1: -2, h2: 1.5 }], failures);
  return failures;
}
