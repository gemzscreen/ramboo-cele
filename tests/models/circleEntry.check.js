// Stage 3 checks for js/models/circleEntry.js.
import { roundabout } from '../../js/models/roundabout.js';
import { circleEntry } from '../../js/models/circleEntry.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 693.1472 in the circle: 565; 565 enter: x = 1: 6.371681 + 225 sqrt(0.05663717) + 5
  const h = circleEntry({ vc: 693.1471805599453, ve: 565 });
  near(h.c, 565, 'c', 1e-05); near(h.x, 1, 'x', 1e-05); near(h.d, 64.91845197371487, 'd', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { vc: u(100, 1000), ve: u(100, 700) }; let r; try { r = circleEntry(v); } catch { continue; }
    near(roundabout(v).x, r.x, 'other solver'); near(circleEntry({ vc: Math.max(r.vm, 0), ve: v.ve }).x, 0.85, 'limit');
  }
  for (const bad of [{ vc: -1, ve: 339 }]) { let threw = false; try { circleEntry(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
