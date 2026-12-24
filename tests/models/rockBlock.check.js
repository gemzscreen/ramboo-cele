// Stage 3 checks for js/models/rockBlock.js.
import { rockBlock } from '../../js/models/rockBlock.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 2000 kN at 30 deg, 40 m2, 10 kPa, 35 deg, 10 kPa: 1000 and 1732.051; tan 0.7002075; 1.612795; 1.332712; (1.5 - 1.332712)1000/0.7002075 = 238.9
  const h = rockBlock({ W: 2000, q: 30, A: 40, c: 10, f: 35, u: 10, F0: 1.5 });
  near(h.F1, 1.612795032021943, 'F1', 1e-05); near(h.F2, 1.3327120167380593, 'F2', 1e-05); near(h.T, 238.9119998474489, 'T', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { W: u(500, 5000), q: u(20, 50), A: u(10, 80), c: u(2, 30), f: u(25, 42), u: u(2, 20), F0: 1.5 }; let r; try { r = rockBlock(v); } catch { continue; }
    near((v.c * v.A + (r.N - r.U + r.T) * r.t) / r.S, v.F0, 'safety with the bolts');
  }
  for (const bad of [{ W: 2000, q: 90, A: 40, c: 10, f: 35, u: 10, F0: 1.5 }]) { let threw = false; try { rockBlock(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
