// Stage 3 checks for js/models/drumDrop.js.
import { drumDrop } from '../../js/models/drumDrop.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 100 kg on a drum of 100 kg: a = 9.81/1.5 = 6.54; T = 327; 12 m: v^2 = 156.96; 4 m: 19.62; 981 + 150(19.62) = 3924
  const h = drumDrop({ m: 100, M: 100, h: 12, s: 4 });
  near(h.T, 327, 'T', 1e-05); near(h.v, 12.52836781069266, 'v', 1e-05); near(h.F, 3924, 'F', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { m: u(50, 600), M: u(50, 600), h: u(3, 25), s: u(1, 8) }; let r; try { r = drumDrop(v); } catch { continue; }
    near(((v.m + v.M / 2) * r.v ** 2) / 2, v.m * 9.81 * v.h, 'energy of the fall'); near(r.F * v.s, v.m * 9.81 * (v.h + v.s), 'work of the brake'); near(r.T, (v.M / 2) * r.a, 'drum');
  }
  for (const bad of [{ m: 100, M: 0, h: 12, s: 4 }]) { let threw = false; try { drumDrop(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
