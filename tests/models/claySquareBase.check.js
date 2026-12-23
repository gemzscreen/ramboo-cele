// Stage 3 checks for js/models/claySquareBase.js.
import { claySquareBase } from '../../js/models/claySquareBase.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 50 kPa, 1.5 m, 2 m, 18, 3: 370.5 + 27; 123.5 + 27; 150.5(4)
  const h = claySquareBase({ c: 50, D: 1.5, B: 2, y: 18, n: 3 });
  near(h.qu, 397.5, 'qu', 1e-05); near(h.qa, 150.5, 'qa', 1e-05); near(h.P, 602, 'P', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { c: u(20, 120), D: u(0.8, 2.5), B: u(1, 3), y: u(16, 20), n: u(2, 4) }; let r; try { r = claySquareBase(v); } catch { continue; }
    near((r.qu - r.q) / (r.P / v.B ** 2 - r.q), v.n, 'factor on the net pressure');
  }
  for (const bad of [{ c: 50, D: 1.5, B: 2, y: 18, n: 0 }]) { let threw = false; try { claySquareBase(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
