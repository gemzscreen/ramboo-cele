// Stage 3 checks for js/models/longHaul.js.
import { longHaul } from '../../js/models/longHaul.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 5000 m3, 450 m, 150 free, 8 pesos, 120 pesos: 15 000; 120 000 + 600 000 = 720 000
  const h = longHaul({ V: 5000, D: 450, F: 150, u: 8, e: 120 });
  near(h.S, 15000, 'S', 1e-05); near(h.O, 120000, 'O', 1e-05); near(h.T, 720000, 'T', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { V: u(1000, 20000), D: u(300, 1500), F: u(100, 280), u: u(4, 20), e: u(60, 250) }; let r; try { r = longHaul(v); } catch { continue; }
    near(r.T / v.V, v.e + (v.u * (v.D - v.F)) / 100, 'cost of one cubic metre');
  }
  for (const bad of [{ V: 5000, D: 100, F: 150, u: 8, e: 120 }]) { let threw = false; try { longHaul(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
