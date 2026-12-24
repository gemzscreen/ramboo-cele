// Stage 3 checks for js/models/floatingDock.js.
import { floatingDock } from '../../js/models/floatingDock.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 100 by 30 by 5, 0.5 up: 4.5; 1.025(13 500) = 13 837.5; less 11 000; 900/54 + 2.25 - 8
  const h = floatingDock({ L: 100, B: 30, H: 5, f: 0.5, Md: 6000, Ms: 5000, KG: 8 });
  near(h.W, 13837.5, 'W', 1e-05); near(h.w, 2837.5, 'w', 1e-05); near(h.GM, 10.916666666666668, 'GM', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { L: u(80, 130), B: u(24, 36), H: u(5, 7), f: u(0.4, 1), Md: u(2000, 4000), Ms: u(1000, 3500), KG: u(6, 10) }; let r; try { r = floatingDock(v); } catch { continue; }
    const I = (v.L * v.B ** 3) / 12; near(I / (v.L * v.B * r.T), r.BM, 'second moment of the water line'); near((v.Md + v.Ms + r.w) / (1.025 * v.L * v.B), r.T, 'draft');
  }
  for (const bad of [{ L: 100, B: 30, H: 5, f: 0.5, Md: 9000, Ms: 5000, KG: 8 }]) { let threw = false; try { floatingDock(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
