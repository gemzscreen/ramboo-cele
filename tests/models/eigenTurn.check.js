// Stage 3 checks for js/models/eigenTurn.js.
import { eigenTurn } from '../../js/models/eigenTurn.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 3, 1, 3 at 45 degrees: 4 and 2; the vector is stretched by 4 and not turned
  const h = eigenTurn({ a: 3, b: 1, d: 3, q: 45 });
  near(h.size, 4, 'size', 1e-6); near(h.big, 4, 'big', 1e-6); near(h.small, 2, 'small', 1e-6); near(h.qb, 45, 'qb', 1e-6);
  for (let i = 0; i < runs; i++) {
    const v = { a: u(-3, 4), b: u(0.2, 3), d: u(-3, 4), q: u(-180, 180) }; let r; try { r = eigenTurn(v); } catch { continue; }
    const e = eigenTurn({ ...v, q: r.qb }); near(e.along + 10, r.big + 10, 'larger eigenvalue'); near(Math.hypot(e.x - r.big * Math.cos((r.qb * Math.PI) / 180), e.y - r.big * Math.sin((r.qb * Math.PI) / 180)) + 1, 1, 'same line'); near(r.big * r.small + 50, v.a * v.d - v.b * v.b + 50, 'determinant');
  }
  for (const bad of [{ a: 3, b: NaN, d: 3, q: 45 }]) { let threw = false; try { eigenTurn(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
