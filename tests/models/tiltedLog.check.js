// Stage 3 checks for js/models/tiltedLog.js.
import { tiltedLog } from '../../js/models/tiltedLog.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 0.8 m, 0.5 m, 0.7, 10 deg: BM 0.1142857, BG 0.075, GM 0.0392857; tan^2 = 0.0310912, half of BM times it 0.0017766; 0.1736482(0.0410623) = 0.0071304; W 9.81(0.7)(0.2513274) = 1.7258653
  const h = tiltedLog({ D: 0.8, h: 0.5, s: 0.7, q: 10 });
  near(h.BM, 0.1142857, 'BM', 1e-05); near(h.GM, 0.0392857, 'GM', 1e-05); near(h.GZ, 0.0071304, 'GZ', 1e-05); near(h.W, 1.7258653, 'W', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { D: u(0.4, 1.4), h: u(0.3, 1.2), s: u(0.3, 0.9), q: u(1, 25) }; let r; try { r = tiltedLog(v); } catch { continue; }
    if (v.q > r.most) continue;
    // Center of the water pushed aside, from upright slices of the tilted cylinder.
    const a = (v.q * Math.PI) / 180; const R = v.D / 2; let V = 0; let X = 0; let Z = 0; const N = 4000; for (let j = 0; j < N; j++) { const x = R * Math.cos((Math.PI * (j + 0.5)) / N); const w = 2 * Math.sqrt(R * R - x * x) * ((R * Math.PI) / N) * Math.sin((Math.PI * (j + 0.5)) / N); const z = r.draft + x * Math.tan(a); V += w * z; X += w * z * x; Z += (w * z * z) / 2; }
    near(9.81 * V, r.W, 'weight and buoyancy', 1e-5); const arm = (X / V) * Math.cos(a) + (Z / V - v.h / 2) * Math.sin(a); if (Math.abs(arm - r.GZ) > 1e-5) failures.push(`righting arm ${r.GZ} vs ${arm}`);
  }
  for (const bad of [{ D: 0.8, h: 0.5, s: 1, q: 10 }]) { let threw = false; try { tiltedLog(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
