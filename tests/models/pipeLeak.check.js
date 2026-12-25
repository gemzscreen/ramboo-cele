// Stage 3 checks for js/models/pipeLeak.js.
import { pipeLeak } from '../../js/models/pipeLeak.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 25 pi mm2, 20 m/s: 0.6(25 pi)(20)(0.06) = 18 pi; 43.2 times; 200/4
  const h = pipeLeak({ d: 10, p: 200, C: 0.6, x: 50 });
  near(h.Q, 56.548667764616276, 'Q', 1e-05); near(h.W, 2442.9024474314233, 'W', 1e-05); near(h.n, 50, 'n', 1e-05);
  let used = 0;
  for (let i = 0; i < runs; i++) {
    const v = { d: u(1, 30), p: u(50, 1000), C: u(0.5, 1), x: u(5, 80) }; let r; try { r = pipeLeak(v); } catch { continue; }
    used++;
    near(pipeLeak({ ...v, p: r.n }).Q, r.Q * (1 - v.x / 100), 'leak at the new pressure');
    near((r.V * r.V) / 19.62, v.p / 9.81, 'head');
  }
  if (used < runs / 4) failures.push(`only ${used} of ${runs} random inputs were accepted`);
  for (const bad of [{ d: 6, p: 400, C: 0.65, x: 100 }]) { let threw = false; try { pipeLeak(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
