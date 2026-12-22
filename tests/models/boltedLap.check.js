// Stage 3 checks for js/models/boltedLap.js.
import { boltedLap } from '../../js/models/boltedLap.js';
const near = (x, y, tol = 1e-9) => Math.abs(x - y) <= tol * Math.max(1, Math.abs(x), Math.abs(y));
const rejects = (fn, cases, failures) => { for (const bad of cases) { let threw = false; try { fn(bad); } catch { threw = true; } if (!threw) failures.push(`accepted invalid input ${JSON.stringify(bad)}`); } };
const refCheck = (ref, want, failures, tol = 5e-4) => { for (const [k, val] of Object.entries(want)) if (!(Math.abs(ref[k] - val) <= tol * Math.abs(val))) failures.push(`reference instance: ${k} = ${ref[k]}, hand value ${val}`); };

export function check(rng, runs) {
  const failures = [];
  const fail = (msg, v) => { if (failures.length < 10) failures.push(`${msg} for ${JSON.stringify(v)}`); };
  for (let i = 0; i < Math.min(runs, 400); i++) {
    const v = { db: 12 + rng() * 14, t: 6 + rng() * 14, s: 50 + rng() * 60, Le: 25 + rng() * 40, gage: 50 + rng() * 100, edge: 25 + rng() * 60, Fy: 230 + rng() * 120, Fu: 390 + rng() * 80, Fnv: 372 };
    const r = boltedLap(v);
    // Forces from stresses on each surface, in newtons.
    const bolts = 4 * Math.PI * (v.db / 2) ** 2 * v.Fnv;
    if (!near(0.75 * bolts, r.shear * 1000)) fail('bolt shear', v);
    let bear = 0; for (const lc of [v.Le - (v.db + 2) / 2, v.s - (v.db + 2)]) for (let k = 0; k < 2; k++) bear += Math.min(2 * lc * v.t * 0.6 * v.Fu, 2.4 * v.db * v.t * v.Fu);
    if (!near(0.75 * bear, r.bearing * 1000)) fail('bearing and tear-out (tear-out as shear on two planes)', v);
    const plane = v.Le + v.s; const holes = v.db + 4;
    const sh = Math.min(2 * v.t * (plane - holes - holes / 2) * 0.6 * v.Fu, 2 * v.t * plane * 0.6 * v.Fy);
    if (!near(0.75 * (sh + v.t * (v.gage - holes) * v.Fu), r.block * 1000)) fail('block shear', v);
    // Width in tension: from the free edge to the bolt line on both sides; from one free edge across to the far bolt line.
    if (!near(0.75 * (sh + 2 * v.t * (v.edge - holes / 2) * v.Fu), r.outer * 1000)) fail('two outer strips', v);
    if (!near(0.75 * (sh / 2 + v.t * (v.edge + v.gage - holes - holes / 2) * v.Fu), r.corner * 1000)) fail('L-shaped block', v);
  }
  // Hand-solved: 350.60 kN; 482.40 kN; 391.20 kN; outer strips 0.75(297.6 + 384) = 511.2; L shape 0.75(148.8 + 416) = 423.6.
  refCheck(boltedLap({ db: 20, t: 10, s: 60, Le: 40, gage: 80, edge: 60, Fy: 248, Fu: 400, Fnv: 372 }), { shear: 350.602, bearing: 482.4, block: 391.2, outer: 511.2, corner: 423.6 }, failures);
  rejects(boltedLap, [{ db: 0, t: 10, s: 60, Le: 40, gage: 80, edge: 60, Fy: 248, Fu: 400, Fnv: 372 }, { db: 20, t: 10, s: 60, Le: 10, gage: 80, edge: 60, Fy: 248, Fu: 400, Fnv: 372 }], failures);
  return failures;
}
