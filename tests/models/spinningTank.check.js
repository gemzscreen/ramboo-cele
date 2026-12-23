// Stage 3 checks for js/models/spinningTank.js.
import { spinningTank } from '../../js/models/spinningTank.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 60 rpm, 0.5 m: w 6.28318531; 39.4784176(0.09)/19.62 = 0.18109366; 0.59054683 and 0.40945317
  const h = spinningTank({ N: 60, h: 0.5 });
  near(h.rise, 0.18109366, 'rise', 1e-05); near(h.edge, 0.59054683, 'edge', 1e-05); near(h.mid, 0.40945317, 'mid', 1e-05); near(h.spilled, 0, 'spilled', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { N: u(5, 200), h: u(0.15, 0.85) }; let r; try { r = spinningTank(v); } catch { continue; }
    // Volume under the surface, ring by ring.
    let V = 0; const n = 4000; for (let i = 0; i < n; i++) { const q = ((i + 0.5) * 0.3) / n; const z = r.edge - r.k * (0.09 - q * q); if (z > 0) V += (2 * Math.PI * q * z * 0.3) / n; } near(V, r.left, 'volume left', 1e-5); near(1000 * (Math.PI * 0.09 * v.h - V), r.spilled, 'spilled', 0.02);
    if (r.edge < 0.9 - 1e-9 && r.spilled > 1e-6) failures.push('spilled below the rim');
  }
  for (const bad of [{ N: 60, h: 1 }]) { let threw = false; try { spinningTank(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
