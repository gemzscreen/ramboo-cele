// Stage 3 checks for js/models/floorStrip.js.
import { floorStrip } from '../../js/models/floorStrip.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // By hand: 3.5 m, 125 mm, 2.4 kPa: 1.2(3 + 1.5) + 3.84 = 9.24 kPa; 9.24·12.25/11 = 10.29 kN.m; d = 99
  const h = floorStrip({ s: 3.5, h: 125, q: 2.4 }); near(h.wu, 9.24, 'load'); near(h.Mn, 10.29, 'moment'); near(h.Mp, 7.074375, 'midspan'); near(h.least, 125, 'least'); near(h.As, 284.2, 'steel', 2e-3); near(h.gap, 300, 'gap, held at 300');
  for (let i = 0; i < runs; i++) { const v = { s: u(2, 6), h: u(80, 250), q: u(1.9, 7.2) }; const r = floorStrip(v); near(r.Mn / r.Mp, 16 / 11, 'moments'); if (r.gap !== null && (r.gap > 3 * v.h + 1e-9 || r.gap > 300 || r.gap > r.gapMid + 1e-9)) failures.push('bars too far apart'); }
  let threw = false; try { floorStrip({ s: 0, h: 100, q: 2 }); } catch { threw = true; } if (!threw) failures.push('accepted bad input');
  return failures;
}
