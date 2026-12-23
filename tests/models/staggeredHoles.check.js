// Stage 3 checks for js/models/staggeredHoles.js.
import { staggeredHoles } from '../../js/models/staggeredHoles.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 240 x 12, g 70, s 50, 22 mm holes: 240 - 66 + 2(2500/280) = 191.857143, below 196; An 2302.28571; 0.75(450)(2302.28571) = 777.021429 kN, below 894.24
  const h = staggeredHoles({ b: 240, t: 12, g: 70, s: 50, dh: 22 });
  near(h.zig, 191.857143, 'zig', 1e-05); near(h.An, 2302.28571, 'An', 1e-05); near(h.Pu, 777.021429, 'Pu', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { b: u(200, 300), t: u(8, 25), g: u(55, 95), s: u(20, 90), dh: u(18, 28) }; let r; try { r = staggeredHoles(v); } catch { continue; }
    near(staggeredHoles({ ...v, s: 1e-6 }).zig, v.b - 3 * v.dh, 'no shift: three holes in a row'); if (!(r.An <= v.t * r.zig + 1e-9 && r.An <= v.t * r.straight + 1e-9)) failures.push('not the critical path');
  }
  for (const bad of [{ b: 60, t: 12, g: 70, s: 50, dh: 22 }]) { let threw = false; try { staggeredHoles(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
