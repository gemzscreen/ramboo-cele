// Stage 3 checks for js/models/capacitorBank.js.
import { capacitorBank } from '../../js/models/capacitorBank.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 120 kW, 0.75 to 0.95: 105.8301 - 39.4421 = 66.3880
  const h = capacitorBank({ P: 120, c1: 0.75, c2: 0.95 });
  near(h.Q1, 105.83005244258362, 'Q1', 1e-05); near(h.Q2, 39.44209262146357, 'Q2', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { P: u(30, 300), c1: u(0.6, 0.8), c2: u(0.85, 1) }; let r; try { r = capacitorBank(v); } catch { continue; }
    near(Math.hypot(v.P, r.Q1), r.S1, 'power triangle before'); near(Math.hypot(v.P, r.Q1 - r.Qc), r.S2, 'power triangle after');
  }
  for (const bad of [{ P: 120, c1: 0.95, c2: 0.75 }]) { let threw = false; try { capacitorBank(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
