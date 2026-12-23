// The circle at failure touches the strength line.
import { mohrCoulomb } from '../../js/models/mohrCoulomb.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what) => { if (Math.abs(a - b) > 1e-6 * Math.max(1, Math.abs(b)) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: c = 0, phi = 30, s3 = 100: s1 = 300 at failure; at 200 half the strength is used.
  const h = mohrCoulomb({ c: 0, phi: 30, s3: 100, s1: 200 });
  near(h.s1f, 300, 's1f'); near(h.used, 50, 'used'); near(h.theta, 60, 'theta');
  for (let i = 0; i < runs; i++) {
    const v = { c: u(0, 60), phi: u(5, 45), s3: u(20, 300) };
    const r = mohrCoulomb({ ...v, s1: v.s3 });
    const a = (v.phi * Math.PI) / 180;
    near(((r.s1f + v.s3) / 2) * Math.sin(a) + v.c * Math.cos(a), (r.s1f - v.s3) / 2, 'distance from the centre to the line');
    near(r.used, 0, 'no deviator');
  }
  return failures;
}
