// Stage 3 checks for js/models/layerPour.js.
import { layerPour } from '../../js/models/layerPour.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 20 by 12 m, 400 mm, 2 h, 6 m3: 48; 7.5
  const h = layerPour({ L: 20, B: 12, t: 400, ts: 2, V: 6 });
  near(h.Q, 48, 'Q', 1e-05); near(h.gap, 7.5, 'gap', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { L: u(8, 40), B: u(6, 20), t: u(250, 500), ts: u(1, 3), V: u(4, 8) }; let r; try { r = layerPour(v); } catch { continue; }
    near(((v.ts * 60) / r.gap) * v.V, (v.L * v.B * v.t) / 1000, 'one layer in time');
  }
  for (const bad of [{ L: 20, B: 12, t: 400, ts: 0, V: 6 }]) { let threw = false; try { layerPour(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
