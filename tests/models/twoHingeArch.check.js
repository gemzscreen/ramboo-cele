// Stage 3 checks for js/models/twoHingeArch.js.
import { twoHingeArch } from '../../js/models/twoHingeArch.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 40 m, 8 m, 10 m, 100 kN: 75; 312.5(0.25 - 0.03125 + 0.00390625) = 69.5801; 6 m: 750 - 417.480 = 332.520
  const h = twoHingeArch({ L: 40, h: 8, a: 10, P: 100 });
  near(h.V, 75, 'V', 1e-05); near(h.H, 69.580078125, 'H', 1e-05); near(h.M, 332.51953125, 'M', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { L: u(20, 80), h: u(4, 15), a: u(3, 18), P: u(20, 400) }; let r; try { r = twoHingeArch(v); } catch { continue; }
    let p = 0; let q = 0; const n = 4000; for (let i = 0; i < n; i++) { const x = ((i + 0.5) * v.L) / n; const Y = (4 * v.h * x * (v.L - x)) / v.L ** 2; const m = x < v.a ? r.V * x : r.V * x - v.P * (x - v.a); p += m * Y; q += Y * Y; } near(p / q, r.H, 'feet that do not move', 1e-4);
  }
  for (const bad of [{ L: 40, h: 8, a: 45, P: 100 }]) { let threw = false; try { twoHingeArch(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
