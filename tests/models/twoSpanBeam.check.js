// Two-span beam, against equilibrium and the deflection at the middle support.
import { twoSpanBeam } from '../../js/models/twoSpanBeam.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: equal spans of 6 m with 20 kN/m: MB = wL²/8 = 90, RA = 3wL/8 = 45, RB = 1.25wL = 150, peak 9wL²/128 = 50.625 at 2.25 m.
  const h = twoSpanBeam({ L1: 6, L2: 6, w1: 20, w2: 20 });
  near(h.MB, 90, 'MB'); near(h.RA, 45, 'RA'); near(h.RB, 150, 'RB'); near(h.peak1, 50.625, 'peak'); near(h.x1, 2.25, 'x1');
  for (let i = 0; i < runs; i++) {
    const v = { L1: u(2, 10), L2: u(2, 10), w1: u(0, 40), w2: u(0, 40) }; const r = twoSpanBeam(v); const big = 40 * r.L ** 2;
    near(r.RB * v.L1 + r.RC * r.L, (v.w1 * v.L1 ** 2) / 2 + v.w2 * v.L2 * (v.L1 + v.L2 / 2), 'moments about A', 1e-9 * big);
    // The middle support does not move: M times the moment of a unit load there, integrated by Simpson's rule, is zero.
    const n = 40; const unit = (x) => (x <= v.L1 ? (x * v.L2) / r.L : (v.L1 * (r.L - x)) / r.L);
    const simpson = (a, b) => { const s = (b - a) / n; let sum = 0; for (let k = 0; k <= n; k++) { const x = Math.min(b, a + k * s); sum += (k === 0 || k === n ? 1 : k % 2 ? 4 : 2) * r.m(x) * unit(x); } return (sum * s) / 3; };
    near((simpson(0, v.L1) + simpson(v.L1, r.L)) / (big * r.L), 0, 'deflection at B');
    near(r.m(v.L1), -r.MB, 'moment at B', 1e-9 * big); near(r.vRight - r.vLeft, r.RB, 'jump of the shear', 1e-9 * big);
    for (let k = 0; k <= 20; k++) { const x = (k * r.L) / 20; if (r.m(x) > (x <= v.L1 ? r.peak1 : r.peak2) + 1e-7) failures.push('a moment is above the peak'); }
  }
  for (const bad of [{ L1: 0, L2: 6, w1: 20, w2: 20 }, { L1: 6, L2: 6, w1: -1, w2: 20 }]) { let threw = false; try { twoSpanBeam(bad); } catch { threw = true; } if (!threw) failures.push('accepts impossible values'); }
  return failures;
}
