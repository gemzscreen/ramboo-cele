// Stage 3 checks for js/models/closingSide.js.
import { closingSide } from '../../js/models/closingSide.js';
const near = (x, y, tol = 1e-9) => Math.abs(x - y) <= tol * Math.max(1, Math.abs(x), Math.abs(y));
const rejects = (fn, cases, failures) => { for (const bad of cases) { let threw = false; try { fn(bad); } catch { threw = true; } if (!threw) failures.push(`accepted invalid input ${JSON.stringify(bad)}`); } };
const refCheck = (ref, want, failures, tol = 5e-4) => { for (const [k, val] of Object.entries(want)) if (!(Math.abs(ref[k] - val) <= tol * Math.abs(val))) failures.push(`reference instance: ${k} = ${ref[k]}, hand value ${val}`); };

export function check(rng, runs) {
  const failures = [];
  const fail = (msg, v) => { if (failures.length < 10) failures.push(`${msg} for ${JSON.stringify(v)}`); };
  for (let i = 0; i < Math.min(runs, 400); i++) {
    const v = { d1: 50 + rng() * 400, b1: rng() * 90, d2: 50 + rng() * 400, b2: rng() * 90 };
    const r = closingSide(v);
    // Law of cosines: the interior angle at B is b1 + b2 (from S b1 W round to S b2 E).
    const cosB = Math.cos(((v.b1 + v.b2) * Math.PI) / 180);
    if (!near(r.length, Math.sqrt(v.d1 ** 2 + v.d2 ** 2 - 2 * v.d1 * v.d2 * cosB), 1e-7)) fail('length disagrees with the law of cosines', v);
  }
  // Hand-solved: angle B = 70 deg; CA^2 = 40000 + 25600 - 64000 cos 70 = 43710.7; CA = 209.07.
  refCheck(closingSide({ d1: 200, b1: 30, d2: 160, b2: 40 }), { lat: 50.638, dep: 202.846, length: 209.07 }, failures);
  rejects(closingSide, [{ d1: 0, b1: 30, d2: 160, b2: 40 }, { d1: 200, b1: 100, d2: 160, b2: 40 }], failures);
  return failures;
}
