// Stage 3 checks for js/models/riverCrossing.js.
import { riverCrossing } from '../../js/models/riverCrossing.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 5 and 3 m/s, 200 m: 4 m/s; 50 s; 36.8699 degrees
  const h = riverCrossing({ v: 5, c: 3, B: 200 });
  near(h.u, 4, 'u', 1e-05); near(h.t, 50, 't', 1e-05); near(h.q, 36.86989764584402, 'q', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { v: u(3, 8), c: u(0.5, 2.5), B: u(50, 500) }; let r; try { r = riverCrossing(v); } catch { continue; }
    near(v.v * Math.sin((r.q * Math.PI) / 180), v.c, 'drift'); near(v.v * Math.cos((r.q * Math.PI) / 180) * r.t, v.B, 'width');
  }
  for (const bad of [{ v: 3, c: 5, B: 200 }]) { let threw = false; try { riverCrossing(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
