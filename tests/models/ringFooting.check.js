// Stage 3 checks for js/models/ringFooting.js.
import { ringFooting } from '../../js/models/ringFooting.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 10 and 6 m: A = 16 pi, S = 8704 pi/320 = 27.2 pi; 1600 pi, 800 pi kN, 544 pi: 100 + 20 = 120; 50 - 20 = 30; 1.7(800 pi)
  const h = ringFooting({ Do: 10, Di: 6, P: 5026.548245743669, Pe: 2513.2741228718346, M: 1709.0264035528476 });
  near(h.q, 120, 'q', 1e-05); near(h.qe, 30, 'qe', 1e-05); near(h.Mm, 4272.566008882119, 'Mm', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { Do: u(8, 14), Di: u(4, 7), P: u(4000, 9000), Pe: u(2000, 3500), M: u(300, 1500) }; let r; try { r = ringFooting(v); } catch { continue; }
    near(ringFooting({ ...v, M: r.Mm * (1 - 1e-9) }).qe, 0, 'edge just free'); near(((v.Do ** 2 + v.Di ** 2) / (8 * v.Do)) * v.Pe, r.Mm, 'core of a ring');
  }
  for (const bad of [{ Do: 10, Di: 10, P: 5000, Pe: 2500, M: 1000 }]) { let threw = false; try { ringFooting(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
