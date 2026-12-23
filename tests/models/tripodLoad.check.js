// Stage 3 checks for js/models/tripodLoad.js.
import { tripodLoad } from '../../js/models/tripodLoad.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 12 kN, 4 m, 1.5 m: s = 4.27200187; leg = 4(4.27200187)/4 = 4.27200187; H = 1.5; cord 0.866025404.
  const h = tripodLoad({ W: 12, h: 4, a: 1.5 });
  near(h.leg, 4.27200187, 'leg'); near(h.H, 1.5, 'H'); near(h.cord, 0.866025404, 'cord');
  for (let i = 0; i < runs; i++) {
    const v = { W: u(5, 50), h: u(2, 6), a: u(0.5, 3) }; const r = tripodLoad(v); const feet = [0, 1, 2].map((k) => [v.a * Math.cos((2 * Math.PI * k) / 3), v.a * Math.sin((2 * Math.PI * k) / 3)]);
    near(3 * r.leg * (v.h / r.s), v.W, 'vertical'); near(r.leg ** 2, r.H ** 2 + (v.W / 3) ** 2, 'leg components');
    // Foot 0: the pulls of the two cords along the sides balance the push outward.
    let x = 0; for (const [p, q] of feet.slice(1)) x += (r.cord * (p - feet[0][0])) / Math.hypot(p - feet[0][0], q - feet[0][1]); near(-x, r.H, 'foot');
  }
  for (const bad of [{ W: 12, h: 0, a: 1.5 }]) { let threw = false; try { tripodLoad(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
