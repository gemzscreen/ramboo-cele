// Stage 3 checks for js/models/rosette45.js.
import { rosette45 } from '../../js/models/rosette45.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 400, 350, -200, steel: g 500; 100 + sqrt(300^2 + 250^2) = 490.512; -290.512; 0.219780(403.359) = 88.650
  const h = rosette45({ a: 400, b: 350, c: -200, E: 200000, n: 0.3 });
  near(h.g, 500, 'g', 1e-05); near(h.e1, 490.51248379533274, 'e1', 1e-05); near(h.s1, 88.65027223224901, 's1', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { a: u(-500, 900), b: u(-500, 900), c: u(-500, 900), E: u(70000, 210000), n: u(0.2, 0.35) }; let r; try { r = rosette45(v); } catch { continue; }
    const at = (q) => (v.a * Math.cos(q) ** 2 + v.c * Math.sin(q) ** 2 + r.g * Math.sin(q) * Math.cos(q)); near(at(Math.PI / 4), v.b, 'gauge at 45 degrees'); let top = -Infinity; for (let i = 0; i < 1800; i++) top = Math.max(top, at((i * Math.PI) / 1800)); near(top, r.e1, 'largest strain of all directions', 1e-3); near((1e6 * (r.s1 - v.n * r.s2)) / v.E, r.e1, 'Hooke');
  }
  for (const bad of [{ a: NaN, b: 350, c: -200, E: 200000, n: 0.3 }]) { let threw = false; try { rosette45(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
