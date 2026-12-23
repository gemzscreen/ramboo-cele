// Stage 3 checks for js/models/freshAir.js.
import { freshAir } from '../../js/models/freshAir.js';
const near = (x, y, tol = 1e-9) => Math.abs(x - y) <= tol * Math.max(1, Math.abs(x), Math.abs(y));
const rejects = (fn, cases, failures) => { for (const bad of cases) { let threw = false; try { fn(bad); } catch { threw = true; } if (!threw) failures.push(`accepted invalid input ${JSON.stringify(bad)}`); } };
const refCheck = (ref, want, failures, tol = 5e-4) => { for (const [k, val] of Object.entries(want)) if (!(Math.abs(ref[k] - val) <= tol * Math.abs(val))) failures.push(`reference instance: ${k} = ${ref[k]}, hand value ${val}`); };

export function check(rng, runs) {
  const failures = [];
  const fail = (msg, v) => { if (failures.length < 10) failures.push(`${msg} for ${JSON.stringify(v)}`); };
  for (let i = 0; i < Math.min(runs, 300); i++) {
    const v = { C: 320 + rng() * 80, W: 170 + rng() * 30, S: 680 + rng() * 100, G: 980 + rng() * 100, D: 2200 + rng() * 100 };
    const r = freshAir(v);
    // Volume the batch really fills, less the volume of its solids and water.
    const yieldV = (v.C + v.W + v.S + v.G) / v.D; const solid = v.C / 3.15 / 1000 + v.W / 1000 + v.S / 2.65 / 1000 + v.G / 2.65 / 1000;
    if (!near(r.air, (100 * (yieldV - solid)) / yieldV, 1e-8)) fail('volumes disagree', v);
  }
  // Hand-solved: V = 0.97354, T = 2403.6, 3.478%.
  refCheck(freshAir({ C: 360, W: 180, S: 740, G: 1060, D: 2320 }), { V: 0.97354, T: 2403.6, air: 3.479 }, failures);
  rejects(freshAir, [{ C: 360, W: 180, S: 740, G: 1060, D: 2500 }, { C: 0, W: 180, S: 740, G: 1060, D: 2320 }], failures);
  return failures;
}
