// Stage 3 checks for js/models/aitkenValue.js.
import { aitkenValue } from '../../js/models/aitkenValue.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 1 + 0.04/0.1
  const h = aitkenValue({ x: 1, p: 200, q: 100 });
  near(h.y, 1.4, 'y', 1e-05);
  let used = 0;
  for (let i = 0; i < runs; i++) {
    const v = { x: u(0.5, 3), p: u(200, 500), q: u(10, 180) }; let r; try { r = aitkenValue(v); } catch { continue; }
    used++;
    { let y = v.x; let s = v.p / 1000; for (let j = 0; j < 400; j++) { y += s; s *= v.q / v.p; } near(r.y, y, 'sum of 400 steps'); }
  }
  if (used < runs / 4) failures.push(`only ${used} of ${runs} random inputs were accepted`);
  for (const bad of [{ x: 1, p: 100, q: 100 }]) { let threw = false; try { aitkenValue(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
