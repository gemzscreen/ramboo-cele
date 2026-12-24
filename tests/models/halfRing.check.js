// Stage 3 checks for js/models/halfRing.js.
import { halfRing } from '../../js/models/halfRing.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 50 to 110 mm, 30 wide, 10 kN: rn = 60/ln 2.2 = 76.09793; e = 3.902070
  const h = halfRing({ P: 10, ri: 50, h: 60, b: 30 });
  near(h.e, 3.902035777458181, 'e', 1e-05); near(h.si, 65.00706175150506, 'si', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { P: u(2, 30), ri: u(40, 120), h: u(30, 100), b: u(20, 60) }; let r; try { r = halfRing(v); } catch { continue; }
    let N = 0; let M = 0; const k = 4000; for (let i = 0; i < k; i++) { const q = v.ri + ((i + 0.5) * v.h) / k; const s = r.d + (r.M * (r.rn - q)) / (r.A * r.e * q); N += (s * v.b * v.h) / k; M += (s * (r.R - q) * v.b * v.h) / k; } near(N / 1000, v.P, 'force', 1e-4); near(M, r.M, 'moment', 1e-4);
  }
  for (const bad of [{ P: 10, ri: 0, h: 60, b: 30 }]) { let threw = false; try { halfRing(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
