// Stage 3 checks for js/models/pitHaul.js.
import { pitHaul } from '../../js/models/pitHaul.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 10 x 6 m, 3 m, 1:1, 25%: 60, 117, 192; 3(720)/6 = 360; 450
  const h = pitHaul({ a: 10, b: 6, d: 3, s: 1, w: 25 });
  near(h.V, 360, 'V', 1e-05); near(h.loose, 450, 'loose', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { a: u(5, 30), b: u(5, 20), d: u(1, 5), s: u(0.3, 1.5), w: u(10, 40) }; let r; try { r = pitHaul(v); } catch { continue; }
    let V = 0; for (let i = 0; i < 4000; i++) { const z = ((i + 0.5) * v.d) / 4000; V += ((v.a + 2 * v.s * z) * (v.b + 2 * v.s * z) * v.d) / 4000; } near(V, r.V, 'level slices', 1e-6);
  }
  for (const bad of [{ a: 10, b: 6, d: 0, s: 1, w: 25 }]) { let threw = false; try { pitHaul(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
