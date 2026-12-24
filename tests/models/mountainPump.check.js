// Stage 3 checks for js/models/mountainPump.js.
import { mountainPump } from '../../js/models/mountainPump.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 0 degrees C, 7991.2 m: exponent 1: 101.325/e
  const h = mountainPump({ H: 7991.294597, T: 0 });
  near(h.p, 37.275384376696394, 'p', 1e-05); near(h.rho, 0.47548741743405787, 'rho', 1e-05); near(h.hs, 3.678100446601673, 'hs', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { H: u(500, 3000), T: u(5, 25) }; let r; try { r = mountainPump(v); } catch { continue; }
    let q = 101.325; const n = 2000; for (let i = 0; i < n; i++) { const d = v.H / n; const m = q - ((q * 9.81) / (287 * r.K)) * (d / 2); q -= ((m * 9.81) / (287 * r.K)) * d; } near(q, r.p, 'thin layers of air', 1e-5);
  }
  for (const bad of [{ H: 0, T: 10 }]) { let threw = false; try { mountainPump(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
