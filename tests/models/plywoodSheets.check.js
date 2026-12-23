// Stage 3 checks for js/models/plywoodSheets.js.
import { plywoodSheets } from '../../js/models/plywoodSheets.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 24 columns of 400 mm, 3 m, 2 uses, 10 percent: 115.2; 57.6(1.1)/2.88 = 22
  const h = plywoodSheets({ n: 24, b: 400, H: 3, k: 2, w: 10 });
  near(h.A, 115.2, 'A', 1e-05); near(h.N, 22, 'N', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { n: Math.round(u(8, 60)), b: u(300, 800), H: u(2.5, 5), k: Math.round(u(1, 4)), w: u(5, 20) }; let r; try { r = plywoodSheets(v); } catch { continue; }
    if (r.N * 2.88 * v.k < r.A * (1 + v.w / 100) - 1e-6) failures.push('too few');
  }
  for (const bad of [{ n: 24, b: 0, H: 3, k: 2, w: 10 }]) { let threw = false; try { plywoodSheets(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
