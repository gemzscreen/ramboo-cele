// Stage 3 checks for js/models/blockNetStrength.js.
import { blockNetStrength } from '../../js/models/blockNetStrength.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 240 kN, 400 by 150, 50%: 240000/30000 = 8
  const h = blockNetStrength({ P: 240, L: 400, t: 150, s: 50 });
  near(h.fg, 4, 'fg', 1e-05); near(h.fn, 8, 'fn', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { P: u(100, 700), L: u(390, 400), t: u(100, 200), s: u(45, 75) }; let r; try { r = blockNetStrength(v); } catch { continue; }
    near(r.fn * (v.s / 100) * v.L * v.t, 1000 * v.P, 'load');
  }
  for (const bad of [{ P: 240, L: 400, t: 0, s: 50 }]) { let threw = false; try { blockNetStrength(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
