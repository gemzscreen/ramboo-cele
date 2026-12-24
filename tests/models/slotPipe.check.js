// Stage 3 checks for js/models/slotPipe.js.
import { slotPipe } from '../../js/models/slotPipe.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 160 mm, 10 mm, slot 15, 200 mm weld: Ag = 1500 pi = 4712.389; An = 4412.389; U = 1 - 0.8/pi = 0.7453521; Ae = 3288.783; 240 and 415: 1017.876; 1023.634
  const h = slotPipe({ D: 160, t: 10, s: 15, L: 200, Fy: 240, Fu: 415 });
  near(h.An, 4412.38898038469, 'An', 1e-05); near(h.U, 0.7453520910529674, 'U', 1e-05); near(h.Ae, 3288.783353068799, 'Ae', 1e-05); near(h.P, 1017.8760197630929, 'P', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { D: u(80, 200), t: u(4, 10), s: u(10, 25), L: u(80, 250), Fy: 240, Fu: 415 }; let r; try { r = slotPipe(v); } catch { continue; }
    let m = 0; const k = 400; for (let i = 0; i < k; i++) m += ((v.D / 2) * Math.sin((Math.PI * (i + 0.5)) / k)) / k; near(1 - m / v.L, r.U, 'center of half a ring', 1e-4);
  }
  for (const bad of [{ D: 160, t: 10, s: 15, L: 100, Fy: 240, Fu: 415 }]) { let threw = false; try { slotPipe(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
