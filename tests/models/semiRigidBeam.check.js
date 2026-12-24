// Stage 3 checks for js/models/semiRigidBeam.js.
import { semiRigidBeam } from '../../js/models/semiRigidBeam.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 10 m, 24 kN/m, 500: EI = 100 000; 20 MN m: 2EI/kL = 1: 200/2 = 100; 300 - 100 = 200; 31.25 - 12.5 = 18.75 mm
  const h = semiRigidBeam({ L: 10, w: 24, I: 500, k: 20 });
  near(h.Me, 100, 'Me', 1e-05); near(h.Mm, 200, 'Mm', 1e-05); near(h.y, 18.75, 'y', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { L: u(5, 12), w: u(10, 50), I: u(100, 900), k: u(10, 200) }; let r; try { r = semiRigidBeam(v); } catch { continue; }
    near((v.w * v.L ** 3) / (24 * r.EI) - (r.Me * v.L) / (2 * r.EI), r.Me / (1000 * v.k), 'same rotation'); near(semiRigidBeam({ ...v, k: 1e9 }).y, (1000 * v.w * v.L ** 4) / (384 * r.EI), 'fixed ends', 1e-4); near(semiRigidBeam({ ...v, k: 1e-9 }).y, r.y0, 'simple beam', 1e-4);
  }
  for (const bad of [{ L: 10, w: 24, I: 500, k: 0 }]) { let threw = false; try { semiRigidBeam(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
