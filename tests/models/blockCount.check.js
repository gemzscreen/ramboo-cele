// Stage 3 checks for js/models/blockCount.js.
import { blockCount } from '../../js/models/blockCount.js';
const near = (x, y, tol = 1e-9) => Math.abs(x - y) <= tol * Math.max(1, Math.abs(x), Math.abs(y));
const rejects = (fn, cases, failures) => { for (const bad of cases) { let threw = false; try { fn(bad); } catch { threw = true; } if (!threw) failures.push(`accepted invalid input ${JSON.stringify(bad)}`); } };
const refCheck = (ref, want, failures, tol = 5e-4) => { for (const [k, val] of Object.entries(want)) if (!(Math.abs(ref[k] - val) <= tol * Math.abs(val))) failures.push(`reference instance: ${k} = ${ref[k]}, hand value ${val}`); };

export function check(rng, runs) {
  const failures = [];
  const fail = (msg, v) => { if (failures.length < 10) failures.push(`${msg} for ${JSON.stringify(v)}`); };
  for (let i = 0; i < Math.min(runs, 400); i++) {
    const v = { L: 5 + rng() * 100, H: 2 + rng() * 2, Ao: rng() * 9, k: rng() * 12 };
    const r = blockCount(v);
    // Area covered by the blocks that are not wasted, plus the openings, is the whole wall.
    if (!near((r.count / (1 + v.k / 100)) * 0.08 + v.Ao, v.L * v.H)) fail('blocks do not cover the wall', v);
    if (!Number.isInteger(r.order) || r.order < r.count - 1e-5 || r.order >= r.count + 1) fail('order is not the count rounded up', v);
  }
  // Hand-solved: 40(3) - 12 = 108 m2; x 12.5 = 1350; x 1.05 = 1417.5, so 1418 are ordered.
  refCheck(blockCount({ L: 40, H: 3, Ao: 12, k: 5 }), { net: 108, bare: 1350, count: 1417.5, order: 1418 }, failures);
  rejects(blockCount, [{ L: 0, H: 3, Ao: 12, k: 5 }, { L: 40, H: 3, Ao: 200, k: 5 }], failures);
  return failures;
}
