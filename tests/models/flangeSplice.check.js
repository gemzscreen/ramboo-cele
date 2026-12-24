// Stage 3 checks for js/models/flangeSplice.js.
import { flangeSplice } from '../../js/models/flangeSplice.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 180 kN m, 450 mm: 400 kN; 8 of 20 mm: 159.1549; (200 - 44)(16) = 2496: 160.2564
  const h = flangeSplice({ M: 180, d: 450, n: 8, D: 20, b: 200, t: 16, e: 22 });
  near(h.F, 400, 'F', 1e-05); near(h.v, 159.15494309189535, 'v', 1e-05); near(h.s, 160.25641025641025, 's', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { M: u(50, 400), d: u(300, 700), n: u(4, 12), D: u(16, 25), b: u(150, 300), t: u(10, 25), e: u(18, 28) }; let r; try { r = flangeSplice(v); } catch { continue; }
    near((r.v * v.n * Math.PI * v.D * v.D) / 4, 1000 * r.F, 'bolts'); near((r.s * r.net * v.d) / 1e6, v.M, 'moment');
  }
  for (const bad of [{ M: 180, d: 450, n: 8, D: 20, b: 40, t: 16, e: 22 }]) { let threw = false; try { flangeSplice(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
