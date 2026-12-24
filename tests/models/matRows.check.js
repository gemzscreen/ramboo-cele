// Stage 3 checks for js/models/matRows.js.
import { matRows } from '../../js/models/matRows.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 600, 900, 1500 kN, 5 and 5 m, 1 m: (600 + 5400 + 16 500)/3000 = 7.5; L = 12, e = 1.5; 10 m: 25(1.75) = 43.75; 3 m
  const h = matRows({ P1: 600, P2: 900, P3: 1500, a: 5, b: 5, c: 1, B: 10 });
  near(h.x, 7.5, 'x', 1e-05); near(h.q, 43.75, 'q', 1e-05); near(h.y, 3, 'y', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { P1: u(400, 900), P2: u(900, 1500), P3: u(1000, 1800), a: u(4, 6), b: u(4, 6), c: u(0.5, 1.5), B: u(8, 15) }; let r; try { r = matRows(v); } catch { continue; }
    near((r.L + r.y) / 2, r.x, 'center below the resultant');
  }
  for (const bad of [{ P1: 1500, P2: 900, P3: 600, a: 5, b: 5, c: 1, B: 10 }]) { let threw = false; try { matRows(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
