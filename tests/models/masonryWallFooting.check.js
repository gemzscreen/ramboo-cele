// Stage 3 checks for js/models/masonryWallFooting.js.
import { masonryWallFooting } from '../../js/models/masonryWallFooting.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 150 and 80 kN/m, 0.2 m, 1.6 m, 0.22 m: wu 308, qu 192.5; x 0.75; Mu 54.140625; Rn/2: d2 48400 - 2(54.140625e6)/(16065) = 41659.803, root 204.10733; a 15.892670; As = 675.43847
  const h = masonryWallFooting({ D: 150, Lv: 80, t: 0.2, B: 1.6, d: 0.22 });
  near(h.qu, 192.5, 'qu', 1e-5); near(h.Mu, 54.140625, 'Mu', 1e-5); near(h.As, 675.4385, 'As', 1e-5);
  for (let i = 0; i < runs; i++) {
    const v = { D: u(80, 250), Lv: u(30, 120), t: u(0.1, 0.3), B: u(1, 2.4), d: u(0.2, 0.4) }; let r; try { r = masonryWallFooting(v); } catch { continue; }
    if (Number.isFinite(r.As)) near((0.9 * r.As * 420 * (1000 * v.d - r.a / 2)) / 1e6, r.Mu, 'moment strength'); near(r.qu * v.B, r.wu, 'soil carries the load');
  }
  for (const bad of [{ D: 150, Lv: 80, t: 2, B: 1.6, d: 0.22 }]) { let threw = false; try { masonryWallFooting(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
