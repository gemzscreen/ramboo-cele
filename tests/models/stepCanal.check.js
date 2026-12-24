// Stage 3 checks for js/models/stepCanal.js.
import { stepCanal } from '../../js/models/stepCanal.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 20 m^3/s in 5 m, 0.015, 1 m per km, 3 and 2.5 m: 3.09061 and 2.63048; slopes 0.26452 and 0.42777
  const h = stepCanal({ Q: 20, b: 5, n: 0.015, S: 1, y1: 3, y2: 2.5 });
  near(h.E1, 3.090610488164005, 'E1', 1e-05); near(h.Sf, 0.34614544242597745, 'Sf', 1e-05); near(h.x, 703.7213090859989, 'x', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { Q: 20, b: u(5, 7), n: 0.015, S: u(1, 2), y1: u(3, 4), y2: u(2.4, 2.9) }; let r; try { r = stepCanal(v); } catch { continue; }
    near((v.S * r.x) / 1000 + r.E2, r.E1 + (r.Sf * r.x) / 1000, 'energy line'); near((r.R1 ** (2 / 3) * Math.sqrt(r.S1 / 1000)) / v.n, r.V1, 'Manning');
  }
  for (const bad of [{ Q: 20, b: 5, n: 0.015, S: 1, y1: 3, y2: 1 }]) { let threw = false; try { stepCanal(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
