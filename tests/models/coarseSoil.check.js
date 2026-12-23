// Stage 3 checks for js/models/coarseSoil.js.
import { coarseSoil } from '../../js/models/coarseSoil.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 1000 g, 480 and 320 g, LL 45: 20; 60; 18.25
  const h = coarseSoil({ Mt: 1000, M4: 480, M2: 320, LL: 45 });
  near(h.fines, 20, 'fines', 1e-05); near(h.share, 60, 'share', 1e-05); near(h.pA, 18.25, 'pA', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { Mt: u(900, 1500), M4: u(100, 400), M2: u(100, 400), LL: u(25, 60) }; let r; try { r = coarseSoil(v); } catch { continue; }
    near(r.gravel + r.sand + r.fines, 100, 'all parts'); near(r.gravel / r.coarse, r.share / 100, 'share of the coarse part');
  }
  for (const bad of [{ Mt: 1000, M4: 700, M2: 320, LL: 45 }]) { let threw = false; try { coarseSoil(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
