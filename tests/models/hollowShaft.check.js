// Stage 3 checks for js/models/hollowShaft.js.
import { hollowShaft } from '../../js/models/hollowShaft.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 100 and 60 mm, 12 kN.m: J = 0.0981747704(8.704e7) = 8545132; 6e8/8545132 = 70.215454; 100(0.8704)^(1/3) = 95.479; 1 - 6400/9116.24
  const h = hollowShaft({ D: 100, d: 60, T: 12 });
  near(h.tau, 70.21545, 'tau', 1e-05); near(h.Ds, 95.47934, 'Ds', 1e-05); near(h.save, 29.79511, 'save', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { D: u(60, 200), d: u(20, 55), T: u(1, 30) }; let r; try { r = hollowShaft(v); } catch { continue; }
    // Torque carried by thin rings.
    let T = 0; const N = 2000; for (let i = 0; i < N; i++) { const q = v.d / 2 + ((i + 0.5) * (v.D - v.d)) / 2 / N; T += 2 * Math.PI * q * q * ((r.tau * q) / (v.D / 2)) * ((v.D - v.d) / 2 / N); } near(T / 1e6, v.T, 'torque by rings', 1e-5);
    near((Math.PI * r.Ds ** 3 * r.tau) / 16e6, v.T, 'solid shaft'); if (!(r.save > 0)) failures.push('no steel saved');
  }
  for (const bad of [{ D: 60, d: 60, T: 5 }]) { let threw = false; try { hollowShaft(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
