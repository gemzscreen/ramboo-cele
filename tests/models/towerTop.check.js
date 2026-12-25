// Stage 3 checks for js/models/towerTop.js.
import { towerTop } from '../../js/models/towerTop.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 20(root 3)/2 + 1.5
  const h = towerTop({ d: 20, a: 30, b: 60, c: 1.5 });
  near(h.h, 18.820508075688775, 'h', 1e-05);
  let used = 0;
  for (let i = 0; i < runs; i++) {
    const v = { d: u(10, 100), a: u(10, 30), b: u(35, 70), c: u(1, 2) }; let r; try { r = towerTop(v); } catch { continue; }
    used++;
    { const H = r.h - v.c; const x = H / Math.tan((v.b * Math.PI) / 180); near((Math.atan2(H, x + v.d) * 180) / Math.PI, v.a, 'first angle from the height'); }
  }
  if (used < runs / 4) failures.push(`only ${used} of ${runs} random inputs were accepted`);
  for (const bad of [{ d: 40, a: 40, b: 40, c: 1.5 }]) { let threw = false; try { towerTop(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
