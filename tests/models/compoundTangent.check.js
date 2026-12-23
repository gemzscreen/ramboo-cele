// Stage 3 checks for js/models/compoundTangent.js.
import { compoundTangent } from '../../js/models/compoundTangent.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 300 and 200 m, 24 and 36 deg: 63.7669685 + 64.9839392 = 128.7509077; T1 = 63.7669685 + 128.7509077(0.58778525)/0.8660254 = 151.15226
  const h = compoundTangent({ R1: 300, R2: 200, I1: 24, I2: 36 });
  near(h.base, 128.7509077, 'base', 2e-6); near(h.T1, 151.152263, 'T1', 2e-6);
  for (let i = 0; i < runs; i++) {
    const v = { R1: u(150, 600), R2: u(100, 500), I1: u(10, 50), I2: u(10, 50) }; let r; try { r = compoundTangent(v); } catch { continue; }
    // Go along both arcs from the start and see where the end lies.
    const q = Math.PI / 180; const a = v.I1 * q; const b = (v.I1 + v.I2) * q; const x = v.R1 * Math.sin(a) + v.R2 * (Math.sin(b) - Math.sin(a)); const y = v.R1 * (1 - Math.cos(a)) + v.R2 * (Math.cos(a) - Math.cos(b)); near(r.T1 + r.T2 * Math.cos(b), x, 'end, along'); near(r.T2 * Math.sin(b), y, 'end, across');
  }
  for (const bad of [{ R1: 300, R2: 0, I1: 24, I2: 36 }]) { let threw = false; try { compoundTangent(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
