// Stage 3 checks for js/models/wallFooting.js.
import { wallFooting } from '../../js/models/wallFooting.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 180 and 100 kN/m, 180 kPa, B = 1.6, t = 0.3, d = 0.25: width 1.5555556; qu = 376/1.6 = 235; Mu = 235(0.65)²/2 = 49.64375; Vu = 235(0.4) = 94.
  const h = wallFooting({ D: 180, Lv: 100, q: 180, B: 1.6, t: 0.3, d: 0.25 });
  near(h.need, 1.5555556, 'width'); near(h.Mu, 49.64375, 'Mu'); near(h.Vu, 94, 'Vu');
  for (let i = 0; i < runs; i++) {
    const v = { D: u(80, 300), Lv: u(40, 200), q: u(100, 250), B: u(1.4, 3), t: u(0.15, 0.35), d: u(0.15, 0.4) }; const r = wallFooting(v);
    let M = 0; let V = 0; const n = 200; for (let k = 0; k < n; k++) { const y = ((k + 0.5) * r.arm) / n; M += (r.qu * r.arm * y) / n; } for (let k = 0; k < n; k++) V += (r.qu * (r.arm - v.d)) / n;
    near(r.Mu, M, 'moment by strips'); near(r.Vu, V, 'shear by strips'); near(r.qu * v.B, 1.2 * v.D + 1.6 * v.Lv, 'soil carries the wall');
  }
  for (const bad of [{ D: 180, Lv: 100, q: 180, B: 0.7, t: 0.3, d: 0.25 }]) { let threw = false; try { wallFooting(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
