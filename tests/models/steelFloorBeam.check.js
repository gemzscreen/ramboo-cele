// Stage 3 checks for js/models/steelFloorBeam.js.
import { steelFloorBeam } from '../../js/models/steelFloorBeam.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // By hand: h 400, tf 12.5 (compact, 8 < 10.79): hw 375, A = 5000 + 3000 = 8000 mm², own 0.616 kN/m; Z = 2500·387.5 + 281,250 = 1,250,000 mm³, 0.9·248·1.25 = 279 kN.m; s 3, L 8: 1.2(11.7 + 0.616) + 11.52 = 26.2992 kN/m, ·8 = 210.3936 kN.m; I = (200·64e6 − 192·52,734,375)/12 = 222,916,667 mm⁴
  const h = steelFloorBeam({ L: 8, s: 3, h: 400, tf: 12.5 }); near(h.A, 8000, 'A'); near(h.strength, 279, 'strength'); near(h.Mu, 210.3936, 'moment'); near(h.I, 222916666.67, 'I'); near(h.sag, (5 * 7.2 * 4.096e15) / (384 * 200000 * 222916666.67), 'sag');
  for (let i = 0; i < runs; i++) { const v = { L: u(4, 12), s: u(1.5, 4), h: u(250, 700), tf: u(8, 25) }; const r = steelFloorBeam(v); near(r.I, 2 * (200 * v.tf ** 3 / 12 + 200 * v.tf * ((v.h - v.tf) / 2) ** 2) + (8 * (v.h - 2 * v.tf) ** 3) / 12, 'I by parts'); if (r.strength > 0.9 * r.Mp + 1e-9 || r.Mp < 248e-6 * r.S) failures.push('strength out of bounds'); }
  let threw = false; try { steelFloorBeam({ L: 0, s: 3, h: 400, tf: 12 }); } catch { threw = true; } if (!threw) failures.push('accepted bad input');
  return failures;
}
