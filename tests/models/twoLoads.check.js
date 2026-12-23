// Stage 3 checks for js/models/twoLoads.js.
import { twoLoads } from '../../js/models/twoLoads.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 60, 40, 20 kg, 3 m: 196.2/110 = 1.7836364; v = 3.2713; 60(8.0263636) = 481.58
  const h = twoLoads({ A: 60, B: 40, M: 20, h: 3 });
  near(h.a, 1.7836363636363635, 'a', 1e-05); near(h.v, 3.271363352154294, 'v', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { A: u(40, 100), B: u(10, 39), M: u(5, 80), h: u(1, 6) }; let r; try { r = twoLoads(v); } catch { continue; }
    near((v.A - v.B) * 9.81 * v.h, 0.5 * (v.A + v.B + v.M / 2) * r.v ** 2, 'energy'); near(r.Ta - r.Tb, (v.M / 2) * r.a, 'pulley');
  }
  for (const bad of [{ A: 40, B: 60, M: 20, h: 3 }]) { let threw = false; try { twoLoads(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
