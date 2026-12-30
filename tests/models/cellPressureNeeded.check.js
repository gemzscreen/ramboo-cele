// Stage 3 checks for js/models/cellPressureNeeded.js.
import { cellPressureNeeded } from '../../js/models/cellPressureNeeded.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 20 kPa, 30 degrees, 100, 500: 300 + 34.6410*2 = 369.282; 134.641(0.866025) = 116.603; 430.718/3 = 143.573
  const h = cellPressureNeeded({ c: 20, f: 30, s3: 100, A: 500 });
  near(h.s1, 369.28203230275506, 's1', 1e-05); near(h.t, 116.60254037844385, 't', 1e-05); near(h.m, 143.57265589908164, 'm', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { c: u(5, 40), f: u(15, 38), s3: u(50, 300), A: u(400, 1200) }; let r; try { r = cellPressureNeeded(v); } catch { continue; }
    const p = (v.f * Math.PI) / 180; const n = (r.s1 + v.s3) / 2 - ((r.s1 - v.s3) / 2) * Math.sin(p); near(v.c + n * Math.tan(p), r.t, 'strength on the failure plane'); near(cellPressureNeeded({ ...v, s3: r.m }).s1, v.A, 'failure at the larger axial stress');
  }
  for (const bad of [{ c: 20, f: 95, s3: 100, A: 500 }]) { let threw = false; try { cellPressureNeeded(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
