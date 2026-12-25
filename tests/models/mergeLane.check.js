// Stage 3 checks for js/models/mergeLane.js.
import { mergeLane } from '../../js/models/mergeLane.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 300/2 + 40
  const h = mergeLane({ v: 36, w: 72, a: 1.981, g: 10, t: 2 });
  near(h.e, 1, 'e', 1e-05); near(h.L, 190, 'L', 1e-05);
  let used = 0;
  for (let i = 0; i < runs; i++) {
    const v = { v: u(20, 70), w: u(75, 110), a: u(1.2, 3), g: u(0.5, 8), t: u(1, 6) }; let r; try { r = mergeLane(v); } catch { continue; }
    used++;
    { let s = 0; let u = v.v / 3.6; const N = 4000; const dt = (v.w - v.v) / 3.6 / r.e / N; for (let j = 0; j < N; j++) { s += (u + (r.e * dt) / 2) * dt; u += r.e * dt; } near(r.L, s + (u * v.t), 'small time steps'); }
  }
  if (used < runs / 4) failures.push(`only ${used} of ${runs} random inputs were accepted`);
  for (const bad of [{ v: 90, w: 90, a: 1.5, g: 3, t: 3 }]) { let threw = false; try { mergeLane(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
