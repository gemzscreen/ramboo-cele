// Stage 3 checks for js/models/fillEarth.js.
import { fillEarth } from '../../js/models/fillEarth.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 18, 12%, 13 and 17.5, 2000 m3, 10 m3: 16.07143; 35000/16.07143 = 2177.778; 23.62637%; 2692.308, so 270
  const h = fillEarth({ g: 18, w: 12, gl: 13, gf: 17.5, V: 2000, q: 10 });
  near(h.Vb, 2177.7777777777783, 'Vb', 1e-05); near(h.S, 23.62637362637361, 'S', 1e-05); near(h.T, 270, 'T', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { g: u(16.5, 19.5), w: u(8, 20), gl: u(11, 13.5), gf: u(16, 18.5), V: u(500, 5000), q: u(6, 15) }; let r; try { r = fillEarth(v); } catch { continue; }
    near(r.Vb * (1 + r.S / 100), r.Vl, 'swell of the pit volume'); if (!(r.T * v.q >= r.Vl - 1e-6 && (r.T - 1) * v.q < r.Vl)) failures.push('trips');
  }
  for (const bad of [{ g: 13, w: 12, gl: 13, gf: 17.5, V: 2000, q: 10 }]) { let threw = false; try { fillEarth(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
