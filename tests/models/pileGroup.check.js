// Stage 3 checks for js/models/pileGroup.js.
import { pileGroup } from '../../js/models/pileGroup.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 4 x 3 piles, 0.35 m at 1.0 m, 12 m, 50 kPa, 0.8: one 672 + 55.125 = 727.125, sum 8725.5; block 3.35 x 2.35: 2(5.7)(600) + 450(7.8725) = 6840 + 3542.625 = 10382.625; 2908.5
  const h = pileGroup({ nx: 4, ny: 3, s: 1, d: 0.35, L: 12, cu: 50, al: 0.8 });
  near(h.sum, 8725.5, 'sum', 1e-05); near(h.block, 10382.625, 'block', 1e-05); near(h.allow, 2908.5, 'allow', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { nx: 3 + Math.floor(rng() * 3), ny: 2 + Math.floor(rng() * 3), s: u(0.7, 1.5), d: u(0.3, 0.5), L: u(9, 20), cu: u(20, 80), al: u(0.4, 1) }; let r; try { r = pileGroup(v); } catch { continue; }
    const one = v.nx * v.ny === 0 ? 0 : r.sum / (v.nx * v.ny); near(one / v.cu, 4 * v.al * v.d * v.L + 9 * v.d ** 2, 'one pile'); near(r.block / v.cu, 2 * v.L * ((v.nx + v.ny - 2) * v.s + 2 * v.d) + 9 * ((v.nx - 1) * v.s + v.d) * ((v.ny - 1) * v.s + v.d), 'block'); if (3 * r.allow > r.sum + 1e-9 || 3 * r.allow > r.block + 1e-9) failures.push('the larger capacity was used');
  }
  for (const bad of [{ nx: 4, ny: 3, s: 0.3, d: 0.35, L: 12, cu: 50, al: 0.8 }]) { let threw = false; try { pileGroup(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
