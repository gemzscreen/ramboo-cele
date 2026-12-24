// Stage 3 checks for js/models/riverStones.js.
import { riverStones } from '../../js/models/riverStones.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 2 m, 4.7 m/km, G 3: 92.214 Pa; 9.4/0.094 = 100 mm; 150 mm: 3 m
  const h = riverStones({ y: 2, S: 4.7, G: 3, d: 150 });
  near(h.t, 92.214, 't', 1e-05); near(h.dm, 100, 'dm', 1e-05); near(h.ym, 3, 'ym', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { y: u(1, 5), S: u(0.5, 8), G: u(2.5, 2.8), d: u(10, 300) }; let r; try { r = riverStones(v); } catch { continue; }
    near(riverStones({ ...v, y: r.ym }).dm, v.d, 'back to the stone'); near(r.t, 0.047 * (v.G - 1) * 9810 * (r.dm / 1000), 'balance');
  }
  for (const bad of [{ y: 2, S: 4.7, G: 1, d: 150 }]) { let threw = false; try { riverStones(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
