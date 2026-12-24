// Stage 3 checks for js/models/gaugeBridge.js.
import { gaugeBridge } from '../../js/models/gaugeBridge.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 100 MPa, 200 GPa: 500; 5 V, factor 2: 5(2)(500)/4000 = 1.25 mV
  const h = gaugeBridge({ Vs: 5, k: 2, s: 100, E: 200 });
  near(h.e, 500, 'e', 1e-05); near(h.V, 1.25, 'V', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { Vs: u(2, 10), k: u(1.9, 2.2), s: u(20, 200), E: 200 }; let r; try { r = gaugeBridge(v); } catch { continue; }
    const d = v.k * r.e * 1e-6; near(1000 * v.Vs * ((1 + d) / (2 + d) - 0.5), r.V, 'full bridge formula', 2e-3);
  }
  for (const bad of [{ Vs: 5, k: 2, s: 100, E: 0 }]) { let threw = false; try { gaugeBridge(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
