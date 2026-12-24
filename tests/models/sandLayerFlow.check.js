// Stage 3 checks for js/models/sandLayerFlow.js.
import { sandLayerFlow } from '../../js/models/sandLayerFlow.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 12 and 10 m, 100 m apart, 5 m, 20 m/day, 40%, 300 m: 0.02; 200; 1; 300 days
  const h = sandLayerFlow({ h1: 12, h2: 10, l: 100, b: 5, x: 300, k: 20, n: 40 });
  near(h.q, 200, 'q', 1e-05); near(h.v, 1, 'v', 1e-05); near(h.t, 300, 't', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { h1: u(12, 16), h2: u(8, 11.5), l: u(50, 300), b: u(2, 8), x: u(100, 900), k: u(5, 60), n: u(25, 45) }; let r; try { r = sandLayerFlow(v); } catch { continue; }
    near((r.v * v.n * v.b * 100) / 100, r.q, 'flow through the pores');
  }
  for (const bad of [{ h1: 10, h2: 10, l: 100, b: 5, x: 300, k: 20, n: 40 }]) { let threw = false; try { sandLayerFlow(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
