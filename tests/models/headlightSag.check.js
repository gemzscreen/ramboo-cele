// Stage 3 checks for js/models/headlightSag.js.
import { nightSag } from '../../js/models/nightSag.js';
import { headlightSag } from '../../js/models/headlightSag.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 3% down and up, S = 100: L = 6(10000)/470 = 127.6596; 72 km/h: 50 + 400/6.8 = 108.8235 m
  const h = headlightSag({ g1: 3, g2: 3, L: 6000 / 47, V: 72 });
  near(h.S, 100, 'S', 1e-05); near(h.D, 108.82352941176471, 'D', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { g1: u(1.5, 6), g2: u(1.5, 6), L: u(40, 400), V: u(40, 100) }; let r; try { r = headlightSag(v); } catch { continue; }
    near(r.y(r.S), 0.6 + ((1.75 - v.g1) * r.S) / 100, 'beam meets the road'); if (r.Lm > 1) near(headlightSag({ ...v, L: r.Lm }).S, r.D, 'least length lights the stopping distance'); if (r.Lm > r.D) near(nightSag({ ...v, S: r.D }).L, r.Lm, 'long curve');
  }
  for (const bad of [{ g1: 0, g2: 3, L: 100, V: 72 }]) { let threw = false; try { headlightSag(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
