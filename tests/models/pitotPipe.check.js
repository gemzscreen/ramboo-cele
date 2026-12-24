// Stage 3 checks for js/models/pitotPipe.js.
import { pitotPipe } from '../../js/models/pitotPipe.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 40 mm, 300 mm, 0.82, 250 L/s: sqrt(9.88848) = 3.144595; 182.27 L/s; 4.313114; 75.2510 mm
  const h = pitotPipe({ r: 40, D: 300, k: 0.82, Q2: 250 });
  near(h.V, 3.1445953634768338, 'V', 1e-05); near(h.Q, 182.26824542498932, 'Q', 1e-05); near(h.r2, 75.2519889071956, 'r2', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { r: u(10, 120), D: u(150, 500), k: u(0.75, 0.9), Q2: u(20, 400) }; let r; try { r = pitotPipe(v); } catch { continue; }
    near(v.r * (v.Q2 / r.Q) ** 2, r.r2, 'reading grows with the square of the flow');
  }
  for (const bad of [{ r: 40, D: 300, k: 1.2, Q2: 250 }]) { let threw = false; try { pitotPipe(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
