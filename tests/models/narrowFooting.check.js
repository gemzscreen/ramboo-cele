// Stage 3 checks for js/models/narrowFooting.js.
import { narrowFooting } from '../../js/models/narrowFooting.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 600 and 400 kN, 200 kPa, 1.6 m, 3.2 m, 0.4 m, 3000 mm2: 3.125; 1360/5.12 = 265.625; 265.625(1.6)(1.96)/2 = 416.5; 2/3; 2000
  const h = narrowFooting({ D: 600, Lv: 400, q: 200, B: 1.6, Lf: 3.2, c: 0.4, As: 3000 });
  near(h.Lmin, 3.125, 'Lmin', 1e-05); near(h.Mu, 416.5, 'Mu', 1e-05); near(h.Ab, 2000, 'Ab', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { D: u(300, 1200), Lv: u(200, 900), q: u(100, 300), B: u(1.2, 2.4), Lf: u(2.5, 5), c: u(0.3, 0.6), As: u(1500, 6000) }; let r; try { r = narrowFooting(v); } catch { continue; }
    near(r.qu * v.B * v.Lf, 1.2 * v.D + 1.6 * v.Lv, 'soil carries the load'); // even bars outside, denser ones inside: the code's share is close to twice the outer spacing density at beta 1..2
    near(r.g * (v.Lf + v.B), 2 * v.B, 'share in the band');
  }
  for (const bad of [{ D: 600, Lv: 400, q: 200, B: 1.6, Lf: 1.2, c: 0.4, As: 3000 }]) { let threw = false; try { narrowFooting(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
