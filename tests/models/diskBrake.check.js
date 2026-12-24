// Stage 3 checks for js/models/diskBrake.js.
import { diskBrake } from '../../js/models/diskBrake.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 200 and 120 mm, 0.35, 8 kN: 99.472 kPa; 2(6 272 000)/(3 x 25 600) = 163.333; 0.914667; 250 mm: 3.65867
  const h = diskBrake({ R: 200, r: 120, m: 0.35, P: 8, d: 250 });
  near(h.q, 99.47183943243458, 'q', 1e-05); near(h.T, 0.9146666666666666, 'T', 1e-05); near(h.W, 3.6586666666666665, 'W', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { R: u(150, 300), r: u(60, 140), m: u(0.2, 0.5), P: u(2, 20), d: u(100, 400) }; let r; try { r = diskBrake(v); } catch { continue; }
    let T = 0; const n = 2000; for (let i = 0; i < n; i++) { const x = v.r + ((i + 0.5) * (v.R - v.r)) / n; T += (2 * v.m * r.q * 2 * Math.PI * x * x * (v.R - v.r)) / n; } near(T / 1e9, r.T, 'sum of rings', 1e-4);
  }
  for (const bad of [{ R: 200, r: 220, m: 0.35, P: 8, d: 250 }]) { let threw = false; try { diskBrake(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
