// Stage 3 checks for js/models/anchorSlip.js.
import { anchorSlip } from '../../js/models/anchorSlip.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 30 m, 1300 MPa, 6 mm, 195 GPa, 5%: 200 mm; 39 MPa; 6(195000)/65 = 18 m
  const h = anchorSlip({ L: 30, f: 1300, u: 6, E: 195, p: 5 });
  near(h.e, 200, 'e', 1e-05); near(h.df, 39, 'df', 1e-05); near(h.Lm, 18, 'Lm', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { L: u(8, 80), f: u(1100, 1450), u: u(3, 10), E: u(190, 200), p: u(2, 8) }; let r; try { r = anchorSlip(v); } catch { continue; }
    near(anchorSlip({ ...v, L: r.Lm }).df, (v.p * v.f) / 100, 'loss of the shortest tendon'); near((r.e - v.u) / r.e, 1 - r.df / v.f, 'stretch that is left');
  }
  for (const bad of [{ L: 0, f: 1300, u: 6, E: 195, p: 5 }]) { let threw = false; try { anchorSlip(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
