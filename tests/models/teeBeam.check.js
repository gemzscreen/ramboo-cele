// Stage 3 checks for js/models/teeBeam.js.
import { teeBeam } from '../../js/models/teeBeam.js';
const near = (x, y, tol = 1e-9) => Math.abs(x - y) <= tol * Math.max(1, Math.abs(x), Math.abs(y));
const rejects = (fn, cases, failures) => { for (const bad of cases) { let threw = false; try { fn(bad); } catch { threw = true; } if (!threw) failures.push(`accepted invalid input ${JSON.stringify(bad)}`); } };
const refCheck = (ref, want, failures, tol = 5e-4) => { for (const [k, val] of Object.entries(want)) if (!(Math.abs(ref[k] - val) <= tol * Math.abs(val))) failures.push(`reference instance: ${k} = ${ref[k]}, hand value ${val}`); };

export function check(rng, runs) {
  const failures = [];
  const fail = (msg, v) => { if (failures.length < 10) failures.push(`${msg} for ${JSON.stringify(v)}`); };
  for (let i = 0; i < Math.min(runs, 300); i++) {
    const v = { bf: 600 + rng() * 300, hf: 80 + rng() * 20, bw: 250 + rng() * 100, d: 550 + rng() * 150, n: 10, db: 32, fc: 21, fy: 414 };
    const r = teeBeam(v);
    // Find the block depth by bisection on the compressed area, then take moments of thin strips about the steel.
    const area = (a) => v.bw * a + (v.bf - v.bw) * Math.min(a, v.hf); const T = ((v.n * Math.PI * v.db ** 2) / 4) * v.fy;
    let lo = 0; let hi = 5000; for (let j = 0; j < 80; j++) { const m = (lo + hi) / 2; if (0.85 * v.fc * area(m) < T) lo = m; else hi = m; }
    if (lo <= v.hf) continue;
    if (!near(lo, r.a, 1e-8)) fail('block depth disagrees with bisection', v);
    let M = 0; const n = 400; for (const [w, H] of [[v.bw, lo], [v.bf - v.bw, v.hf]]) for (let j = 0; j < n; j++) M += (0.85 * v.fc * w * H * (v.d - ((j + 0.5) * H) / n)) / n;
    if (!near(M / 1e6, r.Mn, 1e-7) || !near(0.9 * r.Mn, r.phiMn)) fail('moment disagrees with the strips', v);
    if (!near(r.Asf * v.fy, 0.85 * v.fc * (v.bf - v.bw) * v.hf)) fail('flange steel', v);
  }
  // Hand-solved: Asf = 2155.8; a = 118.96; 0.9(401.60 + 280.63) = 614.0.
  refCheck(teeBeam({ bf: 800, hf: 100, bw: 300, d: 500, n: 6, db: 28, fc: 21, fy: 414 }), { Asf: 2155.8, a: 118.96, phiMn: 614.0 }, failures);
  rejects(teeBeam, [{ bf: 300, hf: 100, bw: 300, d: 500, n: 6, db: 28, fc: 21, fy: 414 }, { bf: 800, hf: 100, bw: 300, d: 500, n: 6, db: 28, fc: 35, fy: 414 }], failures);
  return failures;
}
