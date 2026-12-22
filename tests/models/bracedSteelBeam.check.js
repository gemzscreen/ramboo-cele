// Stage 3 checks for js/models/bracedSteelBeam.js.
import { bracedSteelBeam } from '../../js/models/bracedSteelBeam.js';
const near = (x, y, tol = 1e-9) => Math.abs(x - y) <= tol * Math.max(1, Math.abs(x), Math.abs(y));
const rejects = (fn, cases, failures) => { for (const bad of cases) { let threw = false; try { fn(bad); } catch { threw = true; } if (!threw) failures.push(`accepted invalid input ${JSON.stringify(bad)}`); } };
const refCheck = (ref, want, failures, tol = 5e-4) => { for (const [k, val] of Object.entries(want)) if (!(Math.abs(ref[k] - val) <= tol * Math.abs(val))) failures.push(`reference instance: ${k} = ${ref[k]}, hand value ${val}`); };

export function check(rng, runs) {
  const failures = [];
  const fail = (msg, v) => { if (failures.length < 10) failures.push(`${msg} for ${JSON.stringify(v)}`); };
  for (let i = 0; i < Math.min(runs, 400); i++) {
    const v = { L: 4 + rng() * 8, Z: 500 + rng() * 2500, Ix: 100 + rng() * 700, wL: 5 + rng() * 30, Fy: 230 + rng() * 120 };
    const r = bracedSteelBeam(v);
    if (!near((r.wu * v.L * v.L) / 8, 0.9 * v.Fy * v.Z * 1000 / 1e6)) fail('the load does not bring the beam to its design moment', v);
    // Midspan deflection by moment-area: first moment of M/EI over half the span about the support.
    const n = 400; const L = v.L * 1000; const h = L / 2 / n; let area = 0;
    for (let j = 0; j < n; j++) { const x = (j + 0.5) * h; area += ((v.wL * x * (L - x)) / 2) * x * h; }
    if (!near(area / (200000 * v.Ix * 1e6), r.defl, 1e-4)) fail('deflection disagrees with the moment-area method', v);
  }
  // Hand-solved: 357.12 kN.m; 44.64 kN/m; 12.5 mm.
  refCheck(bracedSteelBeam({ L: 8, Z: 1600, Ix: 320, wL: 15, Fy: 248 }), { phiMn: 357.12, wu: 44.64, defl: 12.5 }, failures);
  rejects(bracedSteelBeam, [{ L: 0, Z: 1600, Ix: 320, wL: 15, Fy: 248 }, { L: 8, Z: NaN, Ix: 320, wL: 15, Fy: 248 }], failures);
  return failures;
}
