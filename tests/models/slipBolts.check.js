// Stage 3 checks for js/models/slipBolts.js.
import { slipBolts } from '../../js/models/slipBolts.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 0.3, 142 kN, 2 planes: 96.276; 500: 5.1934, 6; N 200: 1 - 200/962.76 = 0.792264; 457.656
  const h = slipBolts({ u: 0.3, T: 142, ns: 2, P: 500, N: 200 });
  near(h.one, 96.276, 'one', 1e-05); near(h.n, 6, 'n', 1e-05); near(h.k, 0.792263907931364, 'k', 1e-05); near(h.left, 457.656, 'left', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { u: u(0.25, 0.55), T: u(90, 260), ns: 1, P: u(200, 900), N: u(0, 300) }; let r; try { r = slipBolts(v); } catch { continue; }
    if (r.all < v.P - 1e-6 || r.all - r.one >= v.P) failures.push('not the least number of bolts'); near(r.left, v.u * v.ns * (1.13 * v.T * r.n - v.N), 'friction of the grip that is left');
  }
  for (const bad of [{ u: 0, T: 142, ns: 2, P: 500, N: 200 }]) { let threw = false; try { slipBolts(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
