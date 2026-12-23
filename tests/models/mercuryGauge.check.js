// Stage 3 checks for js/models/mercuryGauge.js.
import { mercuryGauge } from '../../js/models/mercuryGauge.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 0.6 m, 0.35 m, 20 kPa: 9.81(4.76 - 0.6) = 40.8096; 0.35 + 20/(9.81(13.1)) = 0.505628701
  const h = mercuryGauge({ a: 0.6, h: 0.35, dp: 20 });
  near(h.p, 40.8096, 'p', 1e-05); near(h.abs, 142.1096, 'abs', 1e-05); near(h.h2, 0.505628701, 'h2', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { a: u(0.2, 1), h: u(0.2, 0.8), dp: u(5, 60) }; let r; try { r = mercuryGauge(v); } catch { continue; }
    // The mercury in the leg to the pipe drops by half of the change.
    near(9.81 * (13.6 * r.h2 - (v.a + r.dh / 2)), r.p + v.dp, 'balance after the rise');
  }
  for (const bad of [{ a: 6, h: 0.35, dp: 20 }]) { let threw = false; try { mercuryGauge(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
