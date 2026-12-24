// Stage 3 checks for js/models/slantJoint.js.
import { slantJoint } from '../../js/models/slantJoint.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 30 kN, 100 x 150, 30 deg: 2 MPa; 0.8660254; 0.5; limits 0.9 and 0.4 MPa: 31.17691 and 24 kN
  const h = slantJoint({ P: 30, b: 100, h: 150, q: 30, ta: 0.9, sa: 0.4 });
  near(h.t, 0.8660254037844386, 't', 1e-05); near(h.s, 0.5, 's', 1e-05); near(h.Pa, 24, 'Pa', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { P: u(10, 60), b: u(60, 150), h: u(80, 250), q: u(12, 60), ta: u(0.5, 1.5), sa: u(0.2, 0.8) }; let r; try { r = slantJoint(v); } catch { continue; }
    near(Math.hypot(r.t, r.s), r.p * Math.sin((v.q * Math.PI) / 180), 'force on the joint over its area');
  }
  for (const bad of [{ P: 30, b: 100, h: 150, q: 90, ta: 0.9, sa: 0.4 }]) { let threw = false; try { slantJoint(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
