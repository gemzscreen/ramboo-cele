// Stage 3 checks for js/models/pileHammer.js.
import { pileHammer } from '../../js/models/pileHammer.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 600 and 400 kg, 1.5 m, 100 kN: sqrt(29.43) = 5.42494240; 3.25496544; 5297.4/90190 = 58.736002 mm
  const h = pileHammer({ m1: 600, m2: 400, h: 1.5, R: 100 });
  near(h.v, 5.4249424, 'v', 2e-5); near(h.u, 3.25496544, 'u', 2e-5); near(h.s, 58.736002, 's', 2e-5);
  for (let i = 0; i < runs; i++) {
    const v = { m1: u(400, 2500), m2: u(200, 1500), h: u(0.8, 3), R: u(80, 400) }; let r; try { r = pileHammer(v); } catch { continue; }
    let y = 0; let u1 = r.u; const a = (1000 * v.R) / (v.m1 + v.m2) - 9.81; const dt = r.u / a / 5000; for (let j = 0; j < 5000; j++) { y += (u1 - (a * dt) / 2) * dt; u1 -= a * dt; } near(1000 * y, r.s, 'step by step', 1e-5); near(v.m1 * r.v, (v.m1 + v.m2) * r.u, 'momentum');
  }
  for (const bad of [{ m1: 600, m2: 400, h: 1.5, R: 5 }]) { let threw = false; try { pileHammer(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
