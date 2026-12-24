// Stage 3 checks for js/models/stormVolume.js.
import { stormVolume } from '../../js/models/stormVolume.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 2 m3/s at 10 min: 1200 e = 3261.938; before the peak 1200(e - 2) = 861.9382
  const h = stormVolume({ Qp: 2, tp: 10 });
  near(h.V, 3261.938194150854, 'V', 1e-05); near(h.half, 861.9381941508541, 'half', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { Qp: u(0.5, 8), tp: u(5, 60) }; let r; try { r = stormVolume(v); } catch { continue; }
    let a = 0; let b = 0; const n = 8000; for (let i = 0; i < n; i++) { const x = ((i + 0.5) * 40) / n; const q = v.Qp * x * Math.exp(1 - x) * 60 * v.tp * (40 / n); a += q; if (x < 1) b += q; } near(a, r.V, 'sum over time', 1e-4); near(b, r.half, 'before the peak', 1e-4);
  }
  for (const bad of [{ Qp: 0, tp: 10 }]) { let threw = false; try { stormVolume(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
