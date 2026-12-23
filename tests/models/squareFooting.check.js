// Stage 3 checks for js/models/squareFooting.js.
import { squareFooting } from '../../js/models/squareFooting.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 600 and 400 kN, 200 kPa, 1.5 m, 0.5 m, 0.4 m, 2.5 m: 200 - 12 - 17 = 171; sqrt(5.84795322) = 2.41825416; 1360/6.25 = 217.6; 217.6(2.5)(1.05)^2/2 = 299.88
  const h = squareFooting({ PD: 600, PL: 400, qa: 200, H: 1.5, t: 0.5, c: 0.4, B: 2.5 });
  near(h.qn, 171, 'qn', 1e-05); near(h.Breq, 2.41825416, 'Breq', 1e-05); near(h.Mu, 299.88, 'Mu', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { PD: u(300, 1200), PL: u(200, 800), qa: u(120, 250), H: u(1, 2), t: u(0.4, 0.7), c: u(0.3, 0.5), B: u(1.8, 3.5) }; let r; try { r = squareFooting(v); } catch { continue; }
    near(r.Breq ** 2 * (v.qa - 24 * v.t - 17 * (v.H - v.t)), v.PD + v.PL, 'load'); let M = 0; for (let i = 0; i < 500; i++) M += (r.qu * v.B * ((i + 0.5) / 500) * r.arm * r.arm) / 500; near(M, r.Mu, 'strips', 1e-6);
  }
  for (const bad of [{ PD: 600, PL: 400, qa: 30, H: 2, t: 0.5, c: 0.4, B: 2.5 }]) { let threw = false; try { squareFooting(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
