// Stage 3 checks for js/models/proppedPanel.js.
import { proppedPanel } from '../../js/models/proppedPanel.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 2.4 m, 1.5 m, 1.2 and 1.6 m, 50 kN: 42.3792; 28.2528; /0.8 = 35.316; 2.4 (1.415789)^(1/3) = 2.694917
  const h = proppedPanel({ h: 2.4, s: 1.5, y: 1.2, x: 1.6, Nm: 50 });
  near(h.F, 42.3792, 'F', 1e-05); near(h.N, 35.316, 'N', 1e-05); near(h.h2, 2.6949088075648224, 'h2', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { h: u(1.5, 4), s: u(0.8, 2.5), y: u(0.8, 2), x: u(0.8, 3), Nm: u(20, 150) }; let r; try { r = proppedPanel(v); } catch { continue; }
    near(proppedPanel({ ...v, h: r.h2 }).N, v.Nm, 'push at the new depth');
  }
  for (const bad of [{ h: 2.4, s: 0, y: 1.2, x: 1.6, Nm: 50 }]) { let threw = false; try { proppedPanel(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
