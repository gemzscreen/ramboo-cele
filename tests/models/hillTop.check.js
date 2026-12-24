// Stage 3 checks for js/models/hillTop.js.
import { hillTop } from '../../js/models/hillTop.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 1400 kg, 60 km/h, 80 m: a = 3.472222; 8.872889; 18.595111 kN; 28.01428 m/s = 100.8514 km/h
  const h = hillTop({ m: 1400, V: 60, R: 80 });
  near(h.N1, 8.87288888892, 'N1', 1e-05); near(h.N2, 18.59511111108, 'N2', 1e-05); near(h.Vf, 100.85141545858441, 'Vf', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { m: u(800, 3000), V: u(30, 80), R: u(60, 200) }; let r; try { r = hillTop(v); } catch { continue; }
    near(r.N1 + r.N2, 2 * r.W, 'mean is the weight'); near(r.a / 9.81, (v.V / r.Vf) ** 2, 'share of the limit');
  }
  for (const bad of [{ m: 1400, V: 200, R: 80 }]) { let threw = false; try { hillTop(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
