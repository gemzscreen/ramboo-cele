// Stage 3 checks for js/models/twoTapes.js.
import { twoTapes } from '../../js/models/twoTapes.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: d = (441 + 289 - 100)/42 = 15; h = 8
  const h = twoTapes({ c: 21, a: 17, b: 10 });
  near(h.d, 15, 'd', 1e-05); near(h.h, 8, 'h', 1e-05);
  let used = 0;
  for (let i = 0; i < runs; i++) {
    const v = { c: u(10, 30), a: u(8, 28), b: u(8, 28) }; let r; try { r = twoTapes(v); } catch { continue; }
    used++;
    { const s = (v.a + v.b + v.c) / 2; near((r.h * v.c) / 2, Math.sqrt(s * (s - v.a) * (s - v.b) * (s - v.c)), 'area by Heron'); }
  }
  if (used < runs / 4) failures.push(`only ${used} of ${runs} random inputs were accepted`);
  for (const bad of [{ c: 20, a: 8, b: 9 }]) { let threw = false; try { twoTapes(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
