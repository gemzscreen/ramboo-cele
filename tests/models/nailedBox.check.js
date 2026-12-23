// Stage 3 checks for js/models/nailedBox.js.
import { nailedBox } from '../../js/models/nailedBox.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 250 x 350, 50 mm, 7 kN, 900 N: I = (250 x 350³ - 150 x 250³)/12 = 697.916667e6; Q = 1875; q = 18.8059701; s = 95.7142857
  const h = nailedBox({ b: 250, h: 350, t: 50, V: 7, F: 900 });
  near(h.I, 697.916667, 'I', 1e-05); near(h.q, 18.8059701, 'q', 1e-05); near(h.s, 95.7142857, 's', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { b: u(180, 320), h: u(250, 500), t: u(25, 60), V: u(3, 15), F: u(400, 1500) }; let r; try { r = nailedBox(v); } catch { continue; }
    // Built up from its four planks.
    const web = v.h - 2 * v.t; const plank = (v.b * v.t ** 3) / 12 + v.b * v.t * ((v.h - v.t) / 2) ** 2; near((2 * plank + (2 * v.t * web ** 3) / 12) / 1e6, r.I, 'inertia by planks');
    // Force in the plank changes by q for each mm when the moment changes by V.
    const sigma = (y) => (1000 * v.V * y) / (r.I * 1e6); near(sigma((v.h - v.t) / 2) * v.b * v.t, r.q, 'change of plank force');
  }
  for (const bad of [{ b: 250, h: 350, t: 130, V: 7, F: 900 }]) { let threw = false; try { nailedBox(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
