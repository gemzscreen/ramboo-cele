// Stage 3 checks for js/models/cupViscometer.js.
import { cupViscometer } from '../../js/models/cupViscometer.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 100 by 150 mm, 1 mm, 60 rev/min, 0.2 N.m, 0.9: area 0.04712389, s 84.882636; V 0.31415927; mu 0.27018982; nu 300.21091
  const h = cupViscometer({ D: 100, h: 150, t: 1, n: 60, T: 0.2, G: 0.9 });
  near(h.s, 84.882636, 's', 1e-6); near(h.mu, 0.27018982, 'mu', 1e-6); near(h.nu, 300.21091, 'nu', 1e-6);
  for (let i = 0; i < runs; i++) {
    const v = { D: u(60, 200), h: u(80, 300), t: u(0.5, 2), n: u(20, 200), T: u(0.05, 1), G: u(0.8, 1.2) }; let r; try { r = cupViscometer(v); } catch { continue; }
    near((v.T * 2 * Math.PI * v.n) / 60, (r.s * r.V * Math.PI * v.D * v.h) / 1e6, 'power in is heat out');
  }
  for (const bad of [{ D: 100, h: 150, t: 0, n: 60, T: 0.2, G: 0.9 }]) { let threw = false; try { cupViscometer(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
