// Stage 3 checks for js/models/reboundHammer.js.
import { reboundHammer } from '../../js/models/reboundHammer.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: (0.8 + 1)/2; 0.9(20); 27/0.9 + 10
  const h = reboundHammer({ p: 1, q: 10, R: 40, f: 24, Q: 50, e: 40, X: 30, F: 27 });
  near(h.k, 0.9, 'k', 1e-05); near(h.s, 18, 's', 1e-05); near(h.r, 40, 'r', 1e-05);
  let used = 0;
  for (let i = 0; i < runs; i++) {
    const v = { p: u(1, 2), q: u(5, 20), R: u(30, 50), f: u(20, 50), Q: u(30, 50), e: u(20, 50), X: u(30, 50), F: u(15, 40) }; let r; try { r = reboundHammer(v); } catch { continue; }
    used++;
    near(reboundHammer({ ...v, X: r.r }).s, v.F, 'strength at the reading that was found');
  }
  if (used < runs / 4) failures.push(`only ${used} of ${runs} random inputs were accepted`);
  for (const bad of [{ p: 1, q: 40, R: 36, f: 27, Q: 40, e: 33, X: 34, F: 28 }]) { let threw = false; try { reboundHammer(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
