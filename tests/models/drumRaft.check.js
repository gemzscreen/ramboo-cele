// Stage 3 checks for js/models/drumRaft.js.
import { drumRaft } from '../../js/models/drumRaft.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 8 drums 0.58 x 0.88 m, 0.2, 3, 5 kN: B = 2.280849; 13.685 - 4.6 = 9.0851; 9.6/18.2468 = 52.6120%
  const h = drumRaft({ n: 8, d: 0.58, l: 0.88, w: 0.2, D: 3, P: 5 });
  near(h.B, 2.2808543231384277, 'B', 1e-05); near(h.P75, 9.085125938830569, 'P75', 1e-05); near(h.u, 52.611865116787236, 'u', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { n: 4 + Math.floor(u(0, 12)), d: u(0.4, 0.9), l: u(0.7, 1.5), w: u(0.1, 0.4), D: u(1, 6), P: u(1, 12) }; let r; try { r = drumRaft(v); } catch { continue; }
    near((r.u / 100) * v.n * r.B, v.n * v.w + v.D + v.P, 'weight equals the push of the water'); near(((r.P75 + r.own) / (v.n * r.B)) * 100, 75, 'three quarters');
  }
  for (const bad of [{ n: 1, d: 0.58, l: 0.88, w: 0.2, D: 3, P: 50 }]) { let threw = false; try { drumRaft(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
