// Stage 3 checks for js/models/fullMovingTank.js.
import { fullMovingTank } from '../../js/models/fullMovingTank.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 6 by 1.6 by 2 m, 0.8, 2.5: 12; 24.5568; 36.5568/2(3.2) = 58.49088; 20.09088
  const h = fullMovingTank({ L: 6, H: 1.6, b: 2, G: 0.8, a: 2.5 });
  near(h.pt, 12, 'pt', 1e-05); near(h.pb, 24.5568, 'pb', 1e-05); near(h.F, 58.49088, 'F', 1e-05); near(h.Ff, 20.09088, 'Ff', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { L: u(3, 10), H: u(1, 2.2), b: u(1.5, 2.5), G: u(0.7, 1.1), a: u(0.5, 4) }; let r; try { r = fullMovingTank(v); } catch { continue; }
    near(r.F - r.Ff, v.G * v.L * v.H * v.b * v.a, 'the walls push the liquid along');
  }
  for (const bad of [{ L: 6, H: 0, b: 2, G: 0.8, a: 2.5 }]) { let threw = false; try { fullMovingTank(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
