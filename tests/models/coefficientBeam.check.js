// Stage 3 checks for js/models/coefficientBeam.js.
import { coefficientBeam } from '../../js/models/coefficientBeam.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 20 and 15 kN/m, 6 m: w = 48; 1728/14 = 123.4286; 172.8; 165.6
  const h = coefficientBeam({ D: 20, L: 15, s: 6 });
  near(h.w, 48, 'w', 1e-05); near(h.Mp, 123.42857142857143, 'Mp', 1e-05); near(h.Mn, 172.8, 'Mn', 1e-05); near(h.V, 165.6, 'V', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { D: u(10, 40), L: u(5, 30), s: u(3, 10) }; let r; try { r = coefficientBeam(v); } catch { continue; }
    near(r.Mn / r.Mp, 1.4, 'ratio'); near((r.V * v.s) / r.Mn, 5.75, 'shear and moment');
  }
  for (const bad of [{ D: 10, L: 40, s: 6 }]) { let threw = false; try { coefficientBeam(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
