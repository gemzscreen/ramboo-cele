// Stage 3 checks for js/models/bracedWeakAxis.js.
import { bracedWeakAxis } from '../../js/models/bracedWeakAxis.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 120 and 12, 5 m: 200 pi^2 (120)/100 = 240 pi^2; 200 pi^2 (12)/25 = 96 pi^2; 10 sqrt(0.1)
  const h = bracedWeakAxis({ Ix: 120, Iy: 12, L: 5 });
  near(h.Px, 2368.705056261446, 'Px', 1e-05); near(h.Py, 947.4820225045784, 'Py', 1e-05); near(h.s, 3.1622776601683795, 's', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { Ix: u(40, 400), Iy: u(4, 40), L: u(3, 9) }; let r; try { r = bracedWeakAxis(v); } catch { continue; }
    near((200 * Math.PI ** 2 * v.Iy) / r.s ** 2, r.Px, 'both axes buckle together');
  }
  for (const bad of [{ Ix: 120, Iy: 0, L: 5 }]) { let threw = false; try { bracedWeakAxis(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
