// Stage 3 checks for js/models/rampBeam.js.
import { rampBeam } from '../../js/models/rampBeam.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 6 m, 30 kN/m: 30 kN; 3.464102 m; 30(3.464102)(2/3) = 69.28203
  const h = rampBeam({ L: 6, w: 30 });
  near(h.R1, 30, 'R1', 1e-05); near(h.x, 3.464101615137755, 'x', 1e-05); near(h.M, 69.2820323027551, 'M', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { L: u(3, 12), w: u(5, 80) }; let r; try { r = rampBeam(v); } catch { continue; }
    near(r.R1 + r.R2, (v.w * v.L) / 2, 'forces'); const m = (x) => r.R1 * x - (v.w * x ** 3) / (6 * v.L); if (m(r.x - 0.02) > r.M || m(r.x + 0.02) > r.M) failures.push('not the largest moment'); near((v.w * v.L * v.L) / (9 * Math.sqrt(3)), r.M, 'closed form');
  }
  for (const bad of [{ L: 0, w: 30 }]) { let threw = false; try { rampBeam(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
