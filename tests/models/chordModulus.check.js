// Stage 3 checks for js/models/chordModulus.js.
import { chordModulus } from '../../js/models/chordModulus.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 530 and 22 kN, 480 millionths: 29.99186 MPa; 11.99674 - 1.244945 = 10.7518 over 430 millionths = 25.00418 GPa; 25.73947
  const h = chordModulus({ P: 530, P1: 22, e2: 480 });
  near(h.fc, 29.991864831539388, 'fc', 1e-05); near(h.E, 25.004187441827487, 'E', 1e-05); near(h.Ec, 25.73946957745449, 'Ec', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { P: u(300, 800), P1: u(10, 40), e2: u(250, 700) }; let r; try { r = chordModulus(v); } catch { continue; }
    near(r.s1 + (r.E * (v.e2 - 50)) / 1000, r.s2, 'line between the two readings');
  }
  for (const bad of [{ P: 530, P1: 22, e2: 40 }]) { let threw = false; try { chordModulus(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
