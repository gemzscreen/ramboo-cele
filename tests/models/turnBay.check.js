// Stage 3 checks for js/models/turnBay.js.
import { turnBay } from '../../js/models/turnBay.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 2(3)(10.5)
  const h = turnBay({ q: 120, C: 90, p: 50 });
  near(h.L, 63, 'L', 1e-05);
  let used = 0;
  for (let i = 0; i < runs; i++) {
    const v = { q: u(30, 400), C: u(40, 180), p: u(1, 60) }; let r; try { r = turnBay(v); } catch { continue; }
    used++;
    { const n = (2 * v.q * v.C) / 3600; const k = (n * v.p) / 100; near(r.L, (n - k) * 7 + k * 14, 'cars and trucks apart'); }
  }
  if (used < runs / 4) failures.push(`only ${used} of ${runs} random inputs were accepted`);
  for (const bad of [{ q: 180, C: 0, p: 10 }]) { let threw = false; try { turnBay(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
