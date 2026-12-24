// Stage 3 checks for js/models/floorDiaphragm.js.
import { floorDiaphragm } from '../../js/models/floorDiaphragm.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 400 + 600 kN on 4000 kN: 0.25(2000) = 500, between 440 and 880; 500/40 = 12.5; 500(40)/160 = 125
  const h = floorDiaphragm({ F2: 400, F3: 600, w2: 2000, w3: 2000, Ca: 0.44, L: 40, D: 20 });
  near(h.Fp, 500, 'Fp', 1e-05); near(h.q, 12.5, 'q', 1e-05); near(h.C, 125, 'C', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { F2: u(100, 500), F3: u(200, 900), w2: u(1000, 4000), w3: u(1000, 4000), Ca: 0.44, L: u(20, 50), D: u(10, 25) }; let r; try { r = floorDiaphragm(v); } catch { continue; }
    if (r.Fp < r.lo - 1e-9 || r.Fp > r.hi + 1e-9) failures.push('outside the limits'); near(r.C * v.D, ((r.Fp / v.L) * v.L ** 2) / 8, 'chord couple');
  }
  for (const bad of [{ F2: 400, F3: 600, w2: 0, w3: 2000, Ca: 0.44, L: 40, D: 20 }]) { let threw = false; try { floorDiaphragm(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
