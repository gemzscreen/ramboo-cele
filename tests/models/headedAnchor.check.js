// Stage 3 checks for js/models/headedAnchor.js.
import { headedAnchor } from '../../js/models/headedAnchor.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 200 mm, 25 MPa: 50(2828.427) = 141.421; edge 150: 450/600 = 0.75, 0.7 + 0.15 = 0.85: 0.7(0.6375); 200(0.6375)^(2/3)
  const h = headedAnchor({ hef: 200, ca: 150, fc: 25 });
  near(h.Nb, 141.4213562373095, 'Nb', 1e-05); near(h.Nd, 63.109280220899365, 'Nd', 1e-05); near(h.he, 148.14379134564, 'he', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { hef: u(100, 400), ca: u(70, 700), fc: u(21, 42) }; let r; try { r = headedAnchor(v); } catch { continue; }
    near(headedAnchor({ hef: r.he, ca: 1e5, fc: v.fc }).Nd, r.Nd, 'same strength'); if (v.ca >= 1.5 * v.hef) near(r.Nd, 0.7 * r.Nb, 'far from the edge');
  }
  for (const bad of [{ hef: 200, ca: 0, fc: 25 }]) { let threw = false; try { headedAnchor(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
