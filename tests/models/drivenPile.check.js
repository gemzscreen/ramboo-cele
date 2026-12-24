// Stage 3 checks for js/models/drivenPile.js.
import { drivenPile } from '../../js/models/drivenPile.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 40 and 60 kN, 1 m, 0.8, 0.5, 7.46 mm, 5: 55/100; 32 000(0.55)/10 = 1760; 352 kN
  const h = drivenPile({ W: 40, Wp: 60, h: 1, e: 0.8, n: 0.5, s: 7.46, F: 5 });
  near(h.k, 55, 'k', 1e-05); near(h.Pu, 1760, 'Pu', 1e-05); near(h.Pa, 352, 'Pa', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { W: u(20, 80), Wp: u(15, 90), h: u(0.6, 1.5), e: u(0.7, 0.9), n: u(0.25, 0.5), s: u(2, 12), F: 5 }; let r; try { r = drivenPile(v); } catch { continue; }
    near((r.Pu * (v.s + 2.54)) / 1000, (v.e * v.W * v.h * r.k) / 100, 'work of the soil');
  }
  for (const bad of [{ W: 40, Wp: 60, h: 1, e: 0.8, n: 1, s: 7, F: 5 }]) { let threw = false; try { drivenPile(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
