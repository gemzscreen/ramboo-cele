// Influence lines, against equilibrium of the two parts of the beam.
import { influenceBeam } from '../../js/models/influenceBeam.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: L = 10, a = 4, x = 7, P = 20: RA = 6, V = 6, M = 24; largest M = 20(4)(6)/10 = 48.
  const h = influenceBeam({ L: 10, a: 4, x: 7, P: 20 });
  near(h.RA, 6, 'RA'); near(h.V, 6, 'V'); near(h.M, 24, 'M'); near(h.Mmax, 48, 'Mmax');
  for (let i = 0; i < runs; i++) {
    const L = u(4, 20); const v = { L, a: L * u(0.05, 0.95), x: L * u(0, 1), P: u(5, 100) };
    const r = influenceBeam(v); const RA = (v.P * (L - v.x)) / L; const left = v.x < v.a ? v.P : 0;
    near(r.RA, RA, 'RA'); near(r.V, RA - left, 'V'); near(r.M, RA * v.a - left * (v.a - v.x), 'M'); near(r.vRight - r.vLeft, 1, 'jump of the shear line');
    if (r.M > r.Mmax + 1e-9) failures.push('M above its largest value');
  }
  return failures;
}
