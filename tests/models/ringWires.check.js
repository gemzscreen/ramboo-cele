// Stage 3 checks for js/models/ringWires.js.
import { ringWires } from '../../js/models/ringWires.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 20 m, 5 m: 9.81(5)(10) = 490.5; 1 MPa on 200 mm: 690.5 kN; 8 mm wire: 50.26548(900)/690.5 = 65.51621
  const h = ringWires({ D: 20, H: 5, t: 200, w: 8, c: 1, fs: 900 });
  near(h.T, 490.5, 'T', 1e-05); near(h.Pe, 690.5, 'Pe', 1e-05); near(h.s, 65.51619726530488, 's', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { D: u(10, 35), H: u(3, 8), t: u(150, 300), w: u(5, 8), c: u(0.7, 1.5), fs: u(800, 1000) }; let r; try { r = ringWires(v); } catch { continue; }
    near((1000 / r.s) * r.A * v.fs / 1000 - r.T, v.c * v.t, 'what is left in the wall');
  }
  for (const bad of [{ D: 20, H: 0, t: 200, w: 8, c: 1, fs: 900 }]) { let threw = false; try { ringWires(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
