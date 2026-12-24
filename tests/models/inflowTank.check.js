// Stage 3 checks for js/models/inflowTank.js.
import { inflowTank } from '../../js/models/inflowTank.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 12 L/s, 60 mm, 0.62, 6 m2, 1 and 1.5 m: a 0.002827433; (0.012/0.001753009)^2/19.62 = 2.388369; 7.764860 L/s; 42.35140 mm/min; 60(1.592246)^0.25 = 67.39902
  const h = inflowTank({ Q: 12, d: 60, C: 0.62, A: 6, h1: 1, hm: 1.5 });
  near(h.hs, 2.388335564824928, 'hs', 1e-05); near(h.v1, 42.351410133207025, 'v1', 1e-05); near(h.d2, 67.39881673680947, 'd2', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { Q: u(4, 40), d: u(40, 120), C: u(0.6, 0.65), A: u(2, 15), h1: u(0.3, 2), hm: u(0.5, 3) }; let r; try { r = inflowTank(v); } catch { continue; }
    near(inflowTank({ ...v, h1: r.hs }).v1, 0, 'no rise at the steady depth', 1e-6); near(inflowTank({ ...v, d: r.d2 }).hs, v.hm, 'new hole');
  }
  for (const bad of [{ Q: 12, d: 0, C: 0.62, A: 6, h1: 1, hm: 1.5 }]) { let threw = false; try { inflowTank(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
