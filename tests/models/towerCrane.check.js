// Stage 3 checks for js/models/towerCrane.js.
import { towerCrane } from '../../js/models/towerCrane.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 400, 200, 50 kN; 10, 15, 2, 30 m, 40 kN: 2000 - 750 = 1250; 1200 - 1250 = -50; (800 + 2400 - 650)/28 = 91.07143
  const h = towerCrane({ W: 400, C: 200, J: 50, c: 10, j: 15, b: 2, r: 30, P: 40 });
  near(h.B, 1250, 'B', 1e-05); near(h.M, -50, 'M', 1e-05); near(h.Pt, 91.07142857142857, 'Pt', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { W: u(300, 900), C: u(80, 250), J: u(30, 80), c: u(8, 14), j: u(12, 22), b: u(2, 4), r: u(20, 45), P: u(20, 90) }; let r; try { r = towerCrane(v); } catch { continue; }
    near(towerCrane({ ...v, P: r.Pt }).M, (v.W + v.C + v.J + r.Pt) * v.b, 'the resultant reaches the edge of the base');
  }
  for (const bad of [{ W: 400, C: 200, J: 50, c: 10, j: 15, b: 2, r: 2, P: 40 }]) { let threw = false; try { towerCrane(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
