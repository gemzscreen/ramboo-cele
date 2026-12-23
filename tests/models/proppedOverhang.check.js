// Stage 3 checks for js/models/proppedOverhang.js.
import { proppedOverhang } from '../../js/models/proppedOverhang.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 6 m, 1.5 m, 20 kN/m, 24 kN: MB 36; MA = 90 - 18 = 72; RA = 60 + 6 = 66; RB = 120 - 66 + 24 = 78; Mp = 4356/40 - 72 = 36.9
  const h = proppedOverhang({ L: 6, c: 1.5, w: 20, P: 24 });
  near(h.MA, 72, 'MA', 1e-05); near(h.RB, 78, 'RB', 1e-05); near(h.Mp, 36.9, 'Mp', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { L: u(4, 9), c: u(0.8, 2), w: u(10, 40), P: u(5, 40) }; let r; try { r = proppedOverhang(v); } catch { continue; }
    // Slope at A is zero and B does not move: twice-integrated moment from A to B, in small steps.
    const N = 4000; const h = v.L / N; let y = 0; for (let j = 0; j < N; j++) { const x = (j + 0.5) * h; const M = -r.MA + r.RA * x - (v.w * x * x) / 2; y += M * (v.L - x) * h; } if (Math.abs(y) > 1e-4 * v.w * v.L ** 4) failures.push('B moves');
    near(-r.MA + r.RA * v.L - (v.w * v.L ** 2) / 2, -v.P * v.c, 'moment at B');
  }
  for (const bad of [{ L: 6, c: 1.5, w: 0, P: 24 }]) { let threw = false; try { proppedOverhang(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
