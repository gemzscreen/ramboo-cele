// Stage 3 checks for js/models/seabedPipe.js.
import { seabedPipe } from '../../js/models/seabedPipe.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 600 and 12 mm, 0.5 m3, 1.5, 0.85: 2.844397 - 1.706866 = 1.137531; 6.97/1.706297 = 4.08487; 2.172813 - 1.137531 = 1.035282
  const h = seabedPipe({ D: 600, t: 12, Vc: 0.5, k: 1.5, s: 0.85 });
  near(h.u, 1.1375330007530196, 'u', 1e-05); near(h.S, 4.084863176356804, 'S', 1e-05); near(h.net, 1.035282152090385, 'net', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { D: u(400, 1000), t: u(8, 14), Vc: u(0.3, 1.5), k: u(1.2, 2), s: u(0.8, 0.95) }; let r; try { r = seabedPipe(v); } catch { continue; }
    near(r.S * v.k * r.u, v.Vc * (24 - 10.06), 'one weight for one spacing'); near(r.w + r.oil - r.B, r.net, 'full pipe');
  }
  for (const bad of [{ D: 600, t: 60, Vc: 0.5, k: 1.5, s: 0.85 }]) { let threw = false; try { seabedPipe(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
