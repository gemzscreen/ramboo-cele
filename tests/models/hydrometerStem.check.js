// Stage 3 checks for js/models/hydrometerStem.js.
import { hydrometerStem } from '../../js/models/hydrometerStem.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 40 g, 8 mm, 60 mm, 0.95: A 0.50265482 cm^2; 40 - 3.01592895 = 36.98407105; SG 1.08154670; (42.10526316 - 40)/0.50265482 = 4.18828791 cm
  const h = hydrometerStem({ m: 40, d: 8, h: 60, s: 0.95 });
  near(h.V, 36.984071, 'V', 1e-05); near(h.SG, 1.0815467, 'SG', 1e-05); near(h.sink, 41.8828791, 'sink', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { m: u(20, 80), d: u(4, 12), h: u(20, 80), s: u(0.8, 0.98) }; let r; try { r = hydrometerStem(v); } catch { continue; }
    near(r.SG * r.V, v.m, 'weight equals buoyancy, heavier liquid'); near(v.s * (v.m + (r.A * r.sink) / 10), v.m, 'weight equals buoyancy, lighter liquid');
  }
  for (const bad of [{ m: 20, d: 20, h: 90, s: 0.9 }]) { let threw = false; try { hydrometerStem(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
