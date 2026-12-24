// Stage 3 checks for js/models/blastCharge.js.
import { blastCharge } from '../../js/models/blastCharge.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 3 by 4 by 10 m, 1 and 3 m, 100 mm, 1000 kg/m3: 8 m; 7.853982; 62.83185; 120; 0.5235988
  const h = blastCharge({ B: 3, S: 4, H: 10, J: 1, T: 3, d: 100, p: 1000 });
  near(h.Q, 62.83185307179586, 'Q', 1e-05); near(h.F, 0.5235987755982988, 'F', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { B: u(1.5, 4), S: u(2, 5), H: u(6, 15), J: u(0.3, 1.5), T: u(1, 4), d: u(60, 150), p: u(800, 1300) }; let r; try { r = blastCharge(v); } catch { continue; }
    const n = 25; near(((n * Math.PI * (v.d / 2000) ** 2 * r.c * v.p) / (n * v.B * v.S * v.H)), r.F, 'row of 25 holes');
  }
  for (const bad of [{ B: 3, S: 4, H: 10, J: 1, T: 12, d: 100, p: 1000 }]) { let threw = false; try { blastCharge(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
