// Stage 3 checks for js/models/floorPour.js.
import { floorPour } from '../../js/models/floorPour.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // By hand: 200 m², 150 mm: 31.5 m³, 6 loads; 30 m³/h: 12 min a truck; trip 60: 72/12 = 6 trucks; with 4: every 18 min, 6 min of waiting; 5·18 + 1.5·2 = 93 min
  const h = floorPour({ A: 200, t: 150, N: 4, trip: 60, pump: 30 }); near(h.V, 31.5, 'volume'); near(h.loads, 6, 'loads'); near(h.need, 6, 'trucks'); near(h.gap, 6, 'gap'); near(h.T, 1.55, 'time');
  near(floorPour({ A: 50, t: 100, N: 1, trip: 150, pump: 30 }).gap, 0, 'one load, no waiting');
  for (let i = 0; i < runs; i++) { const v = { A: u(50, 500), t: u(100, 250), N: Math.ceil(u(0, 12)), trip: u(20, 150), pump: u(15, 60) }; const r = floorPour(v); if (r.T < r.V / v.pump - 1e-9) failures.push('faster than the pump'); near(floorPour({ ...v, N: r.need }).gap, 0, 'enough trucks'); if (r.need > 1 && !(floorPour({ ...v, N: r.need - 1 }).gap > 0)) failures.push('one truck too many'); }
  let threw = false; try { floorPour({ A: 0, t: 150, N: 4, trip: 60, pump: 30 }); } catch { threw = true; } if (!threw) failures.push('accepted bad input');
  return failures;
}
