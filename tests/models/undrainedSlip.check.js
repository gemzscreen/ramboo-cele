// Stage 3 checks for js/models/undrainedSlip.js.
import { undrainedSlip, slipShape } from '../../js/models/undrainedSlip.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 35 kPa, 12 m, 80 deg, 1100 kN/m, 4 m, 8 m: arc 16.7551608; 35(16.7551608)(12) = 7037.16754; /4400 = 1.59935626; (5864.30628 - 4400)/8 = 183.038285
  const h = undrainedSlip({ c: 35, R: 12, th: 80, W: 1100, x: 4, y: 8 });
  near(h.Mr, 7037.16754, 'Mr', 1e-05); near(h.FS, 1.59935626, 'FS', 1e-05); near(h.P, 183.038285, 'P', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { c: u(20, 60), R: u(8, 18), th: u(60, 110), W: u(400, 1200), x: u(2, 5), y: u(5.5, 7.9) }; let r; try { r = undrainedSlip(v); } catch { continue; }
    let M = 0; for (let i = 0; i < 100; i++) M += (v.c * r.arc * v.R) / 100; near(M, r.Mr, 'moment piece by piece'); near(r.Mr / (r.Md + r.P * v.y), 1.2, 'factor with the load');
  }
  // The area of the sliding soil by thin upright strips.
  for (let i = 0; i < 40; i++) {
    const v = { R: u(10, 16), th: u(70, 90), x: u(3, 4), y: u(6, 9) }; const s = slipShape(v); let A = 0; const n = 4000;
    for (let j = 0; j < n; j++) { const q = s.a[0] + ((j + 0.5) * (s.b[0] - s.a[0])) / n; const top = q < s.brow[0] ? s.a[1] + ((q - s.a[0]) * (s.brow[1] - s.a[1])) / (s.brow[0] - s.a[0]) : s.brow[1]; A += ((Math.sqrt(v.R ** 2 - q * q) - top) * (s.b[0] - s.a[0])) / n; }
    near(A, s.area, 'area of the sliding soil', 2e-3);
  }
  for (const bad of [{ c: 10, R: 12, th: 80, W: 1100, x: 4, y: 8 }]) { let threw = false; try { undrainedSlip(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
