// Stage 3 checks for js/models/signalQueue.js.
import { signalQueue } from '../../js/models/signalQueue.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 600 an hour, 90 s, 40 s green: longest 50/6 = 8.33333333; clears in 8.33333333/(1/3) = 25 s; delay 50²/(2(90)(1 - 1/3)) = 20.8333333 s; x = 15/20
  const h = signalQueue({ q: 600, C: 90, g: 40 });
  near(h.most, 8.33333333, 'most', 1e-05); near(h.clear, 25, 'clear', 1e-05); near(h.delay, 20.8333333, 'delay', 1e-05); near(h.x, 0.75, 'x', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { q: u(100, 900), C: u(40, 120), g: u(10, 29) }; let r; try { r = signalQueue(v); } catch { continue; }
    if (r.x <= 1) { near(r.delay, r.red ** 2 / (2 * v.C * (1 - v.q / 1800)), 'uniform delay'); near(r.left, 0, 'queue clears'); } else near(r.left, 3 * (r.lam * v.C - 0.5 * v.g), 'queue left over');
  }
  for (const bad of [{ q: 600, C: 40, g: 40 }]) { let threw = false; try { signalQueue(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
