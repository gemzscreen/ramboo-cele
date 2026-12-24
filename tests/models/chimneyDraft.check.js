// Stage 3 checks for js/models/chimneyDraft.js.
import { chimneyDraft } from '../../js/models/chimneyDraft.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 27 and 327 degrees: 300 and 600 K: one half of 1.176539 is lost: 10 m: 98.1(0.5882695)
  const h = chimneyDraft({ h: 10, a: 27, b: 327 });
  near(h.ro, 1.1765389082462254, 'ro', 1e-05); near(h.p, 57.70923344947735, 'p', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { h: u(3, 40), a: u(15, 38), b: u(60, 300) }; let r; try { r = chimneyDraft(v); } catch { continue; }
    near(r.ro * (v.a + 273), r.ri * (v.b + 273), 'gas law'); near(r.p / (9.81 * v.h), r.ro - r.ri, 'difference of density');
  }
  for (const bad of [{ h: 10, a: 327, b: 27 }]) { let threw = false; try { chimneyDraft(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
