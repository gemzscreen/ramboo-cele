// Stage 3 checks for js/models/dredgedFill.js.
import { dredgedFill } from '../../js/models/dredgedFill.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 170(2.7)/1.7 = 270; 3780/0.27 = 14 000; 20 h; 11 300
  const h = dredgedFill({ r: 1.17, G: 2.7, d: 1.4, V: 2700, q: 700 });
  near(h.s, 270, 's', 1e-05); near(h.t, 20, 't', 1e-05); near(h.w, 11.3, 'w', 1e-05);
  let used = 0;
  for (let i = 0; i < runs; i++) {
    const v = { r: u(1.05, 1.4), G: u(2.6, 2.8), d: u(1.3, 1.7), V: u(1000, 50000), q: u(100, 2000) }; let r; try { r = dredgedFill(v); } catch { continue; }
    used++;
    { const water = r.m * (1 - r.s / 1000 / v.G); const kept = v.V * (1 - v.d / v.G); near(1000 * r.w, water - kept, 'balance of the water'); near((r.m * r.s) / 1000 + water, r.m * v.r, 'mass of the mix'); }
  }
  if (used < runs / 4) failures.push(`only ${used} of ${runs} random inputs were accepted`);
  for (const bad of [{ r: 2.2, G: 2.7, d: 1.5, V: 1000, q: 500 }]) { let threw = false; try { dredgedFill(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
