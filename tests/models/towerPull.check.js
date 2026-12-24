// Stage 3 checks for js/models/towerPull.js.
import { towerPull } from '../../js/models/towerPull.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 2 m, 2 m of soil 18 kN/m3, 0.5 m pad: 4(12 + 36) = 192; 30 degrees: 2(2)(0.5)(18)(4)tan 30 = 83.13844; half of the sum
  const h = towerPull({ B: 2, Hs: 2, t: 0.5, g: 18, q: 30, F: 2 });
  near(h.W, 192, 'W', 1e-05); near(h.S, 83.13843876330611, 'S', 1e-05); near(h.Pa, 137.56921938165306, 'Pa', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { B: u(1.5, 3.5), Hs: u(1, 3), t: u(0.3, 0.6), g: u(16, 20), q: u(28, 38), F: 2 }; let r; try { r = towerPull(v); } catch { continue; }
    let s = 0; const n = 400; for (let i = 0; i < n; i++) { const z = ((i + 0.5) * v.Hs) / n; s += (4 * v.B * r.K * v.g * z * Math.tan((v.q * Math.PI) / 180) * v.Hs) / n; } near(s, r.S, 'friction by layers');
  }
  for (const bad of [{ B: 2, Hs: 0, t: 0.5, g: 18, q: 30, F: 2 }]) { let threw = false; try { towerPull(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
