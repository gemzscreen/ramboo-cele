// Stage 3 checks for js/models/trolleyCrane.js.
import { trolleyCrane } from '../../js/models/trolleyCrane.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 600, 160 at 13, 80 at 18, base 2.5 each way, 20 kN at 32.5 m: (1500 + 2480 - 1240)/30 = 91.3333; F 4.566667; back (1500 + 1640)/1680 = 1.869048; M = 650 - 640 = 10
  const h = trolleyCrane({ P: 20, C: 160, W: 600, J: 80, r: 32.5, c: 13, j: 18, b: 2.5 });
  near(h.Pt, 91.33333333333333, 'Pt', 1e-05); near(h.F, 4.566666666666666, 'F', 1e-05); near(h.Fb, 1.869047619047619, 'Fb', 1e-05); near(h.M, 10, 'M', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { P: u(5, 100), C: u(60, 300), W: 600, J: 80, r: u(5, 50), c: 13, j: 18, b: 2.5 }; let r; try { r = trolleyCrane(v); } catch { continue; }
    const lift = v.W * v.b + v.C * (v.c + v.b) - v.J * (v.j - v.b) - v.P * (v.r - v.b); if ((lift > 0) !== (r.F > 1)) failures.push('moments about the front edge');
  }
  for (const bad of [{ P: 20, C: 160, W: 600, J: 80, r: 2, c: 13, j: 18, b: 2.5 }]) { let threw = false; try { trolleyCrane(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
