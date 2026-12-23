// Stage 3 checks for js/models/pileEcho.js.
import { pileEcho } from '../../js/models/pileEcho.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 32 GPa, 2400, 8 ms: 3651.4837; 14.605935
  const h = pileEcho({ E: 32, p: 2400, t: 8 });
  near(h.c, 3651.4837, 'c', 1e-05); near(h.z, 14.605935, 'z', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { E: u(24, 40), p: u(2300, 2450), t: u(2, 14) }; let r; try { r = pileEcho(v); } catch { continue; }
    near((r.c * r.c * v.p) / 1e9, v.E, 'modulus'); near((2 * r.z) / r.c, v.t / 1000, 'down and up');
  }
  for (const bad of [{ E: 32, p: 0, t: 8 }]) { let threw = false; try { pileEcho(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
