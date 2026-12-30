// Stage 3 checks for js/models/solarYears.js.
import { solarYears } from '../../js/models/solarYears.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 500, 90, 4%, 10%: 1 - 30/90 = 0.666667; ln 0.666667/ln(1.04/1.1) = 7.22891
  const h = solarYears({ P: 500, S: 90, g: 4, i: 10 });
  near(h.n, 7.228899333822075, 'n', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { P: u(200, 900), S: u(60, 200), g: u(1, 6), i: u(6.5, 14) }; let r; try { r = solarYears(v); } catch { continue; }
    if (r.n < 200) { const q = (1 + v.g / 100) / (1 + v.i / 100); near(((v.S / (1 + v.i / 100)) * (1 - q ** r.n)) / (1 - q), v.P, 'present worth of the savings', 1e-5); }
  }
  for (const bad of [{ P: 500, S: 90, g: 12, i: 10 }]) { let threw = false; try { solarYears(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
