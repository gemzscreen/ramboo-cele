// Stage 3 checks for js/models/craneBalance.js.
import { craneBalance } from '../../js/models/craneBalance.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 360 kN, 3 m, 40 kN, 60 kN, 12 m: 1080; 140; 570; 940/9.5 = 98.947368; 74.210526; 60.638298 percent
  const h = craneBalance({ W: 360, a: 3, B: 40, P: 60, R: 12 });
  near(h.Mr, 1080, 'Mr', 1e-05); near(h.Mb, 140, 'Mb', 1e-05); near(h.Mp, 570, 'Mp', 1e-05); near(h.Pt, 98.9473684, 'Pt', 1e-05); near(h.Pa, 74.2105263, 'Pa', 1e-05); near(h.use, 60.6382979, 'use', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { W: u(250, 600), a: u(2, 4), B: u(0, 60), P: u(10, 150), R: u(5, 22) }; let r; try { r = craneBalance(v); } catch { continue; }
    // At the tipping load the resultant of all weights stands on the edge.
    const x = (v.W * -v.a + v.B * (v.R / 2 - 2.5) + r.Pt * (v.R - 2.5)) / (v.W + v.B + r.Pt); if (r.Pt > 0 && Math.abs(x) > 1e-9) failures.push('resultant not on the edge');
  }
  for (const bad of [{ W: 360, a: 3, B: 40, P: 60, R: 2 }]) { let threw = false; try { craneBalance(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
