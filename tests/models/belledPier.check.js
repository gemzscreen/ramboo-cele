// Stage 3 checks for js/models/belledPier.js.
import { belledPier } from '../../js/models/belledPier.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 1 and 2.4 m, 12 m, bell 1.5: 9 m; 0.55(60)(9) pi = 297 pi; 9(150)(1.44 pi) = 1944 pi; 148.5 pi + 648 pi
  const h = belledPier({ Ds: 1, Db: 2.4, L: 12, hb: 1.5, cs: 60, cb: 150 });
  near(h.Qs, 933.0530181161686, 'Qs', 1e-05); near(h.Qb, 6107.256118578558, 'Qb', 1e-05); near(h.Qa, 2502.27854858427, 'Qa', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { Ds: u(0.6, 1.5), Db: u(1.6, 3.6), L: u(7, 20), hb: u(0.8, 2), cs: u(40, 110), cb: u(80, 220) }; let r; try { r = belledPier(v); } catch { continue; }
    near(r.Qs / (Math.PI * v.Ds * (v.L - v.hb - 1.5)), 0.55 * v.cs, 'adhesion'); near((r.Qa * 6 - 3 * r.Qs) / 2, r.Qb, 'two factors');
  }
  for (const bad of [{ Ds: 1, Db: 0.9, L: 12, hb: 1.5, cs: 60, cb: 150 }]) { let threw = false; try { belledPier(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
