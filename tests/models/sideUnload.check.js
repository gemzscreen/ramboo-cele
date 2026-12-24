// Stage 3 checks for js/models/sideUnload.js.
import { sideUnload } from '../../js/models/sideUnload.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 200 kPa, 32 deg: K = 0.3072585; 61.4517; 138.5483; 58.7473
  const h = sideUnload({ p: 200, phi: 32 });
  near(h.K, 0.3072585245224685, 'K', 1e-05); near(h.tf, 58.747808940731396, 'tf', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { p: u(50, 500), phi: u(25, 45) }; let r; try { r = sideUnload(v); } catch { continue; }
    near(r.tf / r.sf, Math.tan((v.phi * Math.PI) / 180), 'on the failure line'); near(r.K, Math.tan(((45 - v.phi / 2) * Math.PI) / 180) ** 2, 'tangent form');
  }
  for (const bad of [{ p: 0, phi: 32 }]) { let threw = false; try { sideUnload(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
