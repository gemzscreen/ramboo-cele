// Stage 3 checks for js/models/pipeBedding.js.
import { pipeBedding } from '../../js/models/pipeBedding.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 1 m wide, 0.1 + 0.4 + 0.3 = 0.8; pipe 0.04 pi = 0.1256637: 0.6743363; 100 m, 20%: 80.92035
  const h = pipeBedding({ L: 100, B: 1, u: 0.1, o: 0.3, D: 400, s: 20 });
  near(h.A, 0.6743362938564084, 'A', 1e-05); near(h.Vl, 80.92035526276901, 'Vl', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { L: u(20, 300), B: u(0.8, 1.6), u: u(0.1, 0.2), o: u(0.15, 0.4), D: u(200, 700), s: u(10, 25) }; let r; try { r = pipeBedding(v); } catch { continue; }
    near(r.V + (Math.PI * v.D * v.D * v.L) / 4e6, v.L * v.B * (v.u + v.o + v.D / 1000), 'sand and pipe fill the space');
  }
  for (const bad of [{ L: 100, B: 0.3, u: 0.1, o: 0.3, D: 400, s: 20 }]) { let threw = false; try { pipeBedding(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
