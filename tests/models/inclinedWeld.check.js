// Stage 3 checks for js/models/inclinedWeld.js.
import { inclinedWeld } from '../../js/models/inclinedWeld.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 8 mm, 45 deg, 500 kN: 0.45(485)(5.656)/1000 = 1.234422; 1 + 0.5(0.594604) = 1.297302; 500/3.202836 = 156.112 mm
  const h = inclinedWeld({ w: 8, q: 45, P: 500 });
  near(h.b, 1.234422, 'b', 1e-05); near(h.f, 1.2973017787506802, 'f', 1e-05); near(h.L, 156.11166005922416, 'L', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { w: u(5, 12), q: u(10, 90), P: u(150, 900) }; let r; try { r = inclinedWeld(v); } catch { continue; }
    near(2 * r.L * r.b * r.f, v.P, 'force'); const x = inclinedWeld({ ...v, q: 90 }); near(x.f, 1.5, 'force square to the weld');
  }
  for (const bad of [{ w: 8, q: 100, P: 500 }]) { let threw = false; try { inclinedWeld(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
