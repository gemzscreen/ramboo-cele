// Stage 3 checks for js/models/stringPitch.js.
import { stringPitch } from '../../js/models/stringPitch.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 400 N, 0.8 m, 12.5 g/m: c = sqrt(32000) = 178.885438; f = 111.803399
  const h = stringPitch({ T: 400, L: 0.8, mu: 12.5 });
  near(h.c, 178.885438, 'c', 1e-05); near(h.f, 111.803399, 'f', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { T: u(50, 5000), L: u(0.3, 5), mu: u(2, 200) }; let r; try { r = stringPitch(v); } catch { continue; }
    near(4 * v.L ** 2 * r.f ** 2 * v.mu / 1000, v.T, 'tension from the pitch'); near(stringPitch({ ...v, T: 4 * v.T }).f, 2 * r.f, 'four times the tension');
  }
  for (const bad of [{ T: 400, L: 0, mu: 12.5 }]) { let threw = false; try { stringPitch(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
