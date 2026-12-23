// Stage 3 checks for js/models/stirrupStrength.js.
import { stirrupStrength } from '../../js/models/stirrupStrength.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 300 x 500, 150 mm, 6 m, 28 MPa: 0.17(5.29150262)(150) = 134.933317; 157.079633(275)(500)/150 = 143989.66; 0.75(278.92298) = 209.19224; /2.5 = 83.676893; 3 - 50.599994/83.676893
  const h = stirrupStrength({ b: 300, d: 500, s: 150, Ln: 6, fc: 28 });
  near(h.phiVn, 209.19224, 'phiVn', 1e-05); near(h.wu, 83.676893, 'wu', 1e-05); near(h.x, 2.3952941, 'x', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { b: u(250, 400), d: u(400, 650), s: u(100, 200), Ln: u(4, 9), fc: u(21, 35) }; let r; try { r = stirrupStrength(v); } catch { continue; }
    const V = (x) => r.wu * (v.Ln / 2 - x); near(V(v.d / 1000), r.phiVn, 'at d from the face'); near(V(r.x), 0.375 * r.Vc, 'end of the stirrups'); near(r.phiVn / 0.75 - r.Vc, r.Vs, 'parts');
  }
  for (const bad of [{ b: 300, d: 500, s: 260, Ln: 6, fc: 28 }]) { let threw = false; try { stirrupStrength(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
