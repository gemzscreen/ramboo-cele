// Stage 3 checks for js/models/kTruss.js.
import { kTruss } from '../../js/models/kTruss.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 6 m, 9 m, 100 kN: 150; sqrt(36 + 20.25) = 7.5; 125; 250(6)/9 = 166.667
  const h = kTruss({ p: 6, H: 9, P: 100 });
  near(h.V, 150, 'V', 1e-05); near(h.D, 125, 'D', 1e-05); near(h.B, 166.66666666666666, 'B', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { p: u(3, 9), H: u(5, 14), P: u(20, 300) }; let r; try { r = kTruss(v); } catch { continue; }
    const c = (r.D * v.p) / r.l; const q = (r.D * v.H) / 2 / r.l; near(2 * q, r.V, 'upright parts carry the shear'); near(r.R * 2 * v.p - v.P * v.p - c * (v.H / 2) - c * (v.H / 2), r.B * v.H, 'section moment about the upper joint 2');
  }
  for (const bad of [{ p: 6, H: 0, P: 100 }]) { let threw = false; try { kTruss(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
