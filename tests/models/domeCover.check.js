// Stage 3 checks for js/models/domeCover.js.
import { domeCover } from '../../js/models/domeCover.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 0.6 m, 3 m, 40 kN: A 1.13097336; 9.81(3.39292007 - 0.45238934) = 28.8466; 9.81(0.56548668)(3 - 0.25464791); 40/11.0948486 + 0.4
  const h = domeCover({ R: 0.6, h: 3, F: 40 });
  near(h.V, 28.846606, 'V', 1e-05); near(h.half, 15.229643, 'half', 1e-05); near(h.hmax, 4.005277, 'hmax', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { R: u(0.3, 1.2), h: u(1.5, 6), F: u(20, 100) }; let r; try { r = domeCover(v); } catch { continue; }
    // Pressure on small patches of the half sphere: t from the top, p around.
    let V = 0; let X = 0; const n = 200; for (let i = 0; i < n; i++) { const t = ((i + 0.5) * Math.PI) / 2 / n; for (let j = 0; j < n; j++) { const p = -Math.PI / 2 + ((j + 0.5) * Math.PI) / n; const dA = v.R * v.R * Math.sin(t) * (Math.PI / 2 / n) * (Math.PI / n); const q = 9.81 * (v.h - v.R * Math.cos(t)); V += 2 * q * Math.cos(t) * dA; X += q * Math.sin(t) * Math.cos(p) * dA; } } near(V, r.V, 'down, patch by patch', 1e-4); near(X, r.half, 'level, patch by patch', 1e-4);
  }
  for (const bad of [{ R: 0.6, h: 0.5, F: 40 }]) { let threw = false; try { domeCover(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
