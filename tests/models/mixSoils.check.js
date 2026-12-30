// Stage 3 checks for js/models/mixSoils.js.
import { mixSoils } from '../../js/models/mixSoils.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 13 t at 30%, sand 4%, mix 20%: 10 dry, 3 water; 10(10)/16 = 6.25; 6.5; 1
  const h = mixSoils({ M: 13, a: 30, b: 4, c: 20 });
  near(h.d, 10, 'd', 1e-05); near(h.S, 6.5, 'S', 1e-05); near(h.x, 1, 'x', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { M: u(5, 30), a: u(26, 45), b: u(2, 8), c: u(12, 24) }; let r; try { r = mixSoils(v); } catch { continue; }
    near((r.w + (r.m * v.b) / 100) / (r.d + r.m), v.c / 100, 'water content of the mix'); near((r.w - r.x) / r.d, v.c / 100, 'dried without sand');
  }
  for (const bad of [{ M: 13, a: 30, b: 22, c: 20 }]) { let threw = false; try { mixSoils(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
