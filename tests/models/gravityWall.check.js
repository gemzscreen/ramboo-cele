// Stage 3 checks for js/models/gravityWall.js.
import { gravityWall } from '../../js/models/gravityWall.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 0.6 and 2.4 m, 4 m, 17, 30°, 0.5: Pa = 45.3333333; W1 = 56.4, W2 = 84.6; RM = 118.44 + 101.52 = 219.96; OM = 60.4444444; FSo 3.63904412; FSs 1.55514706; x = 1.13131600; qmax = 58.75(1.17171) = 68.8380
  const h = gravityWall({ b: 0.6, B: 2.4, H: 4, g: 17, phi: 30, mu: 0.5 });
  near(h.FSo, 3.63904412, 'FSo', 1e-05); near(h.FSs, 1.55514706, 'FSs', 1e-05); near(h.qmax, 68.8383, 'qmax', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { b: u(0.3, 0.9), B: u(1.5, 4), H: u(3, 6), g: u(16, 19), phi: u(28, 38), mu: u(0.4, 0.6) }; let r; try { r = gravityWall(v); } catch { continue; }
    const qmin = (2 * r.W) / v.B - r.qmax; const heavyToe = r.e >= 0; const [toe, heel] = heavyToe ? [r.qmax, qmin] : [qmin, r.qmax];
    near((heel * v.B ** 2) / 2 + ((toe - heel) * v.B ** 2) / 6, r.RM - r.OM, 'soil pressure balances the moments about the toe');
  }
  for (const bad of [{ b: 0.6, B: 0.5, H: 4, g: 17, phi: 30, mu: 0.5 }]) { let threw = false; try { gravityWall(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
