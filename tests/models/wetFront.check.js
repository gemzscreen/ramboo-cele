// Stage 3 checks for js/models/wetFront.js.
import { wetFront } from '../../js/models/wetFront.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 10 mm/h, 200 mm, 0.3, 400 mm: 120; 10(600/400) = 15; 0.3(400 - 200 ln 3)/10
  const h = wetFront({ K: 10, p: 200, d: 0.3, L: 400 });
  near(h.F, 120, 'F', 1e-05); near(h.f, 15, 'f', 1e-05); near(h.t, 5.408326267991341, 't', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { K: u(2, 20), p: u(80, 300), d: u(0.15, 0.4), L: u(150, 900) }; let r; try { r = wetFront(v); } catch { continue; }
    let T = 0; const n = 4000; for (let i = 0; i < n; i++) { const x = ((i + 0.5) / n) * v.L; T += ((v.d * x) / (v.K * (v.p + x))) * (v.L / n); } near(T, r.t, 'sum of small steps', 1e-4);
  }
  for (const bad of [{ K: 10, p: 200, d: 1.3, L: 400 }]) { let threw = false; try { wetFront(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
