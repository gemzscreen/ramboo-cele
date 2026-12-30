// Stage 3 checks for js/models/webJunction.js.
import { webJunction } from '../../js/models/webJunction.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 200 x 20, 440, 10 mm: I = (200(440)^3 - 190(400)^3)/12 = 406 400 000; Q = 840 000; 250 kN m, 300 kN: 123.031; 62.0079; 61.5157 + 87.3454
  const h = webJunction({ b: 200, t: 20, h: 440, w: 10, M: 250, V: 300 });
  near(h.I, 406400000.0, 'I', 1e-05); near(h.s, 123.03149606299213, 's', 1e-05); near(h.q, 62.00787401574803, 'q', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { b: u(150, 350), t: u(12, 30), h: u(300, 700), w: u(8, 16), M: u(50, 800), V: u(50, 800) }; let r; try { r = webJunction(v); } catch { continue; }
    near(2 * (v.b * v.t * ((v.h - v.t) / 2) ** 2 + (v.b * v.t ** 3) / 12) + (v.w * (v.h - 2 * v.t) ** 3) / 12, r.I, 'inertia by parts'); near(r.p * (r.p - r.s), r.q ** 2, 'principal stress');
  }
  for (const bad of [{ b: 200, t: 20, h: 40, w: 10, M: 250, V: 300 }]) { let threw = false; try { webJunction(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
