// Stage 3 checks for js/models/beamDeflection.js.
import { beamDeflection } from '../../js/models/beamDeflection.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 6 m, 12 kN/m, 30 kN, 120: 5(12)(1296)(1000)/(384 × 200 × 120) = 8.4375; 30(216)(1000)/(48 × 200 × 120) = 5.625; total 14.0625; Ireq = 120(14.0625)/16.666667 = 101.25.
  const h = beamDeflection({ L: 6, w: 12, P: 30, I: 120 });
  near(h.uniform, 8.4375, 'uniform'); near(h.total, 14.0625, 'total'); near(h.Ireq, 101.25, 'Ireq');
  for (let i = 0; i < Math.min(runs, 300); i++) {
    const v = { L: u(3, 12), w: u(3, 40), P: u(5, 120), I: u(40, 900) }; const r = beamDeflection(v); const n = 100; const s = v.L / 2 / n; let sum = 0;
    // Moment-area: tangential deviation of the support from the level tangent at midspan.
    for (let k = 0; k <= n; k++) { const x = k * s; const M = ((v.w * v.L + v.P) / 2) * x - (v.w * x * x) / 2; sum += (k === 0 || k === n ? 1 : k % 2 ? 4 : 2) * M * x; }
    near(r.total, (((sum * s) / 3) * 1000) / (200 * v.I), 'moment-area'); near(beamDeflection({ ...v, I: r.Ireq }).total, (v.L * 1000) / 360, 'limit');
  }
  for (const bad of [{ L: 6, w: 12, P: 30, I: 0 }]) { let threw = false; try { beamDeflection(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
