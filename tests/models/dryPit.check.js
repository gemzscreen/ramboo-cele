// Stage 3 checks for js/models/dryPit.js.
import { dryPit } from '../../js/models/dryPit.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: r = 30/root of pi = 16.925688; ln(200/16.925688) = 2.4694749; 10 pi(75)/2.4694749/86.4; ln(200/60) = 1.2039728: 100 - 36.565727
  const h = dryPit({ L: 30, B: 30, K: 10, H: 10, h: 5, R: 200, x: 60 });
  near(h.r, 16.92568750643269, 'r', 1e-05); near(h.Q, 11.0431, 'Q', 0.0001); near(h.s, 2.0354, 's', 0.001);
  let used = 0;
  for (let i = 0; i < runs; i++) {
    const v = { L: u(20, 60), B: u(15, 40), K: u(2, 50), H: u(10, 18), h: u(2, 9), R: u(200, 500), x: u(45, 150) }; let r; try { r = dryPit(v); } catch { continue; }
    used++;
    { const f = (q) => (Math.PI * v.K * (v.H ** 2 - q * q)) / 86.4; near(f(r.y) / Math.log(v.R / v.x), r.Q, 'flow at the house'); near(f(v.h) / Math.log(v.R / r.r), r.Q, 'flow at the pit'); }
    near(Math.PI * r.r ** 2, v.L * v.B, 'area');
  }
  if (used < runs / 4) failures.push(`only ${used} of ${runs} random inputs were accepted`);
  for (const bad of [{ L: 30, B: 30, K: 10, H: 10, h: 11, R: 200, x: 60 }]) { let threw = false; try { dryPit(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
