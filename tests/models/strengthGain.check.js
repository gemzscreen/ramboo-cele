// Stage 3 checks for js/models/strengthGain.js.
import { strengthGain } from '../../js/models/strengthGain.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 50, 120 and 40 kPa: 2.4; 11(2.4^0.8 = 2.014461) = 22.15907; 90: OCR 1.333333: 19.8(1.258782) = 24.92388
  const h = strengthGain({ p0: 50, pc: 120, dq: 40 });
  near(h.O, 2.4, 'O', 1e-05); near(h.su, 22.159587845614233, 'su', 1e-05); near(h.su2, 24.92391029818541, 'su2', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { p0: u(20, 100), pc: u(100, 250), dq: u(10, 200) }; let r; try { r = strengthGain(v); } catch { continue; }
    if (r.su2 < r.su - 1e-9) failures.push('a fill makes the clay stronger'); near(strengthGain({ ...v, pc: v.p0 }).su, 0.22 * v.p0, 'normally consolidated');
  }
  for (const bad of [{ p0: 50, pc: 40, dq: 40 }]) { let threw = false; try { strengthGain(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
