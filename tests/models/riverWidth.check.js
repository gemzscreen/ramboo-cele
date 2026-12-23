// Stage 3 checks for js/models/riverWidth.js.
import { riverWidth } from '../../js/models/riverWidth.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 100 m, 45 and 45 degrees: 90; 70.7106781; 50
  const h = riverWidth({ b: 100, A: 45, B: 45 });
  near(h.C, 90, 'C', 1e-6); near(h.AC, 70.7106781, 'AC', 1e-6); near(h.w, 50, 'w', 1e-6);
  for (let i = 0; i < runs; i++) {
    const v = { b: u(40, 300), A: u(35, 85), B: u(35, 85) }; let r; try { r = riverWidth(v); } catch { continue; }
    const t = (x) => Math.tan((x * Math.PI) / 180); near(r.w / t(v.A) + r.w / t(v.B), v.b, 'two parts of the base');
  }
  for (const bad of [{ b: 100, A: 100, B: 85 }]) { let threw = false; try { riverWidth(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
