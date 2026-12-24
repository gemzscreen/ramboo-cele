// Stage 3 checks for js/models/iceBall.js.
import { iceBall } from '../../js/models/iceBall.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 400 to 300 mm in 2 h, 12.5% left: 200 mm at 50 mm per hour, 4 h
  const h = iceBall({ D0: 400, D1: 300, t1: 2, p: 12.5 });
  near(h.b, 50, 'b', 1e-05); near(h.D, 200, 'D', 1e-05); near(h.t, 4, 't', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { D0: u(200, 600), D1: u(100, 190), t1: u(1, 8), p: u(5, 60) }; let r; try { r = iceBall(v); } catch { continue; }
    const dt = r.t / 20000; let V = (Math.PI * v.D0 ** 3) / 6; const V0 = V; for (let i = 0; i < 20000; i++) V -= (r.b / 2) * Math.PI * ((6 * V) / Math.PI) ** (2 / 3) * dt; near(V / V0, v.p / 100, 'step by step', 2e-3);
  }
  for (const bad of [{ D0: 400, D1: 400, t1: 2, p: 12.5 }]) { let threw = false; try { iceBall(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
