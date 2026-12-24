// Stage 3 checks for js/models/walkwayWidth.js.
import { walkwayWidth } from '../../js/models/walkwayWidth.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 1500 people, 25 per min and m: 100 per min, 4 m; edges 0.5 and 0.3: 4.8 m
  const h = walkwayWidth({ n: 1500, p: 25, a: 0.5, b: 0.3 });
  near(h.q, 100, 'q', 1e-05); near(h.e, 4, 'e', 1e-05); near(h.W, 4.8, 'W', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { n: u(400, 3000), p: u(15, 45), a: u(0.3, 0.9), b: u(0.2, 0.6) }; let r; try { r = walkwayWidth(v); } catch { continue; }
    near((r.W - v.a - v.b) * v.p * 15, v.n, 'people in 15 minutes');
  }
  for (const bad of [{ n: 1500, p: 0, a: 0.5, b: 0.3 }]) { let threw = false; try { walkwayWidth(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
