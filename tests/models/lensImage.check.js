// Stage 3 checks for js/models/lensImage.js.
import { lensImage } from '../../js/models/lensImage.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: f 20 cm: mark at 30 cm, image 60 cm behind, twice as large; mark at 10 cm: 200/(-10) = -20 cm, twice as large
  const h = lensImage({ f: 20, d: 10 });
  near(h.i, -20, 'i', 1e-05); near(h.M, 2, 'M', 1e-05); near(h.D, 10, 'D', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { f: u(5, 30), d: u(3, 90) }; let r; try { r = lensImage(v); } catch { continue; }
    near(1 / v.d + 1 / r.i, 1 / v.f, 'lens equation'); near(r.M, v.f / Math.abs(v.d - v.f), 'size'); if (v.d < v.f !== r.i < 0) failures.push('side of the image');
  }
  for (const bad of [{ f: 0, d: 10 }]) { let threw = false; try { lensImage(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
