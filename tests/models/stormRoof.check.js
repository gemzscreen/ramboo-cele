// Stage 3 checks for js/models/stormRoof.js.
import { stormRoof } from '../../js/models/stormRoof.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // By hand: 252 km/h = 70 m/s: 0.613·0.7225·4900 = 2170.17 Pa; middle, closed: 1.08·2.17017 − 0.045 = 2.29879 kPa; 0.7 m by 300 mm: 0.482745 kN
  const h = stormRoof({ V: 252, zone: 1, open: 0, s: 0.7, g: 300 }); near(h.q, 2.17017325, 'q'); near(h.pull, 0.48274529, 'pull', 1e-5);
  for (let i = 0; i < runs; i++) { const v = { V: u(100, 350), zone: 1 + Math.floor(u(0, 3)), open: Math.floor(u(0, 2)), s: u(0.4, 1.2), g: u(150, 600) }; const r = stormRoof(v); near(stormRoof({ ...v, V: r.limit }).pull, 1.2, 'limit'); }
  let threw = false; try { stormRoof({ V: 200, zone: 4, open: 0, s: 1, g: 300 }); } catch { threw = true; } if (!threw) failures.push('accepted bad input');
  return failures;
}
