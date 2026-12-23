// Stage 3 checks for js/models/shakenMachine.js.
import { shakenMachine } from '../../js/models/shakenMachine.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 100 kg, 39.478418 kN/m: fn sqrt(394.78418)/6.2831853 = 3.1622777; 3 Hz, 10 percent: r 0.94868330, 1 - r2 = 0.1, 2zr = 0.18973666; D 1/sqrt(0.01 + 0.036) = 4.6625240
  const h = shakenMachine({ m: 100, k: 39.478418, z: 10, F: 100, f: 3, t: 0 });
  near(h.fn, 3.1622777, 'fn', 2e-6); near(h.D, 4.662524, 'D', 2e-6);
  for (let i = 0; i < runs; i++) {
    const v = { m: u(50, 400), k: u(20, 200), z: u(2, 30), F: u(50, 500), f: u(0.5, 9), t: u(0, 3) }; let r; try { r = shakenMachine(v); } catch { continue; }
    // Movement, speed and acceleration by differences must satisfy the equation of motion.
    const h = 1e-4; const y = (t) => shakenMachine({ ...v, t }).y / 1000; const T = v.t + h; const a = (y(T + h) - 2 * y(T) + y(T - h)) / (h * h); const s = (y(T + h) - y(T - h)) / (2 * h); const c = 2 * (v.z / 100) * Math.sqrt(1000 * v.k * v.m); const left = v.m * a + c * s + 1000 * v.k * y(T); if (Math.abs(left - v.F * Math.sin(2 * Math.PI * v.f * T)) > 0.01 * v.F) failures.push('equation of motion');
  }
  for (const bad of [{ m: 0, k: 40, z: 10, F: 100, f: 3, t: 0 }]) { let threw = false; try { shakenMachine(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
