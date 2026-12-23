// Stage 3 checks for js/models/cornerLoad.js.
import { cornerLoad } from '../../js/models/cornerLoad.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 1200 kN, 3 by 4 m, load at 0.1 and 0.166667 m: 100(1 + 0.2 + 0.25) = 145 and 55
  const h = cornerLoad({ P: 1200, B: 3, L: 4, x: 0.1, y: 1 / 6 });
  near(h.max, 145, 'max', 1e-05); near(h.min, 55, 'min', 1e-05); near(h.mean, 100, 'mean', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { P: u(300, 2000), B: u(2, 4), L: u(2, 5), x: u(-0.3, 0.3), y: u(-0.3, 0.3) }; let r; try { r = cornerLoad(v); } catch { continue; }
    let F = 0; let Mx = 0; let My = 0; const N = 150; for (let i = 0; i < N; i += 1) for (let j = 0; j < N; j += 1) { const a = ((i + 0.5) / N - 0.5) * v.B; const b = ((j + 0.5) / N - 0.5) * v.L; const p = (r.q(a, b) * v.B * v.L) / (N * N); F += p; Mx += p * a; My += p * b; } if (Math.abs(F / v.P - 1) > 2e-3 || Math.abs(Mx / v.P - v.x) > 3e-3 || Math.abs(My / v.P - v.y) > 3e-3) failures.push('soil and load out of balance'); const e = 0.25 * v.B; const s = cornerLoad({ ...v, x: e, y: 0 }); if (Math.abs(s.max / ((2 * v.P) / (3 * v.L * (v.B / 2 - e))) - 1) > 2e-3 || Math.abs(s.part - 75) > 0.5) failures.push('one side lifted ' + s.max);
  }
  for (const bad of [{ P: 1200, B: 3, L: 4, x: 1.4, y: 0 }]) { let threw = false; try { cornerLoad(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
