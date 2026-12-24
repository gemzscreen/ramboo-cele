// Stage 3 checks for js/models/roundabout.js.
import { roundabout } from '../../js/models/roundabout.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 693.1472 vehicles: half of 1130 = 565; 339 enter: 0.6
  const h = roundabout({ vc: 693.1471805599453, ve: 339 });
  near(h.c, 565, 'c', 1e-05); near(h.x, 0.6, 'x', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { vc: u(100, 1000), ve: u(100, 700) }; let r; try { r = roundabout(v); } catch { continue; }
    near(roundabout({ ...v, vc: r.vm }).x, 0.85, 'limit of 0.85');
  }
  for (const bad of [{ vc: 0, ve: 339 }]) { let threw = false; try { roundabout(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
