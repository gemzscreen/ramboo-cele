// Stage 3 checks for js/models/resonanceGrowth.js.
import { resonanceGrowth } from '../../js/models/resonanceGrowth.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 10 000/(50 000 x 4 pi) = 0.0159155 m
  const h = resonanceGrowth({ m: 25, F: 0.5, f: 2, t: 20 });
  near(h.x, 15.915494309189533, 'x', 1e-05); near(h.w, 12.566370614359172, 'w', 1e-05);
  let used = 0;
  for (let i = 0; i < runs; i++) {
    const v = { m: u(5, 100), F: u(0.1, 3), f: u(1, 5), t: u(20, 60) }; let r; try { r = resonanceGrowth(v); } catch { continue; }
    used++;
    { const x = (t) => (r.s / 2) * (Math.sin(r.w * t) - r.w * t * Math.cos(r.w * t)); let top = 0; const T = 1 / v.f; for (let j = 0; j <= 400; j++) top = Math.max(top, Math.abs(x(v.t - T / 2 + (T * j) / 400))); near(r.x, top, 'largest value near t', 0.03); const h = 1e-4; const a = v.t; near(((x(a + h) - 2 * x(a) + x(a - h)) / (h * h) + r.w ** 2 * x(a)) / (r.w ** 2 * r.s), Math.sin(r.w * a), 'the equation', 0.05); }
  }
  if (used < runs / 4) failures.push(`only ${used} of ${runs} random inputs were accepted`);
  for (const bad of [{ m: 0, F: 1, f: 2, t: 10 }]) { let threw = false; try { resonanceGrowth(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
