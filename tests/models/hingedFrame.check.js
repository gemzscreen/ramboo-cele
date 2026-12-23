// Stage 3 checks for js/models/hingedFrame.js.
import { hingedFrame } from '../../js/models/hingedFrame.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 12 m, 5 m, 10 kN/m, 24 kN: 60 + 10 = 70 and 50; (420 - 180)/5 = 48; 24; 240
  const h = hingedFrame({ L: 12, h: 5, w: 10, P: 24 });
  near(h.Vb, 70, 'Vb', 1e-05); near(h.Va, 50, 'Va', 1e-05); near(h.Hb, 48, 'Hb', 1e-05); near(h.Ha, 24, 'Ha', 1e-05); near(h.Mb, 240, 'Mb', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { L: u(6, 18), h: u(3, 7), w: u(5, 25), P: u(0, 40) }; let r; try { r = hingedFrame(v); } catch { continue; }
    near((r.Va * v.L) / 2 - r.Ha * v.h - (v.w * v.L * v.L) / 8, 0, 'no moment at the hinge from the left', 1e-6); near(r.Hb - r.Ha, v.P, 'horizontal forces');
  }
  for (const bad of [{ L: 0, h: 5, w: 10, P: 24 }]) { let threw = false; try { hingedFrame(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
