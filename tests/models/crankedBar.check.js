// Stage 3 checks for js/models/crankedBar.js.
import { crankedBar } from '../../js/models/crankedBar.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 60 mm, 400 and 300 mm, 4 kN: M 1.6, T 1.2: 16e6/(pi 216000) = 23.578510; s 75.451232, t 28.294212; tm sqrt(37.725616^2 + 28.294212^2) = 47.157020; s1 84.882636
  const h = crankedBar({ d: 60, a: 400, b: 300, P: 4 });
  near(h.s, 75.451232, 's', 2e-6); near(h.tm, 47.15702, 'tm', 2e-6); near(h.s1, 84.882636, 's1', 2e-6);
  for (let i = 0; i < runs; i++) {
    const v = { d: u(40, 100), a: u(200, 900), b: u(150, 600), P: u(1, 12) }; let r; try { r = crankedBar(v); } catch { continue; }
    near(r.s1 + r.s2, r.s, 'sum'); near(-r.s1 * r.s2, r.t ** 2, 'product'); let m = 0; for (let q = 0; q < 180; q += 0.05) { const z = (q * Math.PI) / 90; m = Math.max(m, r.s / 2 + (r.s / 2) * Math.cos(z) + r.t * Math.sin(z)); } near(m, r.s1, 'turning the plane', 1e-5);
  }
  for (const bad of [{ d: 0, a: 400, b: 300, P: 4 }]) { let threw = false; try { crankedBar(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
