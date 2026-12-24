// Stage 3 checks for js/models/guyPole.js.
import { guyedMast } from '../../js/models/guyedMast.js';
import { guyPole } from '../../js/models/guyPole.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 6 kN, 4 m, 3 m: U = 8 kN, T = 10 kN; a block of 20 kN: 2.5; 1.5(24)/20 = 1.8 m
  const h = guyPole({ H: 6, h: 4, a: 3, W: 20 });
  near(h.T, 10, 'T', 1e-05); near(h.U, 8, 'U', 1e-05); near(h.q, 53.13010235415598, 'q', 1e-05); near(h.F, 2.5, 'F', 1e-05); near(h.am, 1.8, 'am', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { H: u(2, 15), h: u(4, 9), a: u(1.5, 8), W: 30 }; let r; try { r = guyPole(v); } catch { continue; }
    const o = guyedMast({ F: v.H, h: v.h, a: v.a, b: 1e-7 }); near(2 * o.T, r.T, 'two guys on one line'); near(o.C, r.N, 'pole'); near(guyPole({ ...v, a: r.am }).F, 1.5, 'distance for 1.5');
  }
  for (const bad of [{ H: 6, h: 0, a: 3, W: 20 }]) { let threw = false; try { guyPole(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
