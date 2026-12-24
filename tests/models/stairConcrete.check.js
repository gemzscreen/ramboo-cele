// Stage 3 checks for js/models/stairConcrete.js.
import { stairConcrete } from '../../js/models/stairConcrete.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 10 steps 150 by 200, waist 100, 1.5 m: s = 250; 15000 + 25000; 0.6 m3
  const h = stairConcrete({ n: 10, R: 150, T: 200, t: 100, w: 1.5 });
  near(h.s, 250, 's', 1e-05); near(h.V, 0.6, 'V', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { n: 6 + Math.floor(u(0, 12)), R: u(140, 200), T: u(240, 320), t: u(90, 180), w: u(1, 2.5) }; let r; try { r = stairConcrete(v); } catch { continue; }
    const c = Math.cos(Math.atan(v.R / v.T)); near(((v.w * v.n * v.T) / 1e6) * (v.t / c + v.R / 2), r.V, 'mean vertical depth times plan');
  }
  for (const bad of [{ n: 0, R: 150, T: 200, t: 100, w: 1.5 }]) { let threw = false; try { stairConcrete(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
