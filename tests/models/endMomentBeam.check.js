// Stage 3 checks for js/models/endMomentBeam.js.
import { endMomentBeam } from '../../js/models/endMomentBeam.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 60 kN m, 6 m, 20 MN m2: 360/60 = 6; 6(0.4226497) = 2.535898 m; 60(36)/(9 sqrt 3 (20)) = 6.928203 mm
  const h = endMomentBeam({ M: 60, L: 6, EI: 20 });
  near(h.qA, 6, 'qA', 1e-05); near(h.x, 2.5358983848622447, 'x', 1e-05); near(h.y, 6.928203230275509, 'y', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { M: u(10, 200), L: u(3, 12), EI: u(5, 80) }; let r; try { r = endMomentBeam(v); } catch { continue; }
    const f = (s) => (v.M * s * (v.L - s) * (2 * v.L - s)) / (6 * v.L * v.EI); if (f(r.x - 0.05) > r.y || f(r.x + 0.05) > r.y) failures.push('not the largest deflection'); near(f(1e-6) / 1e-6, r.qA, 'slope at A', 1e-5); near(f(v.L - 1e-6) / 1e-6, r.qB, 'slope at B', 1e-5);
  }
  for (const bad of [{ M: 60, L: 0, EI: 20 }]) { let threw = false; try { endMomentBeam(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
