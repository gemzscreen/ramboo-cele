// Stage 3 checks for js/models/timberBending.js.
import { timberBending } from '../../js/models/timberBending.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 50 x 50, 700 mm, 9.2 kN, 3 kN at 4 mm: 1.5(9200)(700)/125000 = 77.28; 3(3.43e8)/(4 x 6.25e6 x 4) = 10.29; 0.75(9200)/2500 = 2.76
  const h = timberBending({ b: 50, h: 50, L: 700, Pm: 9.2, P1: 3, y1: 4 });
  near(h.mor, 77.28, 'mor', 1e-05); near(h.moe, 10.29, 'moe', 1e-05); near(h.shear, 2.76, 'shear', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { b: u(40, 60), h: u(40, 60), L: u(500, 800), Pm: u(4, 12), P1: u(1, 3.9), y1: u(2, 8) }; let r; try { r = timberBending(v); } catch { continue; }
    near((((v.Pm * 1000 * v.L) / 4) * (v.h / 2)) / r.I, r.mor, 'Mc/I'); near((1000 * v.P1 * v.L ** 3) / (48 * 1000 * r.moe * r.I), v.y1, 'PL³/48EI'); near(r.mor / r.shear, (2 * v.L) / v.h, 'ratio');
  }
  for (const bad of [{ b: 50, h: 50, L: 0, Pm: 9.2, P1: 3, y1: 4 }]) { let threw = false; try { timberBending(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
