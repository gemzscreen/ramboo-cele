// Stage 3 checks for js/models/triangleTruss.js.
import { triangleTruss } from '../../js/models/triangleTruss.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 120 kN, 4 and 3 m, 1500 mm2: L 5, T 80, S 100; 80(8000)/300 = 2133 -> 2.133333 mm; (2(10000)(5) + 6400(8))/120/300 = 4.2 mm
  const h = triangleTruss({ P: 120, a: 4, h: 3, A: 1500 });
  near(h.T, 80, 'T', 1e-05); near(h.roll, 2.1333333333333333, 'roll', 1e-05); near(h.down, 4.2, 'down', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { P: u(30, 300), a: u(2, 6), h: u(1.5, 6), A: u(800, 4000) }; let r; try { r = triangleTruss(v); } catch { continue; }
    const s = triangleTruss({ ...v, P: v.P / 1000 }); const x = s.roll / 2000; const L2 = r.L - ((s.S * r.L * 1e6) / (200000 * v.A)) / 1000; const y = Math.sqrt(L2 * L2 - (v.a + x) ** 2); near(1e6 * (v.h - y), r.down, 'shape after a small load', 1e-3);
  }
  for (const bad of [{ P: 120, a: 0, h: 3, A: 1500 }]) { let threw = false; try { triangleTruss(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
