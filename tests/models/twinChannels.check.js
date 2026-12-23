// Stage 3 checks for js/models/twinChannels.js.
import { twinChannels } from '../../js/models/twinChannels.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 4000 mm², 50 and 2, x 18, 8 m: arm √12000 = 109.544512, s = 183.089023; r = √12500 = 111.803399; 71.5541753; Fe 385.531424; Fcr = 0.658^0.643268 (248) = 189.464; 1364.14 kN
  const h = twinChannels({ A: 4000, Ix: 50, Iy: 2, x: 18, L: 8 });
  near(h.s, 183.089023, 's', 1e-05); near(h.KLr, 71.5541753, 'KLr', 1e-05); near(h.Fe, 385.531424, 'Fe', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { A: u(2500, 8000), Ix: u(30, 150), Iy: u(1, 5), x: u(14, 25), L: u(4, 12) }; let r; try { r = twinChannels(v); } catch { continue; }
    near(2 * (v.Iy + (v.A * (r.s / 2 + v.x) ** 2) / 1e6), 2 * v.Ix, 'equal about both axes'); if (248 / r.Fe <= 2.25) near(r.Fcr, 248 * Math.exp((248 / r.Fe) * Math.log(0.658)), 'column curve'); else near(r.Fcr, 0.877 * r.Fe, 'long column'); if (!(r.Fcr < 248)) failures.push('above yield');
  }
  for (const bad of [{ A: 4000, Ix: 2, Iy: 2, x: 18, L: 8 }]) { let threw = false; try { twinChannels(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
