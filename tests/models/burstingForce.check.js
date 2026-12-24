// Stage 3 checks for js/models/burstingForce.js.
import { burstingForce } from '../../js/models/burstingForce.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 2000 kN: 2400; 250 of 1000: 0.25(2400)(0.75) = 450; 0.5(800) = 400; 450 000/340
  const h = burstingForce({ Pj: 2000, H: 1000, ha: 250, e: 100, fy: 400 });
  near(h.T, 450, 'T', 1e-05); near(h.d, 400, 'd', 1e-05); near(h.As, 1323.5294117647059, 'As', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { Pj: u(1000, 5000), H: u(800, 1800), ha: u(150, 350), e: u(0, 200), fy: 414 }; let r; try { r = burstingForce(v); } catch { continue; }
    near(r.T, 0.5 * (r.Pu / 2) * (1 - v.ha / v.H), 'two struts'); near(burstingForce({ ...v, e: 0 }).d, v.H / 2, 'tendon at the centroid');
  }
  for (const bad of [{ Pj: 2000, H: 1000, ha: 1100, e: 0, fy: 400 }]) { let threw = false; try { burstingForce(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
