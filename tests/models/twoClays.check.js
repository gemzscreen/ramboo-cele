// Stage 3 checks for js/models/twoClays.js.
import { twoClays } from '../../js/models/twoClays.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 800/16 = 50; 50; 800/49 = 16.326531 x 0.4
  const h = twoClays({ P: 800, B: 2, t: 1, a: 2, b: 4, m: 0.5, n: 0.1 });
  near(h.p, 50, 'p', 1e-05); near(h.s, 50, 's', 1e-05); near(h.S, 56.53061224489796, 'S', 1e-05);
  let used = 0;
  for (let i = 0; i < runs; i++) {
    const v = { P: u(200, 3000), B: u(1, 5), t: u(0.2, 2), a: u(0.5, 4), b: u(1, 6), m: u(0.1, 1), n: u(0.05, 0.5) }; let r; try { r = twoClays(v); } catch { continue; }
    used++;
    { const x = (z) => v.B + z; near(Math.sqrt(v.P / r.p), x(v.t + v.a / 2), 'side of the square in the upper clay'); near(Math.sqrt((v.P * v.n * v.b) / (r.S - r.s)), x(v.t + v.a + v.b / 2), 'side in the lower clay'); }
  }
  if (used < runs / 4) failures.push(`only ${used} of ${runs} random inputs were accepted`);
  for (const bad of [{ P: 900, B: 0, t: 1, a: 2, b: 4, m: 0.4, n: 0.25 }]) { let threw = false; try { twoClays(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
