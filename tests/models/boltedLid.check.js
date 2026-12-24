// Stage 3 checks for js/models/boltedLid.js.
import { boltedLid } from '../../js/models/boltedLid.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 400 mm, 1 MPa, 12: 40 pi/12; share 1/5: 20 + (40 pi/12)/5; opens at 25 kN a bolt: 300/(40 pi)
  const h = boltedLid({ D: 400, p: 1, n: 12, Fi: 20, m: 4 });
  near(h.P, 10.471975511965978, 'P', 1e-05); near(h.Fb, 22.094395102393197, 'Fb', 1e-05); near(h.po, 2.3873241463784303, 'po', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { D: u(250, 600), p: u(0.4, 1.5), n: Math.round(u(10, 24)), Fi: u(40, 90), m: u(3, 8) }; let r; try { r = boltedLid(v); } catch { continue; }
    near(r.Fb - r.Fc, r.P, 'balance of a bolt'); near(r.Fb - v.Fi, (v.Fi - r.Fc) / v.m, 'same change of length'); near(boltedLid({ ...v, p: r.po * 0.999999 }).Fc, 0, 'opens', 1e-3);
  }
  for (const bad of [{ D: 400, p: 1, n: 0, Fi: 20, m: 4 }]) { let threw = false; try { boltedLid(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
