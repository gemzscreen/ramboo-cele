// Stage 3 checks for js/models/overlayOrder.js.
import { overlayOrder } from '../../js/models/overlayOrder.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 2.4 km by 6.7 m: 16 080 m^2; 58 mm: 932.64 m^3; 2.35: 2191.704 t; 3%: 2257.455
  const h = overlayOrder({ L: 2.4, W: 6.7, t: 50, r: 8, d: 2.35, w: 3 });
  near(h.V, 932.64, 'V', 1e-05); near(h.T, 2257.45512, 'T', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { L: u(0.5, 6), W: u(5, 12), t: u(35, 90), r: u(3, 20), d: u(2.2, 2.45), w: u(1, 8) }; let r; try { r = overlayOrder(v); } catch { continue; }
    near(r.T / (1 + v.w / 100) / r.A, ((v.t + v.r) * v.d) / 1000, 'tonnes on one square meter');
  }
  for (const bad of [{ L: 2.4, W: 6.7, t: 50, r: 8, d: 0, w: 3 }]) { let threw = false; try { overlayOrder(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
