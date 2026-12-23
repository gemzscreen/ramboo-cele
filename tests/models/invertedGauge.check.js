// Stage 3 checks for js/models/invertedGauge.js.
import { invertedGauge } from '../../js/models/invertedGauge.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 0.8, 250 mm, 300 mm: 50 mm; 9.81(0.35) = 3.4335; 250(1.44) = 360
  const h = invertedGauge({ s: 0.8, R: 250, z: 300, up: 20 });
  near(h.hf, 50, 'hf', 1e-05); near(h.dp, 3.4335, 'dp', 1e-05); near(h.R2, 360, 'R2', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { s: u(0.6, 0.95), R: u(50, 500), z: u(50, 800), up: u(5, 60) }; let r; try { r = invertedGauge(v); } catch { continue; }
    // Walk through the tube from A up to the oil, across and down to B.
    const xB = 0.7; const xA = xB + v.R / 1000 + v.z / 1000; const pTop = -9.81 * xA; const pB = pTop + 9.81 * v.s * (v.R / 1000) + 9.81 * xB; near(-pB, r.dp, 'walk through the tube'); near(Math.sqrt(r.R2 / v.R), 1 + v.up / 100, 'reading and flow');
  }
  for (const bad of [{ s: 1, R: 250, z: 300, up: 20 }]) { let threw = false; try { invertedGauge(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
