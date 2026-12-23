// Stage 3 checks for js/models/transitionPhi.js.
import { transitionPhi } from '../../js/models/transitionPhi.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 300 by 500, 2167.5 mm2, 21 MPa: a 170, c 200, 4.5; 0.65 + 0.25(2.5/3) = 0.85833333; 910350(415) = 377.79525
  const h = transitionPhi({ b: 300, d: 500, As: 2167.5, fc: 21 });
  near(h.et, 4.5, 'et', 1e-05); near(h.phi, 0.85833333, 'phi', 1e-05); near(h.Mn, 377.79525, 'Mn', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { b: u(250, 400), d: u(400, 700), As: u(1500, 4000), fc: u(21, 28) }; let r; try { r = transitionPhi(v); } catch { continue; }
    near(0.85 * v.fc * v.b * r.a, v.As * 420, 'forces'); near((0.003 + r.et / 1000) / v.d, 0.003 / r.c, 'similar triangles'); if (r.et > 5 && r.phi !== 0.9) failures.push('tension control'); if (r.et < 2 && r.phi !== 0.65) failures.push('compression control');
  }
  for (const bad of [{ b: 300, d: 500, As: 0, fc: 21 }]) { let threw = false; try { transitionPhi(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
