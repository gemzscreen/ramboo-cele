// Stage 3 checks for js/models/weldRods.js.
import { weldRods } from '../../js/models/weldRods.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 10 mm, 20 m, 50%: 2000 cm^3; 15.7 kg; 31.4 kg
  const h = weldRods({ w: 10, L: 20, e: 50 });
  near(h.V, 2000, 'V', 1e-05); near(h.m, 15.7, 'm', 1e-05); near(h.M, 31.4, 'M', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { w: u(5, 14), L: u(5, 80), e: u(50, 85) }; let r; try { r = weldRods(v); } catch { continue; }
    near((2 * ((v.w / 1000) ** 2 / 2) * v.L * 7850) / (v.e / 100), r.M, 'in metres');
  }
  for (const bad of [{ w: 10, L: 20, e: 120 }]) { let threw = false; try { weldRods(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
