// Stage 3 checks for js/models/damQuake.js.
import { damQuake } from '../../js/models/damQuake.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 1.03005(20); 7(0.12)(9.81)(625)/12 = 429.1875; 25546.875 + 4291.875
  const h = damQuake({ h: 25, k: 0.12, y: 16 });
  near(h.p, 20.601, 'p', 1e-05); near(h.P, 429.1875, 'P', 1e-05); near(h.M, 29.83875, 'M', 1e-05);
  let used = 0;
  for (let i = 0; i < runs; i++) {
    const v = { h: u(10, 80), k: u(0.05, 0.4), y: u(2, 9) }; let r; try { r = damQuake(v); } catch { continue; }
    used++;
    { let P = 0; let M = 0; const N = 400; for (let j = 0; j < N; j++) { const s = (j + 0.5) / N; const y = v.h * s * s; const dy = (2 * v.h * s) / N; const p = 0.875 * v.k * 9.81 * Math.sqrt(v.h * y); P += p * dy; M += p * dy * (v.h - y); } near(r.P, P, 'force as a sum', 1e-4); near(1000 * r.M - r.Ms, M, 'moment as a sum', 1e-3); }
  }
  if (used < runs / 4) failures.push(`only ${used} of ${runs} random inputs were accepted`);
  for (const bad of [{ h: 20, k: 0.2, y: 21 }]) { let threw = false; try { damQuake(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
