// Stage 3 checks for js/models/boxUnderArch.js.
import { boxUnderArch } from '../../js/models/boxUnderArch.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 12 m and 6 m: 6.928203 by 4 m: 27.71281 m2
  const h = boxUnderArch({ b: 12, h: 6 });
  near(h.w, 6.92820323027551, 'w', 1e-05); near(h.A, 27.71281292110204, 'A', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { b: u(4, 30), h: u(2, 15) }; let r; try { r = boxUnderArch(v); } catch { continue; }
    const f = (w) => w * v.h * (1 - (w / v.b) ** 2); near(f(r.w), r.A, 'corner on the arch'); if (f(r.w * 1.02) >= r.A || f(r.w * 0.98) >= r.A) failures.push('not the largest');
  }
  for (const bad of [{ b: 0, h: 6 }]) { let threw = false; try { boxUnderArch(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
