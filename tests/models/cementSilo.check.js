// Stage 3 checks for js/models/cementSilo.js.
import { cementSilo } from '../../js/models/cementSilo.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 2 m wide, 10 m deep, 1000 + 40z: pi(10 000 + 2000)/1000 = 12 pi
  const h = cementSilo({ D: 2, H: 10, r0: 1000, c: 40 });
  near(h.M, 37.69911184307752, 'M', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { D: u(2, 5), H: u(4, 15), r0: u(900, 1200), c: u(10, 40) }; let r; try { r = cementSilo(v); } catch { continue; }
    let s = 0; const n = 1000; for (let i = 0; i < n; i++) s += ((v.r0 + (v.c * (i + 0.5) * v.H) / n) * v.H) / n; near((s * r.A) / 1000, r.M, 'layers');
  }
  for (const bad of [{ D: 2, H: 0, r0: 1000, c: 40 }]) { let threw = false; try { cementSilo(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
