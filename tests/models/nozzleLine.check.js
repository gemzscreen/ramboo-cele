// Stage 3 checks for js/models/nozzleLine.js.
import { nozzleLine } from '../../js/models/nozzleLine.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 60 m, 500 m of 300 mm, 0.02, tip 100 mm, 0.05: m = 33.3333/81 = 0.4115226; hv = 60/1.4615226 = 41.05308; V = 28.38095
  const h = nozzleLine({ H: 60, L: 500, D: 300, f: 0.02, d: 100, k: 0.05 });
  near(h.m, 0.41152263, 'm', 0.0001); near(h.hv, 41.053076, 'hv', 0.0001); near(h.V, 28.380945, 'V', 0.0001); near(h.Q, 222.90342, 'Q', 0.0001);
  for (let i = 0; i < runs; i++) {
    const v = { H: u(20, 120), L: u(100, 1500), D: u(200, 500), f: u(0.012, 0.03), d: u(50, 150), k: u(0, 0.1) }; let r; try { r = nozzleLine(v); } catch { continue; }
    const vp = r.V * (v.d / v.D) ** 2; near((v.f * v.L * 1000 * vp * vp) / (v.D * 19.62) + (1 + v.k) * r.hv, v.H, 'energy'); near(0.5 * (r.Q / 1000) * r.V ** 2, r.P, 'kinetic energy');
  }
  for (const bad of [{ H: 60, L: 500, D: 300, f: 0.02, d: 300, k: 0.05 }]) { let threw = false; try { nozzleLine(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
