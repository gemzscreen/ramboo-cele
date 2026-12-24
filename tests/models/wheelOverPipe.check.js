// Stage 3 checks for js/models/wheelOverPipe.js.
import { wheelOverPipe } from '../../js/models/wheelOverPipe.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 1.2 and 0.9 m, 18, 70 kN, 30%: 21.6; 273/(9.047787) = 30.17312; 46.59581
  const h = wheelOverPipe({ z: 1.2, D: 0.9, g: 18, W: 70, I: 30 });
  near(h.ps, 21.6, 'ps', 1e-05); near(h.pw, 30.17312462783849, 'pw', 1e-05); near(h.w, 46.595812165054646, 'w', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { z: u(0.6, 3), D: u(0.4, 1.5), g: u(16, 20), W: u(30, 100), I: u(10, 40) }; let r; try { r = wheelOverPipe(v); } catch { continue; }
    const x = wheelOverPipe({ ...v, z: 2 * v.z }); near(x.pw, r.pw / 4, 'twice as deep'); near(x.ps, 2 * r.ps, 'soil');
  }
  for (const bad of [{ z: 0, D: 0.9, g: 18, W: 70, I: 30 }]) { let threw = false; try { wheelOverPipe(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
