// Stage 3 checks for js/models/rampTank.js.
import { rampTank } from '../../js/models/rampTank.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: ramp 30 deg, 2 m/s2, 1.2 m, 3 m: 1.732051/10.81: 9.103157 deg; 10.19485; 3(2 + 4.905) = 20.715 kPa
  const h = rampTank({ q: 30, a: 2, d: 1.2, L: 3 });
  near(h.s, 9.102942141803965, 's', 1e-05); near(h.p, 10.194851053350412, 'p', 1e-05); near(h.dp, 20.715, 'dp', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { q: u(5, 40), a: u(0.5, 5), d: u(0.5, 2), L: u(2, 6) }; let r; try { r = rampTank(v); } catch { continue; }
    const t = (v.q * Math.PI) / 180; const s = (r.s * Math.PI) / 180; near(r.p * Math.tan(s + t) * v.L, r.dp * v.d, 'the surface is a line of equal pressure');
  }
  for (const bad of [{ q: 30, a: 0, d: 1.2, L: 3 }]) { let threw = false; try { rampTank(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
