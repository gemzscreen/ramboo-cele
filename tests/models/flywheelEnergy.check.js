// Stage 3 checks for js/models/flywheelEnergy.js.
import { flywheelEnergy } from '../../js/models/flywheelEnergy.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 400 kg, 0.5 m, 300 to 240 rpm: I 100; 31.415927 and 25.132741; 50(986.96044 - 631.65468) = 17.765288 kJ
  const h = flywheelEnergy({ m: 400, k: 0.5, n1: 300, n2: 240 });
  near(h.I, 100, 'I', 1e-05); near(h.E, 17.765288, 'E', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { m: u(100, 900), k: u(0.3, 0.9), n1: u(200, 500), n2: u(50, 190) }; let r; try { r = flywheelEnergy(v); } catch { continue; }
    near((r.I * (r.w1 - r.w2) * (r.w1 + r.w2)) / 2000, r.E, 'mean speed times loss of momentum');
  }
  for (const bad of [{ m: 400, k: 0.5, n1: 300, n2: 340 }]) { let threw = false; try { flywheelEnergy(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
