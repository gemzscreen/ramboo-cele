// Stage 3 checks for js/models/ringOfDam.js.
import { ringOfDam } from '../../js/models/ringOfDam.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 80 m, 60 degrees, 50 m of water, 5 m thick, 5 MPa: r = 80; 39240 kN; 7.848 MPa; 7.848 m; arc 83.7758 m; 657.4725 m3
  const h = ringOfDam({ B: 80, h: 50, t: 5, q: 60, s: 5 });
  near(h.r, 80, 'r', 1e-05); near(h.T, 39240, 'T', 1e-05); near(h.f, 7.848, 'f', 1e-05); near(h.V, 657.4725105432719, 'V', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { B: u(30, 150), h: u(5, 100), t: u(1, 12), q: u(30, 170), s: u(2, 8) }; let r; try { r = ringOfDam(v); } catch { continue; }
    near(2 * r.T * Math.sin((v.q * Math.PI) / 360), 9.81 * v.h * v.B, 'balance across the valley'); if (ringOfDam({ ...v, q: 133.56 }).V > r.V + 1e-6) failures.push('least concrete near 133.6 degrees');
  }
  for (const bad of [{ B: 80, h: 50, t: 0, q: 60, s: 5 }]) { let threw = false; try { ringOfDam(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
