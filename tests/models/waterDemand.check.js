// Stage 3 checks for js/models/waterDemand.js.
import { waterDemand } from '../../js/models/waterDemand.js';
const near = (x, y, tol = 1e-9) => Math.abs(x - y) <= tol * Math.max(1, Math.abs(x), Math.abs(y));
const rejects = (fn, cases, failures) => { for (const bad of cases) { let threw = false; try { fn(bad); } catch { threw = true; } if (!threw) failures.push(`accepted invalid input ${JSON.stringify(bad)}`); } };
const refCheck = (ref, want, failures, tol = 5e-4) => { for (const [k, val] of Object.entries(want)) if (!(Math.abs(ref[k] - val) <= tol * Math.abs(val))) failures.push(`reference instance: ${k} = ${ref[k]}, hand value ${val}`); };

export function check(rng, runs) {
  const failures = [];
  const fail = (msg, v) => { if (failures.length < 10) failures.push(`${msg} for ${JSON.stringify(v)}`); };
  for (let i = 0; i < Math.min(runs, 400); i++) {
    const v = { P1: 10000 + rng() * 30000, P2: 41000 + rng() * 30000, n: 1 + Math.floor(rng() * 30), q: 80 + rng() * 200, kd: 1.1 + rng(), s: 10 + rng() * 40 };
    const r = waterDemand(v);
    // Grow the town year by year.
    let P = v.P2; for (let y = 0; y < v.n; y++) P += P * r.rate;
    let back = v.P1; for (let y = 0; y < 10; y++) back += back * r.rate;
    if (!near(back, v.P2, 1e-8)) fail('ten years of growth do not lead from the first count to the second', v);
    if (!near(P, r.P, 1e-8)) fail('year-by-year growth gives another population', v);
    if (!near(r.storage * 1000, (P * v.q * v.kd * v.s) / 100, 1e-8)) fail('storage in litres', v);
  }
  // Hand-solved: 34938.56 people; 5240.78 m3/day; 1703.25 m3.
  refCheck(waterDemand({ P1: 20000, P2: 25000, n: 15, q: 150, kd: 1.3, s: 25 }), { P: 34938.56, avg: 5240.78, storage: 1703.25 }, failures);
  rejects(waterDemand, [{ P1: 0, P2: 25000, n: 15, q: 150, kd: 1.3, s: 25 }, { P1: 20000, P2: 25000, n: 15, q: NaN, kd: 1.3, s: 25 }], failures);
  return failures;
}
