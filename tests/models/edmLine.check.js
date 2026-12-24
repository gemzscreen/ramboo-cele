// Stage 3 checks for js/models/edmLine.js.
import { edmLine } from '../../js/models/edmLine.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 1000 m, -30 mm, +20 mm/km: -10 mm, 999.990 m
  const h = edmLine({ S: 1000, k: -30, p: 20 });
  near(h.Sc, 999.99, 'Sc', 1e-05); near(h.c, -10, 'c', 1e-05); near(h.air, 20, 'air', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { S: u(200, 2000), k: u(-40, 40), p: u(-30, 40) }; let r; try { r = edmLine(v); } catch { continue; }
    near(v.S * (1 + v.p * 1e-6) + v.k / 1000, r.Sc, 'as a scale and a constant');
  }
  for (const bad of [{ S: 0, k: -30, p: 20 }]) { let threw = false; try { edmLine(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
