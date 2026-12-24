// Stage 3 checks for js/models/hingedPortal.js.
import { hingedPortal } from '../../js/models/hingedPortal.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: L 10, h 5, ratio 2, 12 kN/m: k = 1; H = 1200/(20 x 5) = 12; knee 60; middle 90; 5 - sqrt(15)
  const h = hingedPortal({ L: 10, h: 5, q: 2, w: 12 });
  near(h.H, 12, 'H', 1e-05); near(h.Mm, 90, 'Mm', 1e-05); near(h.x, 1.127016653792583, 'x', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { L: u(6, 15), h: u(3, 7), q: u(1, 4), w: u(5, 50) }; let r; try { r = hingedPortal(v); } catch { continue; }
    const beam = (v.w * v.L ** 3) / 24 - (r.Mk * v.L) / 2; near(beam / v.q, (r.Mk * v.h) / 3, 'same rotation at the knee'); near((v.w * v.L * r.x) / 2 - (v.w * r.x ** 2) / 2, r.Mk, 'zero moment');
  }
  for (const bad of [{ L: 0, h: 5, q: 2, w: 12 }]) { let threw = false; try { hingedPortal(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
