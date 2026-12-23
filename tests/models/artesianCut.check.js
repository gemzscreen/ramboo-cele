// Stage 3 checks for js/models/artesianCut.js.
import { artesianCut } from '../../js/models/artesianCut.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: H = 8, γ = 19, hw = 6, D = 3: u = 58.86; total 152; effective 93.14; FS = 95/58.86 = 1.613999; Dmax = 8 - 3.0978947 = 4.9021053 m.
  const h = artesianCut({ H: 8, gsat: 19, hw: 6, D: 3 });
  near(h.effective, 93.14, 'effective'); near(h.FS, 1.613999, 'FS'); near(h.Dmax, 4.9021053, 'Dmax');
  for (let i = 0; i < runs; i++) {
    const v = { H: u(5, 12), gsat: u(17, 21) }; v.hw = v.H * u(0.4, 1.1); v.D = v.H * u(0.05, 0.5); const r = artesianCut(v);
    near(artesianCut({ ...v, D: r.Dmax }).FS, 1, 'FS at Dmax'); near(v.gsat * v.H - r.effective, 9.81 * v.hw, 'effective');
    near(r.FS - 1, (v.gsat * (r.Dmax - v.D)) / r.u, 'FS from the clay left above the limit');
  }
  for (const bad of [{ H: 8, gsat: 19, hw: 20, D: 3 }, { H: 8, gsat: 19, hw: 6, D: 9 }]) { let threw = false; try { artesianCut(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
