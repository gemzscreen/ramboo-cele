// Stage 3 checks for js/models/coilSpring.js.
import { coilSpring } from '../../js/models/coilSpring.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 80 and 10 mm, 1000 N: 640/pi (1.0625); 8 x 1000 x 512 000 x 8/(80 000 x 10 000) = 40.96; h = 61.44: 40.96 + sqrt(6710.9) = 122.88
  const h = coilSpring({ D: 80, d: 10, n: 8, P: 1000, h: 61.44, G: 80 });
  near(h.tau, 216.45072260497767, 'tau', 1e-05); near(h.y, 40.96, 'y', 1e-05); near(h.ym, 122.88, 'ym', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { D: u(50, 150), d: u(6, 16), n: u(5, 12), P: u(300, 3000), h: u(20, 200), G: 80 }; let r; try { r = coilSpring(v); } catch { continue; }
    near(v.P * (v.h + r.ym), ((v.P / r.y) * r.ym ** 2) / 2, 'energy'); near(r.tw + r.dir, r.tau, 'both shears'); const J = (Math.PI * v.d ** 4) / 32; near((((v.P * v.D) / 2) * Math.PI * v.D * v.n * v.D) / 2 / (1000 * v.G * J), r.y, 'twist of the wire');
  }
  for (const bad of [{ D: 80, d: 100, n: 8, P: 1000, h: 100, G: 80 }]) { let threw = false; try { coilSpring(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
