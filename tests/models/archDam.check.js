// Stage 3 checks for js/models/archDam.js.
import { archDam } from '../../js/models/archDam.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 80 m, 120 deg, 40 m, 4 MPa: 40/0.8660254 = 46.18802; 392.4(46.18802) = 18124.18; 4.531045 m
  const h = archDam({ B: 80, q: 120, h: 40, s: 4 });
  near(h.r, 46.188021535170066, 'r', 1e-05); near(h.T, 18124.179650400732, 'T', 1e-05); near(h.t, 4.5310449126001835, 't', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { B: u(30, 150), q: u(80, 150), h: u(15, 80), s: u(2, 7) }; let r; try { r = archDam(v); } catch { continue; }
    near(2 * r.T * Math.sin((v.q * Math.PI) / 360), r.p * v.B, 'balance of the ring');
  }
  for (const bad of [{ B: 80, q: 190, h: 40, s: 4 }]) { let threw = false; try { archDam(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
