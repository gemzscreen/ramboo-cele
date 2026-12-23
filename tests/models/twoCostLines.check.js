// Stage 3 checks for js/models/twoCostLines.js.
import { twoCostLines } from '../../js/models/twoCostLines.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 40 + 0.25n and 160 + 0.1n: 120 000/150 = 800; at 1000: 290 and 260
  const h = twoCostLines({ F1: 40, c1: 250, F2: 160, c2: 100, n: 1000 });
  near(h.A, 290, 'A', 1e-05); near(h.B, 260, 'B', 1e-05); near(h.even, 800, 'even', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { F1: u(10, 100), c1: u(150, 400), F2: u(110, 300), c2: u(50, 140), n: u(0, 2000) }; let r; try { r = twoCostLines(v); } catch { continue; }
    const at = twoCostLines({ ...v, n: r.even }); near(at.A, at.B, 'equal at the break-even point');
  }
  for (const bad of [{ F1: 40, c1: 0, F2: 160, c2: 100, n: 1000 }]) { let threw = false; try { twoCostLines(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
