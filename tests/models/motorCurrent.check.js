// Stage 3 checks for js/models/motorCurrent.js.
import { motorCurrent } from '../../js/models/motorCurrent.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 15 kW, 230 V, 0.85, 90%: 16.66667 kW; 16666.67/(338.6186) = 49.2196 A
  const h = motorCurrent({ P: 15, V: 230, pf: 0.85, e: 90 });
  near(h.In, 16.666666666666668, 'In', 1e-05); near(h.I, 49.219971797922064, 'I', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { P: u(2, 75), V: u(200, 460), pf: u(0.7, 0.95), e: u(75, 95) }; let r; try { r = motorCurrent(v); } catch { continue; }
    near((Math.sqrt(3) * v.V * r.I * v.pf * v.e) / 100, 1000 * v.P, 'power');
  }
  for (const bad of [{ P: 15, V: 230, pf: 1.2, e: 90 }]) { let threw = false; try { motorCurrent(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
