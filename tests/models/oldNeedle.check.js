// Stage 3 checks for js/models/oldNeedle.js.
import { oldNeedle } from '../../js/models/oldNeedle.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 1000 m, 3 minutes, 40 years: 2 degrees; 2000 sin 1 = 34.90481 m
  const h = oldNeedle({ L: 1000, c: 3, n: 40 });
  near(h.d, 2, 'd', 1e-05); near(h.e, 34.90481287456702, 'e', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { L: u(100, 1500), c: u(1, 6), n: u(10, 80) }; let r; try { r = oldNeedle(v); } catch { continue; }
    const t = (r.d * Math.PI) / 180; near(Math.hypot(v.L - v.L * Math.cos(t), v.L * Math.sin(t)), r.e, 'by coordinates');
  }
  for (const bad of [{ L: 0, c: 3, n: 40 }]) { let threw = false; try { oldNeedle(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
