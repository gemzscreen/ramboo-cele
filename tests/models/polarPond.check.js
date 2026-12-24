// Stage 3 checks for js/models/polarPond.js.
import { polarPond } from '../../js/models/polarPond.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: a = b = 2: 1.5 pi 4 = 18.84956
  const h = polarPond({ a: 2, b: 2 });
  near(h.S, 18.84955592153876, 'S', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { a: u(6, 30), b: u(1, 6) }; let r; try { r = polarPond(v); } catch { continue; }
    let s = 0; const n = 360; for (let i = 0; i < n; i++) s += ((v.a + v.b * Math.cos((2 * Math.PI * i) / n)) ** 2 * Math.PI) / n; near(s, r.S, 'thin sectors');
  }
  for (const bad of [{ a: 2, b: 3 }]) { let threw = false; try { polarPond(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
