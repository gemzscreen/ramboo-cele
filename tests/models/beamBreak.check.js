// Stage 3 checks for js/models/beamBreak.js.
import { beamBreak } from '../../js/models/beamBreak.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 150 x 150 x 450, 30 kN: 4.0; 32 kN, 15 mm: a 135, 3.84; fc 25: 3.1
  const h = beamBreak({ b: 150, d: 150, L: 450, P: 30, Q: 32, x: 15, fc: 25 });
  near(h.R, 4, 'R', 1e-05); near(h.R2, 3.84, 'R2', 1e-05); near(h.code, 3.1, 'code', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { b: u(100, 200), d: u(100, 200), L: u(300, 600), P: u(15, 50), Q: u(15, 50), x: u(0, 14), fc: u(20, 40) }; let r; try { r = beamBreak(v); } catch { continue; }
    const S = (v.b * v.d * v.d) / 6; near(((v.P / 2) * 1000 * (v.L / 3)) / S, r.R, 'moment over section modulus'); near(((v.Q / 2) * 1000 * r.a) / S, r.R2, 'moment at the break');
  }
  for (const bad of [{ b: 150, d: 150, L: 450, P: 30, Q: 32, x: 60, fc: 25 }]) { let threw = false; try { beamBreak(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
