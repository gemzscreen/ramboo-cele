// Stage 3 checks for js/models/throatFlow.js.
import { throatFlow } from '../../js/models/throatFlow.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // By hand: 8 L/s, 100 and 60 mm: 1.018592 and 2.829421 m/s; drop (8.005624 - 1.037529)/2 = 3.484047; 40 - 3.484047 = 36.515953
  const h = throatFlow({ D1: 100, D2: 60, Q: 8, p1: 40 }); near(h.V1, 1.018592, 'V1', 1e-5); near(h.V2, 2.829421, 'V2', 1e-5); near(h.p2, 36.515953, 'p2', 1e-5);
  for (let i = 0; i < runs; i++) { const v = { D1: 100, D2: u(50, 100), Q: u(2, 15), p1: u(10, 60) }; const r = throatFlow(v); near(r.h2 + r.V2 ** 2 / 19.62, r.E, 'same energy'); near(r.V1 * 100 * 100, r.V2 * v.D2 * v.D2, 'same flow'); }
  for (const bad of [{ D1: 100, D2: 0, Q: 8, p1: 40 }]) { let threw = false; try { throatFlow(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
