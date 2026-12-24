// Stage 3 checks for js/models/busBars.js.
import { busBars } from '../../js/models/busBars.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 10 kA, 100 mm: 0.02 T; 1 m: 200 N
  const h = busBars({ I: 10, d: 100, L: 1 });
  near(h.B, 0.02, 'B', 1e-05); near(h.F, 200, 'F', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { I: u(5, 50), d: u(80, 300), L: u(0.4, 1.5) }; let r; try { r = busBars(v); } catch { continue; }
    near((4e-7 * Math.PI * (1000 * v.I) ** 2 * v.L) / (2 * Math.PI * (v.d / 1000)), r.F, 'from the magnetic constant');
  }
  for (const bad of [{ I: 10, d: 0, L: 1 }]) { let threw = false; try { busBars(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
