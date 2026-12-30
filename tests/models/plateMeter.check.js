// Stage 3 checks for js/models/plateMeter.js.
import { plateMeter } from '../../js/models/plateMeter.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 200 and 100 mm, 250 mm, 0.62, 30 L/s: 3.15 m; 30.9015; 0.62(0.00785398)(7.86149)/sqrt(0.9375) = 39.5367 L/s; 143.94
  const h = plateMeter({ D: 200, d: 100, G: 250, C: 0.62, F: 30 });
  near(h.p, 30.9015, 'p', 1e-05); near(h.Q, 39.53672674123998, 'Q', 1e-05); near(h.R, 143.9398666300737, 'R', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { D: u(150, 500), d: u(60, 140), G: u(50, 600), C: u(0.6, 0.65), F: u(5, 80) }; let r; try { r = plateMeter(v); } catch { continue; }
    near(plateMeter({ ...v, G: r.R }).Q, v.F, 'reading at the other flow'); const A = (Math.PI * (v.D / 1000) ** 2) / 4; const q = r.Q / 1000 / v.C; near((q / r.a) ** 2 / 19.62 - (q / A) ** 2 / 19.62, r.h, 'energy without losses');
  }
  for (const bad of [{ D: 200, d: 300, G: 250, C: 0.62, F: 30 }]) { let threw = false; try { plateMeter(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
