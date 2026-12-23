// Stage 3 checks for js/models/filledPipeColumn.js.
import { filledPipeColumn } from '../../js/models/filledPipeColumn.js';
const near = (x, y, tol = 1e-9) => Math.abs(x - y) <= tol * Math.max(1, Math.abs(x), Math.abs(y));
const rejects = (fn, cases, failures) => { for (const bad of cases) { let threw = false; try { fn(bad); } catch { threw = true; } if (!threw) failures.push(`accepted invalid input ${JSON.stringify(bad)}`); } };
const refCheck = (ref, want, failures, tol = 5e-4) => { for (const [k, val] of Object.entries(want)) if (!(Math.abs(ref[k] - val) <= tol * Math.abs(val))) failures.push(`reference instance: ${k} = ${ref[k]}, hand value ${val}`); };

export function check(rng, runs) {
  const failures = [];
  const fail = (msg, v) => { if (failures.length < 10) failures.push(`${msg} for ${JSON.stringify(v)}`); };
  for (let i = 0; i < Math.min(runs, 300); i++) {
    const v = { D: 200 + rng() * 200, t: 6 + rng() * 8, L: 0.6 + rng(), P: 500 + rng() * 2500, Ec: 20 + rng() * 10 };
    const r = filledPipeColumn(v);
    // Two springs side by side share the load in proportion to EA/L.
    const Ac = (Math.PI * (v.D - 2 * v.t) ** 2) / 4; const As = Math.PI * v.t * (v.D - v.t); const L = v.L * 1000;
    const ks = (200000 * As) / L; const kc = (v.Ec * 1000 * Ac) / L; const d = (v.P * 1000) / (ks + kc);
    if (!near(d, r.delta) || !near((ks * d) / As, r.fs) || !near((kc * d) / Ac, r.fc)) fail('stiffness method disagrees', v);
  }
  // Hand-solved: n = 8; fc = 11.156; fs = 89.25; delta = 0.4462 mm.
  refCheck(filledPipeColumn({ D: 300, t: 10, L: 1, P: 1500, Ec: 25 }), { fc: 11.156, fs: 89.25, delta: 0.4462 }, failures);
  rejects(filledPipeColumn, [{ D: 300, t: 150, L: 1, P: 1500, Ec: 25 }, { D: 300, t: 10, L: 1, P: -1, Ec: 25 }], failures);
  return failures;
}
