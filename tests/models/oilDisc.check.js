// Stage 3 checks for js/models/oilDisc.js.
import { oilDisc } from '../../js/models/oilDisc.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 400 mm, 0.2 mm, 0.1 Pa s, 300 rpm: w = 10 pi; q = 0.1(10 pi)(0.2)/0.0002 = 1000 pi; T = pi(1000 pi)(0.008)/2 = 4 pi^2; P = 40 pi^3
  const h = oilDisc({ D: 400, t: 0.2, m: 0.1, N: 300 });
  near(h.q, 3141.592653589793, 'q', 1e-05); near(h.T, 39.47841760435743, 'T', 1e-05); near(h.P, 1240.2510672119927, 'P', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { D: u(100, 500), t: u(0.1, 0.5), m: u(0.02, 0.4), N: u(50, 700) }; let r; try { r = oilDisc(v); } catch { continue; }
    let T = 0; const n = 2000; const R = v.D / 2000; for (let i = 0; i < n; i++) { const x = (R * (i + 0.5)) / n; T += ((v.m * r.w * x) / (v.t / 1000)) * 2 * Math.PI * x * x * (R / n); } near(T, r.T, 'sum over rings', 1e-5);
  }
  for (const bad of [{ D: 400, t: 0, m: 0.1, N: 300 }]) { let threw = false; try { oilDisc(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
