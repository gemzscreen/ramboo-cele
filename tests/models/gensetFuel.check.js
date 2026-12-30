// Stage 3 checks for js/models/gensetFuel.js.
import { gensetFuel } from '../../js/models/gensetFuel.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 60 kW, 10 h, 30%, 36 MJ: 2160; 7200; 200
  const h = gensetFuel({ P: 60, t: 10, e: 30, q: 36 });
  near(h.H, 7200, 'H', 1e-05); near(h.V, 200, 'V', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { P: u(10, 200), t: u(1, 24), e: u(20, 45), q: u(33, 39) }; let r; try { r = gensetFuel(v); } catch { continue; }
    near((r.V * v.q * v.e) / 100 / (3600 * v.t) * 1000, v.P, 'power from the fuel');
  }
  for (const bad of [{ P: 60, t: 10, e: 0, q: 36 }]) { let threw = false; try { gensetFuel(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
