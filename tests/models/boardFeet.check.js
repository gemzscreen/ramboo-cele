// Stage 3 checks for js/models/boardFeet.js.
import { boardFeet } from '../../js/models/boardFeet.js';
const near = (x, y, tol = 1e-9) => Math.abs(x - y) <= tol * Math.max(1, Math.abs(x), Math.abs(y));
const rejects = (fn, cases, failures) => { for (const bad of cases) { let threw = false; try { fn(bad); } catch { threw = true; } if (!threw) failures.push(`accepted invalid input ${JSON.stringify(bad)}`); } };
const refCheck = (ref, want, failures, tol = 5e-4) => { for (const [k, val] of Object.entries(want)) if (!(Math.abs(ref[k] - val) <= tol * Math.abs(val))) failures.push(`reference instance: ${k} = ${ref[k]}, hand value ${val}`); };

export function check(rng, runs) {
  const failures = [];
  const fail = (msg, v) => { if (failures.length < 10) failures.push(`${msg} for ${JSON.stringify(v)}`); };
  for (let i = 0; i < Math.min(runs, 300); i++) {
    const v = { n: 10 + Math.floor(rng() * 50), t: 1 + rng() * 3, w: 4 + rng() * 8, L: 8 + rng() * 10, p: 40 + rng() * 40 };
    const r = boardFeet(v);
    // A board foot is one twelfth of a cubic foot.
    const cubic = v.n * (v.t / 12) * (v.w / 12) * v.L; if (!near(r.bf, 12 * cubic) || !near(r.cost, 12 * cubic * v.p)) fail('volume disagrees', v);
  }
  // Hand-solved: 360 board feet, 18 000 pesos.
  refCheck(boardFeet({ n: 30, t: 2, w: 6, L: 12, p: 50 }), { each: 12, bf: 360, cost: 18000 }, failures);
  rejects(boardFeet, [{ n: 0, t: 2, w: 6, L: 12, p: 50 }, { n: 30, t: 2, w: 6, L: 12, p: -1 }], failures);
  return failures;
}
