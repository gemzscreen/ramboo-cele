// Stage 3 checks for js/models/narrowFill.js.
import { narrowFill } from '../../js/models/narrowFill.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 30 degrees: K = 0.5; faces 45: 18(2)/2 = 18; 2(0.5)(2)/2 = 1: 18(1 - 1/e)
  const h = narrowFill({ B: 2, z: 2, g: 18, q: 30, dl: 45 });
  near(h.sm, 18, 'sm', 1e-05); near(h.s, 11.378170058914037, 's', 1e-05); near(h.sv, 22.756340117828074, 'sv', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { B: u(0.4, 1.5), z: u(2, 8), g: u(16, 19), q: u(28, 38), dl: u(15, 28) }; let r; try { r = narrowFill(v); } catch { continue; }
    let x = 0; const n = 4000; for (let i = 0; i < n; i++) { const d = v.z / n; const f = (y) => v.g - (2 * r.K * r.t * y) / v.B; const m = x + (f(x) * d) / 2; x += f(m) * d; } near(x, r.sv, 'thin slices', 1e-5);
  }
  for (const bad of [{ B: 2, z: 2, g: 18, q: 30, dl: 0 }]) { let threw = false; try { narrowFill(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
