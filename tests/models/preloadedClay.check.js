// Stage 3 checks for js/models/preloadedClay.js.
import { preloadedClay } from '../../js/models/preloadedClay.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 4 m, 0.9, 80, 120, 90, 0.36, 0.06: 0.06 log 1.5 = 0.01056548; 0.36 log(170/120) = 0.05445632; 4000(0.0650218)/1.9 = 136.888; 0.834978
  const h = preloadedClay({ H: 4, e0: 0.9, s0: 80, pc: 120, dq: 90, Cc: 0.36, Cr: 0.06 });
  near(h.OCR, 1.5, 'OCR', 2e-05); near(h.S, 136.888, 'S', 2e-05); near(h.e, 0.834978, 'e', 2e-05);
  for (let i = 0; i < runs; i++) {
    const v = { H: u(2, 8), e0: u(0.7, 1.3), s0: u(50, 100), pc: u(105, 140), dq: u(95, 160), Cc: u(0.2, 0.5), Cr: u(0.03, 0.08) }; let r; try { r = preloadedClay(v); } catch { continue; }
    // The solids do not change: thickness over 1 + e is the same before and after.
    near((v.H - r.S / 1000) / (1 + r.e), v.H / (1 + v.e0), 'volume of the solids'); const s = preloadedClay({ ...v, Cr: v.Cc * (1 - 1e-9) }); near(s.S, (1000 * v.H * v.Cc * Math.log10((v.s0 + v.dq) / v.s0)) / (1 + v.e0), 'one index', 1e-6);
  }
  for (const bad of [{ H: 4, e0: 0.9, s0: 80, pc: 200, dq: 90, Cc: 0.36, Cr: 0.06 }]) { let threw = false; try { preloadedClay(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
