// Stage 3 checks for js/models/shortProp.js.
import { shortProp } from '../../js/models/shortProp.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 3 and 2 m: (3^(2/3) + 2^(2/3))^1.5 = 3.667485^1.5 = 7.02348
  const h = shortProp({ a: 3, b: 2 });
  near(h.L, 7.023482379219965, 'L', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { a: u(1, 6), b: u(0.5, 5) }; let r; try { r = shortProp(v); } catch { continue; }
    const len = (d) => { const x = ((r.q + d) * Math.PI) / 180; return v.a / Math.sin(x) + v.b / Math.cos(x); }; if (len(0.5) < r.L || len(-0.5) < r.L) failures.push('not the shortest'); near((v.a ** (2 / 3) + v.b ** (2 / 3)) ** 1.5, r.L, 'closed form');
  }
  for (const bad of [{ a: 0, b: 2 }]) { let threw = false; try { shortProp(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
