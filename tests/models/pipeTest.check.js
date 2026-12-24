// Stage 3 checks for js/models/pipeTest.js.
import { pipeTest } from '../../js/models/pipeTest.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 1000 m, 400 mm, 5 mm, 2 MPa: 125.6637 m3; 114.2397 L; 100.5310 L; 20 L lost: 40/214.7707 = 0.1862451 MPa
  const h = pipeTest({ L: 1000, D: 400, t: 5, p: 2, q: 20 });
  near(h.V, 125.66370614359172, 'V', 1e-05); near(h.a, 114.23973285781065, 'a', 1e-05); near(h.b, 100.53096491487338, 'b', 1e-05); near(h.dp, 0.1862451461713669, 'dp', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { L: u(300, 3000), D: u(200, 800), t: u(4, 12), p: u(1, 4), q: u(5, 40) }; let r; try { r = pipeTest(v); } catch { continue; }
    near(((1000 * r.V * r.dp) / 2200) * (1 + (2200 * v.D) / (200000 * v.t)), v.q, 'the leak is what the lower pressure lets go');
  }
  for (const bad of [{ L: 1000, D: 400, t: 50, p: 2, q: 20 }]) { let threw = false; try { pipeTest(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
