// Stage 3 checks for js/models/tieMass.js.
import { tieMass } from '../../js/models/tieMass.js';
const near = (x, y, tol = 1e-9) => Math.abs(x - y) <= tol * Math.max(1, Math.abs(x), Math.abs(y));
const rejects = (fn, cases, failures) => { for (const bad of cases) { let threw = false; try { fn(bad); } catch { threw = true; } if (!threw) failures.push(`accepted invalid input ${JSON.stringify(bad)}`); } };
const refCheck = (ref, want, failures, tol = 5e-4) => { for (const [k, val] of Object.entries(want)) if (!(Math.abs(ref[k] - val) <= tol * Math.abs(val))) failures.push(`reference instance: ${k} = ${ref[k]}, hand value ${val}`); };

export function check(rng, runs) {
  const failures = [];
  const fail = (msg, v) => { if (failures.length < 10) failures.push(`${msg} for ${JSON.stringify(v)}`); };
  for (let i = 0; i < Math.min(runs, 400); i++) {
    const v = { N: 1 + Math.floor(rng() * 20), s: [50, 100, 150, 200, 250, 300][Math.floor(rng() * 6)], H: 3, Lc: 1 + rng(), db: 8 + rng() * 8, rho: 7850 };
    const r = tieMass(v);
    // Lay the ties out one by one and add up the volume of steel.
    let ties = 0; for (let y = 0; y <= v.H * 1000 + 1e-6; y += v.s) ties++;
    const volume = v.N * ties * v.Lc * Math.PI * (v.db / 2000) ** 2;
    if (!near(r.mass, volume * v.rho)) fail('mass disagrees with ties counted one by one', v);
  }
  // Hand-solved: 3000/150 + 1 = 21 ties; 294 m x 0.616538 kg/m = 181.262 kg.
  refCheck(tieMass({ N: 10, H: 3, s: 150, Lc: 1.4, db: 10, rho: 7850 }), { perColumn: 21, length: 294, unitMass: 0.616538, mass: 181.262 }, failures);
  rejects(tieMass, [{ N: 0, H: 3, s: 150, Lc: 1.4, db: 10, rho: 7850 }, { N: 10, H: 3.05, s: 150, Lc: 1.4, db: 10, rho: 7850 }], failures);
  return failures;
}
