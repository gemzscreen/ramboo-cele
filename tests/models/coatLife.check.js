// Stage 3 checks for js/models/coatLife.js.
import { coatLife } from '../../js/models/coatLife.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 300 and 500 pesos, 4 years, 10%: 94.6412; 0.528311; 7.8830 years
  const h = coatLife({ P: 300, Q: 500, n: 4, i: 10 });
  near(h.A, 94.6412411118293, 'A', 1e-05); near(h.N, 7.884102357022799, 'N', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { P: u(200, 500), Q: u(500, 900), n: u(3, 8), i: u(4, 14) }; let r; try { r = coatLife(v); } catch { continue; }
    const j = v.i / 100; near((v.Q * j) / (1 - (1 + j) ** -r.N), r.A, 'same yearly cost');
  }
  for (const bad of [{ P: 500, Q: 300, n: 4, i: 10 }]) { let threw = false; try { coatLife(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
