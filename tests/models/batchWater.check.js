// Stage 3 checks for js/models/batchWater.js.
import { batchWater } from '../../js/models/batchWater.js';
const near = (x, y, tol = 1e-9) => Math.abs(x - y) <= tol * Math.max(1, Math.abs(x), Math.abs(y));
const rejects = (fn, cases, failures) => { for (const bad of cases) { let threw = false; try { fn(bad); } catch { threw = true; } if (!threw) failures.push(`accepted invalid input ${JSON.stringify(bad)}`); } };
const refCheck = (ref, want, failures, tol = 5e-4) => { for (const [k, val] of Object.entries(want)) if (!(Math.abs(ref[k] - val) <= tol * Math.abs(val))) failures.push(`reference instance: ${k} = ${ref[k]}, hand value ${val}`); };

export function check(rng, runs) {
  const failures = [];
  const fail = (msg, v) => { if (failures.length < 10) failures.push(`${msg} for ${JSON.stringify(v)}`); };
  for (let i = 0; i < Math.min(runs, 400); i++) {
    const v = { W: 150 + rng() * 60, S: 600 + rng() * 300, G: 900 + rng() * 300, ms: rng() * 8, as: rng() * 2, mg: rng() * 2, ag: rng() * 2 };
    const r = batchWater(v);
    // Water balance: all the water in the batch equals the effective water plus what the particles hold inside.
    const total = r.add + (v.S * v.ms + v.G * v.mg) / 100;
    if (!near(total, v.W + (v.S * v.as + v.G * v.ag) / 100)) fail('water balance does not close', v);
    if (!near(batchWater({ ...v, ms: v.as, mg: v.ag }).add, v.W)) fail('saturated surface-dry aggregate needs no correction', v);
  }
  // Hand-solved: 800(5 - 1.5)% = 28; 1000(0.4 - 1)% = -6; 180 - 28 + 6 = 158.
  refCheck(batchWater({ W: 180, S: 800, G: 1000, ms: 5, as: 1.5, mg: 0.4, ag: 1 }), { freeSand: 28, freeGravel: -6, add: 158 }, failures);
  rejects(batchWater, [{ W: 0, S: 800, G: 1000, ms: 5, as: 1.5, mg: 0.4, ag: 1 }, { W: 180, S: 800, G: 1000, ms: -1, as: 1.5, mg: 0.4, ag: 1 }], failures);
  return failures;
}
