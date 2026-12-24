// Stage 3 checks for js/models/channelTwist.js.
import { channelTwist } from '../../js/models/channelTwist.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 100 and 200 mm, 10 and 5 mm: I = 23.33333; 14 kN: H = 3; e = 300 000/7000 = 42.85714; 600 N m; J = 75; 80 MPa
  const h = channelTwist({ b: 100, h: 200, tf: 10, tw: 5, V: 14 });
  near(h.I, 23.333333333333332, 'I', 1e-05); near(h.H, 3, 'H', 1e-05); near(h.e, 42.857142857142854, 'e', 1e-05); near(h.T, 600, 'T', 1e-05); near(h.q, 80, 'q', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { b: u(50, 120), h: u(100, 350), tf: u(8, 16), tw: u(5, 10), V: u(3, 30) }; let r; try { r = channelTwist(v); } catch { continue; }
    near((3 * v.b * v.b * v.tf) / (6 * v.b * v.tf + v.h * v.tw), r.e, 'closed form');
  }
  for (const bad of [{ b: 0, h: 200, tf: 10, tw: 5, V: 14 }]) { let threw = false; try { channelTwist(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
