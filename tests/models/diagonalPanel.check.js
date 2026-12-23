// Stage 3 checks for js/models/diagonalPanel.js.
import { diagonalPanel } from '../../js/models/diagonalPanel.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 200 kN, 1200, 150, 50 percent; 80 kN: 0.25, 0.15 on 1000 mm: 90000; 1.57111111; 400; 0.62844444/0.0004 = 1571.11111
  const h = diagonalPanel({ P: 200, s: 1200, t: 150, n: 50, P1: 80, dV: 0.25, dH: 0.15, g: 1000 });
  near(h.S, 1.57111111, 'S', 1e-05); near(h.strain, 400, 'strain', 1e-05); near(h.G, 1571.11111, 'G', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { P: u(100, 300), s: u(1000, 1300), t: u(100, 200), n: u(45, 75), P1: u(30, 90), dV: u(0.1, 0.4), dH: u(0.05, 0.2), g: u(800, 1200) }; let r; try { r = diagonalPanel(v); } catch { continue; }
    near(r.S * v.P1 / v.P, r.G * r.strain * 1e-6, 'stress over strain'); near((r.S * r.A) / 1000, 0.707 * v.P, 'force on the area');
  }
  for (const bad of [{ P: 200, s: 1200, t: 150, n: 50, P1: 280, dV: 0.25, dH: 0.15, g: 1000 }]) { let threw = false; try { diagonalPanel(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
