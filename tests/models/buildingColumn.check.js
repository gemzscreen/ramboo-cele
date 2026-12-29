// Stage 3 checks for js/models/buildingColumn.js.
import { buildingColumn } from '../../js/models/buildingColumn.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // By hand: 5 floors of 6 by 6 m: AI = 720, 0.25 + 4.57/26.833 = 0.42031; Pu = (8.4 + 3.84·0.42031)·180 = 1802.52 kN; 400 mm, 2%: 0.52[23.8·156,800 + 420·3200] = 2639.44 kN
  const h = buildingColumn({ n: 5, s: 6, c: 400, p: 2 }); near(h.Pu, 1802.52, 'load', 1e-5); near(h.strength, 2639.4368, 'strength', 1e-6);
  for (let i = 0; i < runs; i++) { const v = { n: 1 + Math.floor(u(0, 12)), s: u(4, 9), c: u(250, 900), p: u(1, 4) }; const r = buildingColumn(v); near(r.used * r.strength, r.Pu, 'used'); if (r.Pu < 8.4 * v.n * v.s ** 2 || r.Pu > 12.24 * v.n * v.s ** 2 + 1e-6) failures.push('load out of bounds'); }
  let threw = false; try { buildingColumn({ n: 1.5, s: 6, c: 400, p: 2 }); } catch { threw = true; } if (!threw) failures.push('accepted bad input');
  return failures;
}
