// Stage 3 checks for js/models/twoWells.js.
import { twoWells } from '../../js/models/twoWells.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 10 L/s, 20 m/day, 10 m, wells 100 m apart, 400 m, 200 mm: 864/(400 pi) = 0.6875493; ln 2000 = 7.600902; ln 4 = 1.386294; 5.225995 m; 0.9531457 m; 8.457490 L/s
  const h = twoWells({ Q: 10, k: 20, b: 10, x: 100, Ro: 400, rw: 200 });
  near(h.s1, 5.22599557706842, 's1', 1e-05); near(h.s2, 0.953145792659455, 's2', 1e-05); near(h.Qb, 8.45747857893494, 'Qb', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { Q: u(5, 40), k: u(10, 50), b: u(6, 25), x: u(30, 200), Ro: u(250, 600), rw: u(100, 300) }; let r; try { r = twoWells(v); } catch { continue; }
    const e = twoWells({ ...v, Q: r.Qb }); near(e.s1 + e.s2, r.s1, 'same drawdown with both');
  }
  for (const bad of [{ Q: 10, k: 20, b: 10, x: 500, Ro: 400, rw: 200 }]) { let threw = false; try { twoWells(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
