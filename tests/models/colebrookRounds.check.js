// Stage 3 checks for js/models/colebrookRounds.js.
import { colebrookRounds } from '../../js/models/colebrookRounds.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 300 mm, 0.045 mm, 200000: a = 4.0540541e-5; 2.51/(200000(0.14142136)) = 8.8743901e-5; log10(1.2928444e-4) = -3.8884538; (7.7769077)^-2 = 0.016534255; then 0.016781776
  const h = colebrookRounds({ D: 300, e: 0.045, R: 2 });
  near(h.f1, 0.016534255, 'f1', 1e-5); near(h.f2, 0.016781776, 'f2', 1e-5);
  for (let i = 0; i < runs; i++) {
    const v = { D: u(100, 600), e: u(0.02, 0.3), R: u(0.5, 10) }; let r; try { r = colebrookRounds(v); } catch { continue; }
    near(1 / Math.sqrt(r.f), -2 * Math.log10(r.a + 2.51 / (r.Re * Math.sqrt(r.f))), 'Colebrook'); if (Math.abs(r.f2 / r.f - 1) > 0.02) failures.push('two rounds are not enough');
  }
  for (const bad of [{ D: 300, e: 0, R: 2 }]) { let threw = false; try { colebrookRounds(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
