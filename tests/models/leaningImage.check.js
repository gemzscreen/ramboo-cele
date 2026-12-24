// Stage 3 checks for js/models/leaningImage.js.
import { leaningImage } from '../../js/models/leaningImage.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 1500 m, 90 mm, 3 mm: 50 m
  const h = leaningImage({ H: 1500, R: 90, d: 3 });
  near(h.h, 50, 'h', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { H: u(600, 2500), R: u(40, 110), d: u(1, 12) }; let r; try { r = leaningImage(v); } catch { continue; }
    const f = 152; const X = (v.R * (v.H - r.h)) / f; near((f * X) / v.H, v.R - v.d, 'image of the foot');
  }
  for (const bad of [{ H: 1500, R: 90, d: 90 }]) { let threw = false; try { leaningImage(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
