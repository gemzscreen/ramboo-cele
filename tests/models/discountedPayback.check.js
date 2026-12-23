// Stage 3 checks for js/models/discountedPayback.js.
import { discountedPayback } from '../../js/models/discountedPayback.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 1000, 250, 10 percent: ln(1/0.6)/ln 1.1 = 0.51082562/0.09531018 = 5.3596124
  const h = discountedPayback({ P: 1000, A: 250, i: 10 });
  near(h.simple, 4, 'simple', 1e-05); near(h.n, 5.3596124, 'n', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { P: u(300, 900), A: u(120, 300), i: u(5, 14) }; let r; try { r = discountedPayback(v); } catch { continue; }
    const j = v.i / 100; near((v.A * (1 - (1 + j) ** -r.n)) / j, v.P, 'present worth');
  }
  for (const bad of [{ P: 1000, A: 50, i: 10 }]) { let threw = false; try { discountedPayback(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
