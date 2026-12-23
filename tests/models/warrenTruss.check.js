// Stage 3 checks for js/models/warrenTruss.js.
import { warrenTruss } from '../../js/models/warrenTruss.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 4 m panels, 3 m high, 60 and 30 kN: RA 50; 50(4)/3 = 66.667; (75 - 30)(4)/3 = 60; 10(3.6055513)/3 = 12.0185043
  const h = warrenTruss({ s: 4, h: 3, P1: 60, P2: 30 });
  near(h.RA, 50, 'RA', 1e-05); near(h.EF, 66.6666667, 'EF', 1e-05); near(h.BC, 60, 'BC', 1e-05); near(h.BF, 12.0185043, 'BF', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { s: u(2, 6), h: u(2, 5), P1: u(20, 100), P2: u(20, 100) }; let r; try { r = warrenTruss(v); } catch { continue; }
    // Joints B and F by equilibrium, from the end diagonal and the end chord.
    const c = v.s / 2 / r.L; const q = v.h / r.L; const AE = r.RA / q; const AB = AE * c; const EB = AE; near(EB * q + r.BF * q, v.P1, 'joint B, upright'); near(r.BC + r.BF * c, AB + EB * c, 'joint B, level');
    const FG = r.EF - 2 * r.BF * c; near(FG, (r.RD * v.s) / v.h, 'joint F, level');
  }
  for (const bad of [{ s: 4, h: 0, P1: 60, P2: 30 }]) { let threw = false; try { warrenTruss(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
