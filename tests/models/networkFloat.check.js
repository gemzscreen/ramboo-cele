// Stage 3 checks for js/models/networkFloat.js.
import { networkFloat } from '../../js/models/networkFloat.js';
const near = (x, y, tol = 1e-9) => Math.abs(x - y) <= tol * Math.max(1, Math.abs(x), Math.abs(y));
const rejects = (fn, cases, failures) => { for (const bad of cases) { let threw = false; try { fn(bad); } catch { threw = true; } if (!threw) failures.push(`accepted invalid input ${JSON.stringify(bad)}`); } };
const refCheck = (ref, want, failures, tol = 5e-4) => { for (const [k, val] of Object.entries(want)) if (!(Math.abs(ref[k] - val) <= tol * Math.abs(val))) failures.push(`reference instance: ${k} = ${ref[k]}, hand value ${val}`); };

export function check(rng, runs) {
  const failures = [];
  const fail = (msg, v) => { if (failures.length < 10) failures.push(`${msg} for ${JSON.stringify(v)}`); };
  for (let i = 0; i < Math.min(runs, 400); i++) {
    const v = { a: 1 + rng() * 9, b: 1 + rng() * 9, c: 1 + rng() * 9, d: 1 + rng() * 9, e: 1 + rng() * 9, f: 1 + rng() * 9 };
    const r = networkFloat(v);
    // Path lengths: float of C = longest path of all minus longest path through C.
    const longest = v.a + v.f + Math.max(v.b + v.d, v.b + v.e, v.c + v.e);
    if (!near(r.project, longest)) fail('project duration is not the longest path', v);
    if (!near(r.tfC, longest - (v.a + v.c + v.e + v.f))) fail('float of C disagrees with the path lengths', v);
    // Lengthening C by its float leaves the finish unchanged; a day more delays it by a day.
    if (!near(networkFloat({ ...v, c: v.c + r.tfC }).project, r.project) || !near(networkFloat({ ...v, c: v.c + r.tfC + 1 }).project, r.project + 1)) fail('delaying C does not behave as its float says', v);
  }
  // Hand-solved: project 21 days; longest path through C = 4 + 3 + 5 + 3 = 15; float 6; free float 10 - 7 = 3.
  refCheck(networkFloat({ a: 4, b: 6, c: 3, d: 8, e: 5, f: 3 }), { project: 21, tfC: 6, ffC: 3, lfC: 13 }, failures);
  rejects(networkFloat, [{ a: 0, b: 6, c: 3, d: 8, e: 5, f: 3 }, { a: 4, b: 6, c: 3, d: NaN, e: 5, f: 3 }], failures);
  return failures;
}
