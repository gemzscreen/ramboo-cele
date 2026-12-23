// Stage 3 checks for js/models/incliningTest.js.
import { incliningTest } from '../../js/models/incliningTest.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 8 by 20 m, 1.5 m, 40 kN, 5 m, 1.5 deg, 2: W 2354.4; 200/(2354.4)(0.026185921) = 3.2440078; BM 3.5555556; KG 1.0615478; x2 6.6679
  const h = incliningTest({ B: 8, L: 20, d: 1.5, w: 40, x: 5, q: 1.5, q2: 2 });
  near(h.W, 2354.4, 'W', 1e-6); near(h.GM, 3.2440078, 'GM', 1e-6); near(h.KG, 1.0615478, 'KG', 1e-6);
  for (let i = 0; i < runs; i++) {
    const v = { B: u(6, 14), L: u(15, 40), d: u(0.8, 2.5), w: u(20, 80), x: u(2, 6), q: u(0.5, 3), q2: u(1, 4) }; let r; try { r = incliningTest(v); } catch { continue; }
    // Heel the box and find the center of buoyancy from the wedges.
    const t = Math.tan((v.q * Math.PI) / 180); let m = 0; const N = 4000; for (let j = 0; j < N; j++) { const y = -v.B / 2 + ((j + 0.5) * v.B) / N; m += (y * (v.d + y * t) * v.B) / N; } near(m / (v.B * v.d) / t, r.BM, 'shift of the center of buoyancy', 1e-5); near(r.x2 / v.x, Math.tan((v.q2 * Math.PI) / 180) / t, 'heel in step with the distance');
  }
  for (const bad of [{ B: 8, L: 20, d: 0, w: 40, x: 5, q: 1.5, q2: 2 }]) { let threw = false; try { incliningTest(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
