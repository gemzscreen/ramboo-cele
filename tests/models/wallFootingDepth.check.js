// Stage 3 checks for js/models/wallFootingDepth.js.
import { wallFootingDepth } from '../../js/models/wallFootingDepth.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 0.3 and 2 m, 150 and 100 kN/m, 25 MPa: 170; 170(0.85)/(170 + 637.5) = 0.178947368; 170(0.671052632) = 114.078947
  const h = wallFootingDepth({ t: 0.3, B: 2, D: 150, Lv: 100, fc: 25 });
  near(h.q, 170, 'q', 1e-05); near(h.d, 178.947368, 'd', 1e-05); near(h.V, 114.078947, 'V', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { t: u(0.2, 0.4), B: u(1.5, 4), D: u(80, 300), Lv: u(50, 250), fc: u(20, 30) }; let r; try { r = wallFootingDepth(v); } catch { continue; }
    near((0.75 * 0.17 * Math.sqrt(v.fc) * 1000 * r.d) / 1000, r.V, 'strength equals shear');
  }
  for (const bad of [{ t: 2, B: 2, D: 150, Lv: 100, fc: 25 }]) { let threw = false; try { wallFootingDepth(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
