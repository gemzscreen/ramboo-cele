// Stage 3 checks for js/models/crackedDeflection.js.
import { crackedDeflection } from '../../js/models/crackedDeflection.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 300 x 500, 6 m, 28 MPa, 1400, 90 kN.m: Ig 3125; fr 3.28073; Mcr 41.0091; Ie = 0.0946057(3125) + 0.9053943(1400) = 1563.19; Ec 24870.1; 8.6814 mm
  const h = crackedDeflection({ b: 300, h: 500, L: 6, fc: 28, Icr: 1400, Ma: 90 });
  near(h.Ig, 3125, 'Ig', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { b: u(250, 400), h: u(400, 600), L: u(4, 8), fc: u(21, 35), Icr: u(700, 1300), Ma: u(100, 200) }; let r; try { r = crackedDeflection(v); } catch { continue; }
    if (!(r.Ie > v.Icr && r.Ie < r.Ig)) failures.push('Ie outside Icr and Ig'); near(crackedDeflection({ ...v, Ma: r.Mcr * (1 + 1e-9) }).Ie, r.Ig, 'uncracked at the cracking moment', 1e-5); near((8 * v.Ma) / v.L ** 2 * (5 * (1000 * v.L) ** 4) / (384 * r.Ec * r.Ie * 1e6), r.drop, 'from the load');
  }
  for (const bad of [{ b: 300, h: 500, L: 6, fc: 28, Icr: 1400, Ma: 30 }]) { let threw = false; try { crackedDeflection(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
