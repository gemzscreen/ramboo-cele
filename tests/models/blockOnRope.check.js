// Stage 3 checks for js/models/blockOnRope.js.
import { blockOnRope } from '../../js/models/blockOnRope.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 20 and 25 kg, 30 deg, 0.2, 1.5 m: c 0.6732051; 9.81(25 - 13.464102)/45 = 2.514826; 25(7.295174) = 182.37935; 7.544478/13.208284 = 0.5711929
  const h = blockOnRope({ m1: 20, m2: 25, th: 30, mu: 0.2, h: 1.5 });
  near(h.a, 2.514826, 'a', 1e-05); near(h.T, 182.37935, 'T', 1e-05); near(h.s, 0.5711929, 's', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { m1: u(5, 40), m2: u(10, 60), th: u(10, 50), mu: u(0.05, 0.4), h: u(0.5, 3) }; let r; try { r = blockOnRope(v); } catch { continue; }
    // Energy from the start to the highest point, less what the landing takes away.
    const t = (v.th * Math.PI) / 180; const lift = v.m1 * 9.81 * (v.h + r.s) * Math.sin(t); const rub = v.mu * v.m1 * 9.81 * Math.cos(t) * (v.h + r.s); near(v.m2 * 9.81 * v.h - 0.5 * v.m2 * r.v2, lift + rub, 'energy'); near(r.T - v.m1 * 9.81 * r.c, v.m1 * r.a, 'block on the incline');
  }
  for (const bad of [{ m1: 20, m2: 10, th: 30, mu: 0.2, h: 1.5 }]) { let threw = false; try { blockOnRope(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
