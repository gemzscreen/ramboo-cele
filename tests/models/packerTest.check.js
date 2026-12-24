// Stage 3 checks for js/models/packerTest.js.
import { packerTest } from '../../js/models/packerTest.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 98.1 kPa and 10 m: 20 m; 60 L/min in 5 m, 100 mm: ln 100; 0.001(4.60517)/(200 pi) = 7.32935 x 10^-6; 60 000/(5 x 196.2)
  const h = packerTest({ Q: 60, p: 98.1, hw: 10, L: 5, d: 100 });
  near(h.H, 20, 'H', 1e-05); near(h.k, 7.329355988794277, 'k', 1e-05); near(h.Lu, 61.162079510703364, 'Lu', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { Q: u(5, 90), p: u(50, 600), hw: u(2, 20), L: u(3, 6), d: u(60, 110) }; let r; try { r = packerTest(v); } catch { continue; }
    near(2 * Math.PI * v.L * r.k * 1e-6 * r.H, (v.Q / 60000) * Math.log((2 * v.L) / (v.d / 1000)), 'radial flow');
  }
  for (const bad of [{ Q: 60, p: 98.1, hw: 10, L: 0, d: 100 }]) { let threw = false; try { packerTest(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
