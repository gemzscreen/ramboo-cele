// Stage 3 checks for js/models/winchWork.js.
import { winchWork } from '../../js/models/winchWork.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 5 kN, 40 N/m, 60 m, 40 m: 200; 40(2400 - 800)/1000 = 64; 264
  const h = winchWork({ W: 5, w: 40, L: 60, x: 40 });
  near(h.U, 264, 'U', 1e-05); near(h.cable, 64, 'cable', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { W: u(2, 20), w: u(15, 80), L: u(50, 100), x: u(10, 50) }; let r; try { r = winchWork(v); } catch { continue; }
    let s = 0; const N = 2000; for (let i = 0; i < N; i++) s += ((v.W + (v.w * (v.L - ((i + 0.5) * v.x) / N)) / 1000) * v.x) / N; near(s, r.U, 'sum of small steps');
  }
  for (const bad of [{ W: 5, w: 40, L: 60, x: 70 }]) { let threw = false; try { winchWork(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
