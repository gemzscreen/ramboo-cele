// Stage 3 checks for js/models/rollerCurb.js.
import { rollerCurb } from '../../js/models/rollerCurb.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 5 kN, 1000 mm, step 100: y = 400, x = 300: 3.75; 3; atan 0.75 = 36.86990
  const h = rollerCurb({ W: 5, D: 1000, c: 100 });
  near(h.P, 3.75, 'P', 1e-05); near(h.Pm, 3, 'Pm', 1e-05); near(h.q, 36.86989764584402, 'q', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { W: u(2, 20), D: u(600, 1500), c: u(40, 200) }; let r; try { r = rollerCurb(v); } catch { continue; }
    const a = (r.q * Math.PI) / 180; for (const b of [a - 0.1, a + 0.1]) if ((v.W * r.x) / (r.y * Math.cos(b) + r.x * Math.sin(b)) < r.Pm) failures.push('not the least'); near(r.Pm * r.y * Math.cos(a) + r.Pm * r.x * Math.sin(a), v.W * r.x, 'moments about the edge');
  }
  for (const bad of [{ W: 5, D: 1000, c: 500 }]) { let threw = false; try { rollerCurb(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
