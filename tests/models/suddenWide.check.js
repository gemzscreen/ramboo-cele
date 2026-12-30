// Stage 3 checks for js/models/suddenWide.js.
import { suddenWide } from '../../js/models/suddenWide.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 150 to 300 mm, 90 L/s, 100 kPa: 5.09296, 1.27324; 3.81972^2/19.62 = 0.743638; 100 + 12.1585 - 7.29509 = 104.863; 0.656558
  const h = suddenWide({ a: 150, b: 300, Q: 90, p: 100 });
  near(h.h, 0.7436417148061488, 'h', 1e-05); near(h.P, 104.86341681483222, 'P', 1e-05); near(h.N, 0.6565612700023488, 'N', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { a: u(80, 300), b: u(310, 600), Q: u(20, 300), p: u(30, 400) }; let r; try { r = suddenWide(v); } catch { continue; }
    near(r.P - v.p, r.v * (r.V - r.v), 'momentum'); if (r.P <= v.p) failures.push('pressure does not rise');
  }
  for (const bad of [{ a: 350, b: 300, Q: 90, p: 100 }]) { let threw = false; try { suddenWide(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
