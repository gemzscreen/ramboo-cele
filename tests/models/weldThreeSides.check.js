// Stage 3 checks for js/models/weldThreeSides.js.
import { weldThreeSides } from '../../js/models/weldThreeSides.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 150 mm, 200 mm, 8 mm, 700 kN: 1.226786 kN/mm; 490.715; 184.018; 674.733; 417.107 + 276.027 = 693.134; 285.298
  const h = weldThreeSides({ b: 150, l: 200, z: 8, F: 700 });
  near(h.S, 490.7145599999999, 'S', 1e-05); near(h.P, 693.1343159999999, 'P', 1e-05); near(h.n, 285.2982393675053, 'n', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { b: u(80, 300), l: u(80, 300), z: u(5, 12), F: u(200, 1200) }; let r; try { r = weldThreeSides(v); } catch { continue; }
    near(2 * r.n * r.u, v.F, 'side welds alone'); if ((r.H > r.G) !== (v.b > 0.6 * v.l)) failures.push('which sum governs');
  }
  for (const bad of [{ b: 150, l: 0, z: 8, F: 700 }]) { let threw = false; try { weldThreeSides(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
