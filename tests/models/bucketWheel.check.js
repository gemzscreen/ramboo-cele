// Stage 3 checks for js/models/bucketWheel.js.
import { bucketWheel } from '../../js/models/bucketWheel.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 80 m, 0.98, 50 mm, 18 m/s, 165 degrees: 38.8258; 0.0762343; F and P by hand
  const h = bucketWheel({ H: 80, c: 0.98, d: 50, u: 18, a: 165 });
  near(h.V, 38.825814093203505, 'V', 1e-6); near(h.F, 3.1211854665602714, 'F', 1e-6); near(h.P, 56.18133839808488, 'P', 1e-6);
  for (let i = 0; i < runs; i++) {
    const v = { H: u(40, 200), c: u(0.95, 1), d: u(30, 100), u: u(8, 25), a: u(150, 180) }; let r; try { r = bucketWheel(v); } catch { continue; }
    const w = r.V - v.u; const c = Math.cos((v.a * Math.PI) / 180); const out2 = (v.u + w * c) ** 2 + (w * w) * (1 - c * c); near((r.Q * (r.V ** 2 - out2)) / 2, r.P, 'energy lost by the water');
  }
  for (const bad of [{ H: 5, c: 0.98, d: 50, u: 18, a: 165 }]) { let threw = false; try { bucketWheel(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
