// Stage 3 checks for js/models/stemOfWall.js.
import { stemOfWall } from '../../js/models/stemOfWall.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 4 m, 400 and 325 mm, 18, 30 deg, 28 and 415: K = 1/3; 102.4 kN m; Rn 1.077186; 863.7 mm2; 4.8(3.675)^2 = 64.827 kN
  const h = stemOfWall({ H: 4, t: 400, d: 325, g: 18, q: 30, fc: 28, fy: 415 });
  near(h.Mu, 102.4, 'Mu', 1e-05); near(h.As, 863.5858395537423, 'As', 1e-05); near(h.Vu, 64.82699999999998, 'Vu', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { H: u(2.5, 5.5), t: u(420, 500), d: u(250, 410), g: u(15, 20), q: u(26, 38), fc: u(21, 35), fy: 415 }; let r; try { r = stemOfWall(v); } catch { continue; }
    near((0.9 * r.As * v.fy * (v.d - (r.As * v.fy) / (1700 * v.fc))) / 1e6, r.Mu, 'moment of the steel'); let s = 0; for (let i = 0; i < 1000; i++) { const y = ((i + 0.5) / 1000) * v.H; s += (1.6 * r.K * v.g * y * (v.H - y) * v.H) / 1000; } near(s, r.Mu, 'sum of strips', 1e-5);
  }
  for (const bad of [{ H: 4, t: 300, d: 325, g: 18, q: 30, fc: 28, fy: 415 }]) { let threw = false; try { stemOfWall(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
