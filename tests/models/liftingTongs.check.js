// Stage 3 checks for js/models/liftingTongs.js.
import { liftingTongs } from '../../js/models/liftingTongs.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 8 kN, tan = 3/4: T = 5, H = 3; N = (4 x 0.5 + 3 x 0.4)/0.5 = 6.4; 4/6.4
  const h = liftingTongs({ W: 8, a: 0.3, c: 0.2, h: 0.4, d: 0.5, q: 36.86989764584402 });
  near(h.T, 5, 'T', 1e-05); near(h.N, 6.4, 'N', 1e-05); near(h.mu, 0.625, 'mu', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { W: u(2, 20), a: u(0.2, 0.6), c: u(0.1, 0.5), h: u(0.2, 0.6), d: u(0.3, 0.8), q: u(20, 60) }; let r; try { r = liftingTongs(v); } catch { continue; }
    const [Ox, Oy] = [r.H + r.N, 0]; const about = (px, py, x, y, X, Y) => (x - px) * Y - (y - py) * X; near(about(v.c, -v.d, -v.a, v.h, r.H, v.W / 2) + about(v.c, -v.d, 0, 0, -Ox, Oy), 0, 'moments about the jaw', 1e-6, 1);
  }
  for (const bad of [{ W: 8, a: 0.3, c: 0.2, h: 0.4, d: 0.5, q: 90 }]) { let threw = false; try { liftingTongs(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
