// Stage 3 checks for js/models/panelOnBeams.js.
import { panelOnBeams } from '../../js/models/panelOnBeams.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // By hand: 4 by 4 m: half each way. 4 by 5 m, 125 mm, 2.4 kPa: 9.24 kPa; 625/(256 + 625) = 0.70942; 0.70942·9.24·16/12 = 8.7401; 5000·1.1/47.25 = 116.40 mm
  near(panelOnBeams({ a: 4, b: 4, h: 125, q: 2.4 }).part, 0.5, 'square'); const h = panelOnBeams({ a: 4, b: 5, h: 125, q: 2.4 }); near(h.Ma, 8.74006, 'Ma', 1e-5); near(h.least, 116.402, 'least', 1e-5); near(h.Mb, 0.290579 * 9.24 * 25 / 12, 'Mb', 1e-5);
  for (let i = 0; i < runs; i++) { const a = u(3, 6); const v = { a, b: a * u(1, 2.5), h: u(80, 250), q: u(1.9, 7) }; const r = panelOnBeams(v); near(2 * (r.long + r.short), r.wu * v.a * v.b, 'load on the four beams'); near(r.part * v.a ** 4, (1 - r.part) * v.b ** 4, 'equal sag'); }
  let threw = false; try { panelOnBeams({ a: 5, b: 4, h: 100, q: 2 }); } catch { threw = true; } if (!threw) failures.push('accepted bad input');
  return failures;
}
