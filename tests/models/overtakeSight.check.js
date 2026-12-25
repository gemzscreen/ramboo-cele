// Stage 3 checks for js/models/overtakeSight.js.
import { overtakeSight } from '../../js/models/overtakeSight.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 80(4)/3.6 = 88.8889; 250; 50; 166.6667
  const h = overtakeSight({ V: 90, m: 15, t: 4, a: 2.5, T: 10, C: 50 });
  near(h.d1, 88.88888888888889, 'd1', 1e-05); near(h.S, 555.5555555555555, 'S', 1e-05);
  let used = 0;
  for (let i = 0; i < runs; i++) {
    const v = { V: u(40, 120), m: u(8, 20), t: u(3, 5), a: u(2, 3), T: u(8, 12), C: u(20, 100) }; let r; try { r = overtakeSight(v); } catch { continue; }
    used++;
    { let x = 0; const N = 200; for (let j = 0; j < N; j++) x += ((v.V - v.m + (v.a * v.t * (j + 0.5)) / N) / 3.6) * (v.t / N); near(r.d1, x, 'first part as a sum'); near(r.S - x - v.C, ((5 / 3) * v.V * v.T) / 3.6, 'the rest'); }
  }
  if (used < runs / 4) failures.push(`only ${used} of ${runs} random inputs were accepted`);
  for (const bad of [{ V: 10, m: 15, t: 4, a: 2.3, T: 10, C: 60 }]) { let threw = false; try { overtakeSight(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
