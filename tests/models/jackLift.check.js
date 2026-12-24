// Stage 3 checks for js/models/jackLift.js.
import { jackLift } from '../../js/models/jackLift.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 30 kN on 300 mm, pump 30 mm, 50 and 600 mm: 25 N; p = 0.4244132; 25 N lifts 30 kN; 30 mm stroke lifts 0.3 mm
  const h = jackLift({ P: 25, L: 600, c: 50, d: 30, D: 300, W: 30, s: 30 });
  near(h.can, 30, 'can', 1e-06); near(h.need, 25, 'need', 1e-06); near(h.p, 0.4244132, 'p', 1e-06); near(h.up, 0.3, 'up', 1e-06);
  for (let i = 0; i < runs; i++) {
    const v = { P: u(10, 400), L: u(300, 900), c: u(40, 60), d: u(15, 50), D: u(100, 400), W: u(5, 100), s: u(20, 35) }; let r; try { r = jackLift(v); } catch { continue; }
    near((r.need * v.s * v.L) / v.c, 1000 * v.W * r.up, 'work in is work out'); near(r.can * (r.need / v.P), v.W, 'proportion');
  }
  for (const bad of [{ P: 25, L: 40, c: 50, d: 30, D: 300, W: 30, s: 30 }]) { let threw = false; try { jackLift(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
