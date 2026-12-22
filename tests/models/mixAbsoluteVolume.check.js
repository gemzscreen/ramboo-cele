// Stage 3 checks for js/models/mixAbsoluteVolume.js.
import { mixAbsoluteVolume } from '../../js/models/mixAbsoluteVolume.js';
const near = (x, y, tol = 1e-9) => Math.abs(x - y) <= tol * Math.max(1, Math.abs(x), Math.abs(y));
const rejects = (fn, cases, failures) => { for (const bad of cases) { let threw = false; try { fn(bad); } catch { threw = true; } if (!threw) failures.push(`accepted invalid input ${JSON.stringify(bad)}`); } };
const refCheck = (ref, want, failures, tol = 5e-4) => { for (const [k, val] of Object.entries(want)) if (!(Math.abs(ref[k] - val) <= tol * Math.abs(val))) failures.push(`reference instance: ${k} = ${ref[k]}, hand value ${val}`); };

export function check(rng, runs) {
  const failures = [];
  const fail = (msg, v) => { if (failures.length < 10) failures.push(`${msg} for ${JSON.stringify(v)}`); };
  for (let i = 0; i < Math.min(runs, 400); i++) {
    const v = { C: 250 + rng() * 200, wc: 0.4 + rng() * 0.25, G: 800 + rng() * 300, air: rng() * 5, sgC: 3.15, sgG: 2.5 + rng() * 0.3, sgF: 2.5 + rng() * 0.3 };
    const r = mixAbsoluteVolume(v);
    // Put the mix back together: the parts must fill one cubic metre, air included.
    const yieldM3 = (v.C / v.sgC + v.C * v.wc + v.G / v.sgG + r.F / v.sgF) / 1000 / (1 - v.air / 100);
    if (!near(yieldM3, 1)) fail(`the mix yields ${yieldM3} m3, not 1`, v);
  }
  // Hand-solved: 350/3150 = 0.111111; 0.175; 1000/2650 = 0.377358; 0.02; sand 0.316531 m3 x 2650 = 838.81 kg.
  refCheck(mixAbsoluteVolume({ C: 350, wc: 0.5, G: 1000, air: 2, sgC: 3.15, sgG: 2.65, sgF: 2.65 }), { water: 175, vF: 0.316531, F: 838.81 }, failures);
  rejects(mixAbsoluteVolume, [{ C: 0, wc: 0.5, G: 1000, air: 2, sgC: 3.15, sgG: 2.65, sgF: 2.65 }, { C: 900, wc: 0.6, G: 1500, air: 2, sgC: 3.15, sgG: 2.65, sgF: 2.65 }], failures);
  return failures;
}
