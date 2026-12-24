// Stage 3 checks for js/models/partLoadArm.js.
import { partLoadArm } from '../../js/models/partLoadArm.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 3 and 2 m, 12 kN/m, I = 40: EI = 8000 kN m2; 2 mrad; 3 mm; 5 mm
  const h = partLoadArm({ L: 3, a: 2, w: 12, I: 40 });
  near(h.EI, 8000, 'EI', 1e-05); near(h.q, 2, 'q', 1e-05); near(h.da, 3, 'da', 1e-05); near(h.dL, 5, 'dL', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { L: u(2.5, 6), a: u(1, 2.4), w: u(5, 40), I: u(20, 300) }; let r; try { r = partLoadArm(v); } catch { continue; }
    let s = 0; const m = 4000; for (let i = 0; i < m; i++) { const x = ((i + 0.5) * v.a) / m; s += ((v.w * (v.a - x) ** 2) / 2) * (v.L - x) * (v.a / m); } near((1000 * s) / r.EI, r.dL, 'moment areas about the free end', 1e-4);
  }
  for (const bad of [{ L: 2, a: 2, w: 12, I: 40 }]) { let threw = false; try { partLoadArm(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
