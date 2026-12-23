// Stage 3 checks for js/models/biaxialFooting.js.
import { biaxialFooting } from '../../js/models/biaxialFooting.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 1200 kN, 120 and 160 kN.m, 3 by 4 m: 100(1 + 0.2 + 0.2) = 140; 60; 0.8(1200)(3)/6 = 480
  const h = biaxialFooting({ P: 1200, MB: 120, ML: 160, B: 3, L: 4 });
  near(h.max, 140, 'max', 1e-6); near(h.min, 60, 'min', 1e-6); near(h.limit, 480, 'limit', 1e-6);
  for (let i = 0; i < runs; i++) {
    const v = { P: u(800, 2000), MB: u(20, 150), ML: u(20, 200), B: u(2, 3.5), L: u(3.5, 5) }; let r; try { r = biaxialFooting(v); } catch { continue; }
    const A = v.B * v.L; near(v.P / A + (v.MB * v.B / 2) / (v.L * v.B ** 3 / 12) + (v.ML * v.L / 2) / (v.B * v.L ** 3 / 12), r.max, 'P/A and Mc/I'); near(biaxialFooting({ ...v, MB: r.limit * (1 - 1e-9) }).min + 1, 1, 'corner at zero');
  }
  for (const bad of [{ P: 100, MB: 120, ML: 160, B: 3, L: 4 }]) { let threw = false; try { biaxialFooting(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
