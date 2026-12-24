// Stage 3 checks for js/models/gridRoutes.js.
import { gridRoutes } from '../../js/models/gridRoutes.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 2 east 1 north, then 2 east 2 north: 3 x 6 = 18 of C(7,4) = 35: 51.42857%
  const h = gridRoutes({ a: 2, b: 1, W: 4, H: 3 });
  near(h.n1, 3, 'n1', 1e-05); near(h.n2, 6, 'n2', 1e-05); near(h.N, 35, 'N', 1e-05); near(h.P, 51.42857142857143, 'P', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { a: 1 + Math.floor(u(0, 4)), b: 1 + Math.floor(u(0, 4)), W: 5 + Math.floor(u(0, 3)), H: 5 + Math.floor(u(0, 3)) }; let r; try { r = gridRoutes(v); } catch { continue; }
    const { W, H } = v; const g = [...Array(H + 1)].map(() => Array(W + 1).fill(0)); for (let y = 0; y <= H; y++) for (let x = 0; x <= W; x++) g[y][x] = x + y === 0 ? 1 : (x ? g[y][x - 1] : 0) + (y ? g[y - 1][x] : 0); near(g[H][W], r.N, 'all routes counted'); near(g[v.b][v.a], r.n1, 'routes to the corner');
  }
  for (const bad of [{ a: 2, b: 1.5, W: 4, H: 3 }]) { let threw = false; try { gridRoutes(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
