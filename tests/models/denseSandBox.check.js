// Stage 3 checks for js/models/denseSandBox.js.
import { denseSandBox } from '../../js/models/denseSandBox.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 540, 470, 340 N, 0.15 and 0.8 mm: 150 kPa; 41.036; 32.196; 10.620 degrees
  const h = denseSandBox({ N: 540, Tp: 470, Tr: 340, dv: 0.15, dh: 0.8 });
  near(h.s, 150, 's', 1e-05); near(h.fp, 41.03534527714388, 'fp', 1e-05); near(h.fr, 32.19573393471325, 'fr', 1e-05); near(h.y, 10.619655276155134, 'y', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { N: u(150, 1200), Tp: u(400, 900), Tr: u(100, 380), dv: u(0.05, 0.3), dh: u(0.5, 1.2) }; let r; try { r = denseSandBox(v); } catch { continue; }
    near(Math.tan((r.fp * Math.PI) / 180) / Math.tan((r.fr * Math.PI) / 180), v.Tp / v.Tr, 'ratio of the forces');
  }
  for (const bad of [{ N: 540, Tp: 300, Tr: 340, dv: 0.15, dh: 0.8 }]) { let threw = false; try { denseSandBox(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
