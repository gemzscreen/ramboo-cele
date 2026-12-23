// Stage 3 checks for js/models/eccentricStrut.js.
import { eccentricStrut } from '../../js/models/eccentricStrut.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: I 10, L 4: Pe = 1233.70055; P = Pe/9 = 137.077839: sec 30 = 1.15470054; 50 mm: 7.7350269; 7.9141927 kN.m; 2000 mm2, c 75: 68.5389195 + 59.3564454
  const h = eccentricStrut({ A: 2000, I: 10, c: 75, L: 4, P: 137.07783890401887, e: 50 });
  near(h.Pe, 1233.70055, 'Pe', 1e-6); near(h.y, 7.7350269, 'y', 1e-6); near(h.M, 7.9141927, 'M', 1e-6); near(h.f, 127.8953649, 'f', 1e-6);
  for (let i = 0; i < runs; i++) {
    const v = { A: u(2000, 6000), I: u(5, 40), c: u(50, 125), L: u(3, 6), P: u(50, 300), e: u(20, 100) }; let r; try { r = eccentricStrut(v); } catch { continue; }
    const N = 2000; const h = v.L / N; let y = 0; let s = 0; let z = 0; const k = v.P / (200 * v.I); const target = r.y; let lo = 0; let hi = 0.02; for (let q = 0; q < 45; q++) { s = (lo + hi) / 2; y = 0; z = s; for (let j = 0; j < N / 2; j++) { z -= (k * (y + v.e / 1000) * h) / 2; y += z * h; z -= (k * (y + v.e / 1000) * h) / 2; } if (z > 0) hi = s; else lo = s; } if (hi < 0.0199) near(1000 * y, target, 'bent shape', 1e-3);
  }
  for (const bad of [{ A: 2000, I: 10, c: 75, L: 4, P: 1300, e: 50 }]) { let threw = false; try { eccentricStrut(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
