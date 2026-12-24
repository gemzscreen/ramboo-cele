// Stage 3 checks for js/models/laceBars.js.
import { laceBars } from '../../js/models/laceBars.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 2000 kN: 40 kN; sine 0.8: 25; 280/0.8 = 350: 2.5 sqrt 12; bar 10 sqrt 12 thick: r = 10, 35: Fe = 1611.3, 0.658^0.153913
  const h = laceBars({ P: 2000, a: 280, w: 50, t: 34.64101615137755, q: 53.13010235415598, Fy: 248 });
  near(h.F, 25, 'F', 1e-05); near(h.tm, 8.660254037844386, 'tm', 1e-05); near(h.Pd, 362.4753955213621, 'Pd', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { P: u(500, 3000), a: u(150, 400), w: u(40, 80), t: u(8, 20), q: u(60, 75), Fy: 248 }; let r; try { r = laceBars(v); } catch { continue; }
    near(2 * r.F * Math.sin((v.q * Math.PI) / 180), 0.02 * v.P, 'both faces'); near(laceBars({ ...v, t: r.tm }).sl, 140, 'limit'); if (r.Fcr > v.Fy) failures.push('stress above yield');
  }
  for (const bad of [{ P: 2000, a: 280, w: 50, t: 10, q: 90, Fy: 248 }]) { let threw = false; try { laceBars(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
