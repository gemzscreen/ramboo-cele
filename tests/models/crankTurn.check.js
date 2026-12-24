// Stage 3 checks for js/models/crankTurn.js.
import { crankPiston } from '../../js/models/crankPiston.js';
import { crankTurn } from '../../js/models/crankTurn.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: r 60, l 100, 90 degrees, 300/pi rpm: 0.6 m/s, 80 mm; mean 4(60)(95.49297)/60 000 = 0.3819719
  const h = crankTurn({ r: 60, l: 100, q: 90, N: 95.49296585513721 });
  near(h.u, 0.6, 'u', 1e-05); near(h.x, 80, 'x', 1e-05); near(h.v, 0.6, 'v', 1e-05); near(h.mean, 0.3819718634205488, 'mean', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { r: u(20, 80), l: 200, q: u(5, 175), N: u(200, 1200) }; let r; try { r = crankTurn(v); } catch { continue; }
    near(crankPiston(v).v, r.v, 'other solver'); near(crankTurn({ ...v, q: 360 - v.q }).v, -r.v, 'way back'); if (r.top < Math.abs(r.v) - 1e-3 * r.u) failures.push('not the largest speed');
  }
  for (const bad of [{ r: 100, l: 100, q: 90, N: 300 }]) { let threw = false; try { crankTurn(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
