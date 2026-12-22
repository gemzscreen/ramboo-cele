// Stage 3 checks for js/models/progressBilling.js.
import { progressBilling } from '../../js/models/progressBilling.js';
const near = (x, y, tol = 1e-9) => Math.abs(x - y) <= tol * Math.max(1, Math.abs(x), Math.abs(y));
const rejects = (fn, cases, failures) => { for (const bad of cases) { let threw = false; try { fn(bad); } catch { threw = true; } if (!threw) failures.push(`accepted invalid input ${JSON.stringify(bad)}`); } };
const refCheck = (ref, want, failures, tol = 5e-4) => { for (const [k, val] of Object.entries(want)) if (!(Math.abs(ref[k] - val) <= tol * Math.abs(val))) failures.push(`reference instance: ${k} = ${ref[k]}, hand value ${val}`); };

export function check(rng, runs) {
  const failures = [];
  const fail = (msg, v) => { if (failures.length < 10) failures.push(`${msg} for ${JSON.stringify(v)}`); };
  for (let i = 0; i < Math.min(runs, 400); i++) {
    const v = { C: 5 + rng() * 200, p0: 1 + rng() * 40, p1: 45 + rng() * 50, adv: 5 + rng() * 20, ret: 5 + rng() * 5 };
    const r = progressBilling(v);
    // Bill the whole job in two parts: recoupment must return the advance exactly.
    const a = progressBilling({ ...v, p0: 1e-9, p1: 50 }); const b = progressBilling({ ...v, p0: 50, p1: 100 });
    if (!near(a.recoup + b.recoup, (v.C * v.adv) / 100, 1e-8)) fail('the advance is not fully recouped at completion', v);
    if (!near(r.net / r.gross, 1 - (v.adv + v.ret) / 100)) fail('net share of the billing', v);
  }
  // Hand-solved: 20% of 40 = 8; less 1.2 and 0.8 = 6.00.
  refCheck(progressBilling({ C: 40, p0: 15, p1: 35, adv: 15, ret: 10 }), { gross: 8, net: 6 }, failures);
  rejects(progressBilling, [{ C: 0, p0: 15, p1: 35, adv: 15, ret: 10 }, { C: 40, p0: 35, p1: 15, adv: 15, ret: 10 }], failures);
  return failures;
}
