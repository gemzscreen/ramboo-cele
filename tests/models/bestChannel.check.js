// Stage 3 checks for js/models/bestChannel.js.
import { bestChannel } from '../../js/models/bestChannel.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 6 m³/s, 0.015, 1 per 1000: y = [0.09(1.58740105)/(2 × 0.0316227766)]^0.375 = 1.35741359; V = 6/3.68514329 = 1.62815921; trap = 2 sqrt(1.7320508 × 3.68514329) = 5.05286272
  const h = bestChannel({ Q: 6, n: 0.015, S: 1 });
  near(h.y, 1.35741359, 'y', 1e-05); near(h.V, 1.62815921, 'V', 1e-05); near(h.trap, 5.05286272, 'trap', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { Q: u(2, 20), n: u(0.011, 0.025), S: u(0.4, 3) }; let r; try { r = bestChannel(v); } catch { continue; }
    near((Math.sqrt(v.S / 1000) * (r.A / r.P) ** (2 / 3)) / v.n, r.V, 'Manning');
    for (const k of [0.97, 1.03]) { const y = r.y * k; if (r.A / y + 2 * y < r.P) failures.push('a shorter perimeter exists'); }
    // Half hexagon with bottom and sides of length a: area 0.75 √3 a², perimeter 3a.
    near(3 * Math.sqrt(r.A / (0.75 * Math.sqrt(3))), r.trap, 'half hexagon');
  }
  for (const bad of [{ Q: 6, n: 0, S: 1 }]) { let threw = false; try { bestChannel(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
