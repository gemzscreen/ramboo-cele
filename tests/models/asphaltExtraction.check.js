// Stage 3 checks for js/models/asphaltExtraction.js.
import { asphaltExtraction } from '../../js/models/asphaltExtraction.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 1200, 1122, 12: 66; 5.5%
  const h = asphaltExtraction({ W: 1200, A: 1122, c: 12 });
  near(h.P, 5.5, 'P', 1e-05); near(h.asphalt, 66, 'asphalt', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { W: u(1000, 1500), A: u(850, 930), c: u(3, 20) }; let r; try { r = asphaltExtraction(v); } catch { continue; }
    near(r.P / 100, r.onAgg / 100 / (1 + r.onAgg / 100), 'two bases');
  }
  for (const bad of [{ W: 1200, A: 1195, c: 12 }]) { let threw = false; try { asphaltExtraction(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
