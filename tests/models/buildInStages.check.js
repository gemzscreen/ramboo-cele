// Stage 3 checks for js/models/buildInStages.js.
import { buildInStages } from '../../js/models/buildInStages.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 40, 24, 25, 8 years, 0.3, 10%: 25(0.4665074) = 11.66268; 0.3(5.334926) = 1.600478; 2.736837
  const h = buildInStages({ F: 40, S1: 24, S2: 25, n: 8, k: 0.3, i: 10 });
  near(h.p, 11.662684505243327, 'p', 1e-05); near(h.q, 1.600477859370801, 'q', 1e-05); near(h.D, 2.7368376353858723, 'D', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { F: u(30, 80), S1: u(15, 40), S2: u(15, 50), n: 3 + Math.floor(u(0, 12)), k: u(0.1, 1), i: u(5, 15) }; let r; try { r = buildInStages(v); } catch { continue; }
    let s = v.S1; for (let y = 1; y <= v.n; y++) s += v.k / (1 + v.i / 100) ** y; near(s + v.S2 / (1 + v.i / 100) ** v.n, r.T, 'year by year');
  }
  for (const bad of [{ F: 40, S1: 24, S2: 25, n: 8, k: 0.3, i: 0 }]) { let threw = false; try { buildInStages(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
