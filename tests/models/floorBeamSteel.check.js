// Stage 3 checks for js/models/floorBeamSteel.js.
import { floorBeamSteel } from '../../js/models/floorBeamSteel.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // By hand: 6 m, 3 m apart, 500 deep, 2.4 kPa: 13.5 + 2.7 = 16.2 and 7.2 kN/m; 19.44 + 11.52 = 30.96; ·36/11 = 101.324 kN.m; As = 101.324e6/(0.9·420·(435 − a/2)) = 644.3 mm², 3 bars of 314
  const h = floorBeamSteel({ L: 6, s: 3, h: 500, q: 2.4 }); near(h.wu, 30.96, 'load'); near(h.Mn, 101.323636, 'moment'); near(h.As * 0.378 * (435 - (h.As * 420) / (0.85 * 28 * 300) / 2) / 1000, 101.323636, 'steel'); near(h.n, 3, 'bars'); near(h.least, 6000 / 21, 'least');
  for (let i = 0; i < runs; i++) { const v = { L: u(4, 9), s: u(2, 5), h: u(300, 800), q: u(1.9, 7) }; const r = floorBeamSteel(v); if (r.n !== null && r.n * 100 * Math.PI < r.As - 1e-6) failures.push('too few bars'); if ((r.As === null) !== (r.Mn > r.top)) failures.push('limit'); }
  let threw = false; try { floorBeamSteel({ L: 6, s: 3, h: 100, q: 2 }); } catch { threw = true; } if (!threw) failures.push('accepted bad input');
  return failures;
}
