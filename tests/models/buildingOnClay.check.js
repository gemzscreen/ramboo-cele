// Stage 3 checks for js/models/buildingOnClay.js.
import { buildingOnClay } from '../../js/models/buildingOnClay.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // By hand: 4 storeys, no basement, 10 m, Cc 0.3: q = 63; at 5 m 63·300/(20·25) = 37.8; s0 = 40.95; 1500·log10(78.75/40.95) = 1500·0.283992 = 425.99 mm
  const h = buildingOnClay({ n: 4, D: 0, H: 10, C: 0.3 }); near(h.ds, 37.8, 'added'); near(h.S, 425.99, 'settlement', 1e-4); near(h.D0, 3.5, 'balance');
  for (let i = 0; i < runs; i++) { const v = { n: Math.ceil(u(0, 10)), D: u(0, 6), H: u(3, 15), C: u(0.1, 0.6) }; const r = buildingOnClay(v); near(r.net, 18 * (r.D0 - v.D), 'net'); near(buildingOnClay({ ...v, D: r.D0 }).S, 0, 'balanced'); if (r.S < 0) failures.push('it rises'); }
  let threw = false; try { buildingOnClay({ n: 4, D: -1, H: 10, C: 0.3 }); } catch { threw = true; } if (!threw) failures.push('accepted bad input');
  return failures;
}
