// Stage 3 checks for js/models/throwFromRoof.js.
import { throwFromRoof } from '../../js/models/throwFromRoof.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 20 m, 15 m/s, 30 deg: vy 7.5, top 20 + 56.25/19.62 = 22.866972; T = (7.5 + sqrt(56.25 + 392.4))/9.81 = (7.5 + 21.181360)/9.81 = 2.9236860; R = 12.990381(2.9236860) = 37.979796
  const h = throwFromRoof({ H: 20, V: 15, th: 30 });
  near(h.top, 22.866972, 'top', 1e-05); near(h.T, 2.923686, 'T', 1e-05); near(h.R, 37.979796, 'R', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { H: u(5, 60), V: u(5, 30), th: u(5, 80) }; let r; try { r = throwFromRoof(v); } catch { continue; }
    near(v.H + r.vy * r.T - 4.905 * r.T ** 2, 0, 'at the ground', 1e-6); near(Math.hypot(r.vx, r.vy - 9.81 * r.T), r.vf, 'speed at the ground'); near(r.top, 4.905 * (r.T - r.tu) ** 2, 'fall from the top');
  }
  for (const bad of [{ H: 0, V: 15, th: 30 }]) { let threw = false; try { throwFromRoof(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
