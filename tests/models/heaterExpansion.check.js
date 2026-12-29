// Stage 3 checks for js/models/heaterExpansion.js.
import { heaterExpansion } from '../../js/models/heaterExpansion.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Water tables: 998.21 kg/m³ at 20 °C and 983.2 at 60 °C, so 100 L grow by 1.527 L. By hand with 8 L and 300 kPa: 401.3(8)/(8 - 1.527) - 101.3 = 394.7
  const h = heaterExpansion({ T: 60, V: 100, C: 8, p0: 300 }); near(h.dV, 1.527, 'growth', 5e-3); near(h.p, 394.7, 'p', 3e-3); near(heaterExpansion({ T: 60, V: 100, C: 0, p0: 300 }).lost, h.dV, 'no tank');
  for (let i = 0; i < runs; i++) { const v = { T: u(25, 95), V: u(50, 300), C: u(1, 24), p0: u(200, 500) }; const r = heaterExpansion(v); if (!r.lost) near((r.p + 101.3) * (v.C - r.dV), (v.p0 + 101.3) * v.C, 'Boyle'); near(heaterExpansion({ ...v, C: r.need }).p, 700, 'needed tank'); if (r.p > 1000 + 1e-9) failures.push('over the relief valve'); }
  for (const bad of [{ T: 10, V: 100, C: 8, p0: 300 }]) { let threw = false; try { heaterExpansion(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
