// Stage 3 checks for js/models/contourAcross.js.
import { contourAcross } from '../../js/models/contourAcross.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: (40, 10): 100 + 800 = 900; 30 m
  const h = contourAcross({ a: 40, b: 10 });
  near(h.K, 900, 'K', 1e-05); near(h.Y, 30, 'Y', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { a: u(10, 150), b: u(10, 150) }; let r; try { r = contourAcross(v); } catch { continue; }
    let x = v.a; let y = v.b; const n = 400; const h = -v.a / n; const f = (p, q) => -p / (2 * q); for (let i = 0; i < n; i++) { const k1 = f(x, y); const k2 = f(x + h / 2, y + (h * k1) / 2); const k3 = f(x + h / 2, y + (h * k2) / 2); const k4 = f(x + h, y + h * k3); y += (h * (k1 + 2 * k2 + 2 * k3 + k4)) / 6; x += h; } near(y, r.Y, 'steps along the curve', 1e-4);
  }
  for (const bad of [{ a: 0, b: 10 }]) { let threw = false; try { contourAcross(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
