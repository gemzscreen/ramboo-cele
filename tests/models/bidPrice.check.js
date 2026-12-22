// Stage 3 checks for js/models/bidPrice.js.
import { bidPrice } from '../../js/models/bidPrice.js';
const near = (x, y, tol = 1e-9) => Math.abs(x - y) <= tol * Math.max(1, Math.abs(x), Math.abs(y));
const rejects = (fn, cases, failures) => { for (const bad of cases) { let threw = false; try { fn(bad); } catch { threw = true; } if (!threw) failures.push(`accepted invalid input ${JSON.stringify(bad)}`); } };
const refCheck = (ref, want, failures, tol = 5e-4) => { for (const [k, val] of Object.entries(want)) if (!(Math.abs(ref[k] - val) <= tol * Math.abs(val))) failures.push(`reference instance: ${k} = ${ref[k]}, hand value ${val}`); };

export function check(rng, runs) {
  const failures = [];
  const fail = (msg, v) => { if (failures.length < 10) failures.push(`${msg} for ${JSON.stringify(v)}`); };
  for (let i = 0; i < Math.min(runs, 400); i++) {
    const v = { DC: 1 + rng() * 100, o: 1 + rng() * 20, p: 1 + rng() * 20, t: 5 + rng() * 10 };
    const r = bidPrice(v);
    // Work back from the bid price to the direct cost.
    if (!near(r.total / (1 + v.t / 100) / (1 + (v.o + v.p) / 100), v.DC)) fail('direct cost is not recovered', v);
  }
  // Hand-solved: 10(1 + 0.12 + 0.10) = 12.2; x 1.12 = 13.664.
  refCheck(bidPrice({ DC: 10, o: 12, p: 10, t: 12 }), { sub: 12.2, tax: 1.464, total: 13.664 }, failures);
  rejects(bidPrice, [{ DC: 0, o: 12, p: 10, t: 12 }, { DC: 10, o: NaN, p: 10, t: 12 }], failures);
  return failures;
}
