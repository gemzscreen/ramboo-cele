// Stage 3 checks for js/models/plasterCement.js.
import { plasterCement } from '../../js/models/plasterCement.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 20 by 3 m, 5 m2, 16 mm, 12, 5: 110; 1.848; 22.176
  const h = plasterCement({ L: 20, H: 3, Ao: 5, t: 16, q: 12, w: 5 });
  near(h.A, 110, 'A', 1e-05); near(h.V, 1.848, 'V', 1e-05); near(h.bags, 22.176, 'bags', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { L: u(8, 40), H: u(2.4, 4), Ao: u(0, 10), t: u(10, 25), q: u(7, 18), w: u(0, 15) }; let r; try { r = plasterCement(v); } catch { continue; }
    near((r.bags / v.q / (1 + v.w / 100)) * 1000, r.A * v.t, 'back to the area');
  }
  for (const bad of [{ L: 1, H: 3, Ao: 5, t: 16, q: 12, w: 5 }]) { let threw = false; try { plasterCement(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
