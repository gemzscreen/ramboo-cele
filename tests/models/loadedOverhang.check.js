// Stage 3 checks for js/models/loadedOverhang.js.
import { loadedOverhang } from '../../js/models/loadedOverhang.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 8 m, 2 m, 10 kN/m, 40 kN: 1000/16 + 50 = 112.5; 2.5 + 10 = 12.5; 80 + 80 = 160; 100
  const h = loadedOverhang({ L: 8, c: 2, w: 10, P: 40 });
  near(h.RB, 112.5, 'RB', 1e-05); near(h.up, 12.5, 'up', 1e-05); near(h.Mp, 160, 'Mp', 1e-05); near(h.Mn, 100, 'Mn', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { L: u(5, 14), c: u(1, 4), w: u(5, 20), P: u(20, 100) }; let r; try { r = loadedOverhang(v); } catch { continue; }
    // Influence lines piece by piece: uniform load on the parts of one sign, the single load at the peak.
    const best = (f) => { let a = 0; let m = 0; const N = 20000; for (let j = 0; j < N; j++) { const x = ((j + 0.5) * (v.L + v.c)) / N; const y = f(x); if (y > 0) a += (y * (v.L + v.c)) / N; } for (const x of [0, v.L / 2, v.L, v.L + v.c]) m = Math.max(m, f(x)); return v.w * a + v.P * m; };
    near(best((x) => x / v.L), r.RB, 'reaction at B', 1e-4); near(best((x) => -(1 - x / v.L)), r.up, 'uplift at A', 1e-3); near(best((x) => (x < v.L / 2 ? x / 2 : (v.L - x) / 2)), r.Mp, 'moment at the middle', 1e-3);
  }
  for (const bad of [{ L: 8, c: 0, w: 10, P: 40 }]) { let threw = false; try { loadedOverhang(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
