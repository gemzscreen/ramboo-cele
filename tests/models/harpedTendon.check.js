// Stage 3 checks for js/models/harpedTendon.js.
import { harpedTendon } from '../../js/models/harpedTendon.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 10 m, 1200 kN, 250 mm, 6 kN/m, 100 kN: lift 120; M = 75 + 250 = 325; V = 80 - 60 = 20; e0 = 270.83333
  const h = harpedTendon({ L: 10, P: 1200, e: 250, w: 6, Q: 100 });
  near(h.lift, 120, 'lift', 1e-05); near(h.V, 20, 'V', 1e-05); near(h.net, 25, 'net', 1e-05); near(h.e0, 270.833333, 'e0', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { L: u(6, 16), P: u(500, 2500), e: u(100, 400), w: u(3, 12), Q: u(40, 200) }; let r; try { r = harpedTendon(v); } catch { continue; }
    near((v.w * v.L ** 2) / 8 + ((v.Q - r.lift) * v.L) / 4, r.net, 'loads less the push', 1e-6); near(harpedTendon({ ...v, e: r.e0 }).net + 1, 1, 'no moment at e0'); near(r.V * v.L / 2 - (v.w * v.L ** 2) / 8, r.net, 'area of the shear diagram', 1e-6);
  }
  for (const bad of [{ L: 10, P: 1200, e: 250, w: 6, Q: 0 }]) { let threw = false; try { harpedTendon(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
