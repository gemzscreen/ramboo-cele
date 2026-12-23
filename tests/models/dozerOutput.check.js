// Stage 3 checks for js/models/dozerOutput.js.
import { dozerOutput } from '../../js/models/dozerOutput.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 4 m3, 50 m at 3 and 6 km/h, 0.1 min, 50 min: 1 + 0.5 + 0.1 = 1.6; 125
  const h = dozerOutput({ q: 4, D: 50, vf: 3, vb: 6, c: 0.1, m: 50 });
  near(h.cycle, 1.6, 'cycle', 1e-05); near(h.out, 125, 'out', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { q: u(2, 9), D: u(20, 90), vf: u(2, 5), vb: u(4, 9), c: u(0.05, 0.3), m: u(40, 55) }; let r; try { r = dozerOutput(v); } catch { continue; }
    near((r.out / v.q) * (r.cycle * 60), v.m * 60, 'seconds used'); near(v.D / ((v.vf * 1000) / 60), r.tf, 'push');
  }
  for (const bad of [{ q: 4, D: 50, vf: 0, vb: 6, c: 0.1, m: 50 }]) { let threw = false; try { dozerOutput(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
