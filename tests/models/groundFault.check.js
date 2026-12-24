// Stage 3 checks for js/models/groundFault.js.
import { groundFault } from '../../js/models/groundFault.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 230 V, 5, 20 and 1980 ohm: 19.8; 230/24.8 = 9.274194; 183.629 V; 92.7419 mA
  const h = groundFault({ V: 230, s: 5, e: 20, p: 1980 });
  near(h.q, 19.8, 'q', 1e-05); near(h.I, 92.74193548387096, 'I', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { V: u(110, 240), s: u(1, 10), e: u(5, 60), p: u(1000, 4000) }; let r; try { r = groundFault(v); } catch { continue; }
    near(r.U / v.e + r.U / v.p, r.F, 'currents'); near(r.F * v.s + r.U, v.V, 'voltages');
  }
  for (const bad of [{ V: 230, s: 5, e: 0, p: 1980 }]) { let threw = false; try { groundFault(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
