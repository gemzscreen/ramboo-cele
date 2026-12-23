// Stage 3 checks for js/models/boltSleeve.js.
import { boltSleeve } from '../../js/models/boltSleeve.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 20 mm, 900 mm2, 400 mm, a quarter turn of 2.5 mm, 40 C: 1/62831.853 + 1/90000 = 2.70266054e-5; 1.5625e-3/2.70266e-5 = 57.8134 kN; 184.0258 and 64.2371 MPa; + 8.88014 kN = 212.2922 MPa
  const h = boltSleeve({ db: 20, As: 900, L: 400, p: 2.5, q: 0.25, dT: 40 });
  near(h.P, 57.8134, 'P', 1e-5); near(h.sb, 184.0258, 'sb', 1e-5); near(h.ss, 64.2371, 'ss', 1e-5); near(h.sb2, 212.2922, 'sb2', 1e-5);
  for (let i = 0; i < runs; i++) {
    const v = { db: u(12, 30), As: u(500, 2000), L: u(200, 800), p: u(1.5, 3.5), q: u(0.1, 0.5), dT: u(10, 60) }; let r; try { r = boltSleeve(v); } catch { continue; }
    // The warm bolt and sleeve keep one length, apart from the travel of the nut.
    const bolt = r.sb2 / 200000 + 12e-6 * v.dT; const sleeve = -(1000 * (r.P + r.dP)) / v.As / 100000 + 18e-6 * v.dT; near((bolt - sleeve) * v.L, v.p * v.q, 'travel of the nut');
  }
  for (const bad of [{ db: 20, As: 0, L: 400, p: 2.5, q: 0.25, dT: 40 }]) { let threw = false; try { boltSleeve(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
