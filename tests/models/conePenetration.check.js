// Stage 3 checks for js/models/conePenetration.js.
import { conePenetration } from '../../js/models/conePenetration.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 900 and 450 N, 8 m, 17, 15: 900 and 30 kPa: 3.333333%; (900 - 136)/15 = 50.93333; 57.52: ratio 0.885489/0.22 = 4.024948, ^1.25 = 5.70101
  const h = conePenetration({ Fc: 900, Fs: 450, z: 8, g: 17, Nk: 15 });
  near(h.Rf, 3.3333333333333335, 'Rf', 1e-05); near(h.su, 50.93333333333333, 'su', 1e-05); near(h.O, 5.700995217160447, 'O', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { Fc: u(500, 1500), Fs: u(150, 700), z: u(3, 12), g: u(16, 19), Nk: u(12, 18) }; let r; try { r = conePenetration(v); } catch { continue; }
    near(0.22 * r.O ** 0.8 * r.se * v.Nk + r.so, r.qc, 'back to the cone'); near(r.fs * 0.015 * 1000, v.Fs, 'force on the sleeve');
  }
  for (const bad of [{ Fc: 100, Fs: 450, z: 8, g: 17, Nk: 15 }]) { let threw = false; try { conePenetration(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
