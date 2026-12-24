// Stage 3 checks for js/models/sectorWater.js.
import { sectorWater } from '../../js/models/sectorWater.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 8 m, 40 deg, water at the hinge (5.142301 m), 5 m wide: 648.521 and 322.910 kN
  const h = sectorWater({ R: 8, q: 40, y: 8 * Math.sin((40 * Math.PI) / 180), b: 5 });
  near(h.Fh, 648.520910166993, 'Fh', 1e-05); near(h.Fv, 322.91039300813907, 'Fv', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { R: u(4, 12), q: u(15, 60), y: u(0.5, 6), b: u(2, 10) }; let r; try { r = sectorWater(v); } catch { continue; }
    const c = (v.q * Math.PI) / 180; const w = Math.asin(r.e / v.R); let X = 0; let Z = 0; const N = 400; for (let i = 0; i < N; i++) { const a = -w + ((i + 0.5) * (c + w)) / N; const p = (9.81 * (v.R * Math.sin(a) + r.e) * v.b * v.R * (c + w)) / N; X += p * Math.cos(a); Z += p * Math.sin(a); } near(X, r.Fh, 'level, strips', 1e-3); if (Math.abs(Z - r.Fv) > 1e-3 * r.F) failures.push('upward, strips');
  }
  for (const bad of [{ R: 8, q: 40, y: 20, b: 5 }]) { let threw = false; try { sectorWater(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
