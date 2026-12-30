// Stage 3 checks for js/models/slipPlane.js.
import { slipPlane } from '../../js/models/slipPlane.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 100 kPa, 300 kPa, 60 degrees: 30; (400 - 300)/(2 sqrt 3) = 28.8675; 150(0.866025) = 129.904
  const h = slipPlane({ s: 100, q: 300, o: 60 });
  near(h.f, 30, 'f', 1e-05); near(h.c, 28.86751345948129, 'c', 1e-05); near(h.T, 129.9038105676658, 'T', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { s: u(50, 200), q: u(200, 600), o: u(50, 62) }; let r; try { r = slipPlane(v); } catch { continue; }
    near(r.c + r.N * Math.tan((r.f * Math.PI) / 180), r.T, 'strength on the plane');
  }
  for (const bad of [{ s: 100, q: 300, o: 40 }]) { let threw = false; try { slipPlane(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
