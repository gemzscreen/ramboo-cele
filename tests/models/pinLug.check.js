// Stage 3 checks for js/models/pinLug.js.
import { pinLug } from '../../js/models/pinLug.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 160 by 20, pin 50, hole 52, end 80, 248 and 400: be min(56, 54) = 54; 648; 0.36(40)(105) = 0.75(0.6)(400)(4200)/1000 = 756; 334.8; 714.24
  const h = pinLug({ w: 160, t: 20, d: 50, k: 2, a: 80 });
  near(h.be, 54, 'be', 1e-05); near(h.T, 648, 'T', 1e-05); near(h.V, 756, 'V', 1e-05); near(h.B, 334.8, 'B', 1e-05); near(h.Y, 714.24, 'Y', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { w: u(120, 300), t: u(12, 30), d: u(40, 90), k: u(1, 3), a: u(50, 150) }; let r; try { r = pinLug(v); } catch { continue; }
    if ([r.T, r.V, r.B, r.Y].some((q) => q < r.R)) failures.push('not the smallest'); near(r.V / (0.45 * 400 * v.t), (2 * v.a + v.d) / 1000, 'two planes');
  }
  for (const bad of [{ w: 160, t: 20, d: 50, k: 110, a: 80 }]) { let threw = false; try { pinLug(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
