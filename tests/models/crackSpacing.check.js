// Stage 3 checks for js/models/crackSpacing.js.
import { crackSpacing } from '../../js/models/crackSpacing.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 150 kN.m, 1500 mm2, 500, 60, 250 in place: 150/0.675 = 222.222222; 478.8 - 150 = 328.8 and 378; 106400/400 = 266; 179.55
  const h = crackSpacing({ Ms: 150, As: 1500, d: 500, cc: 60, s0: 250 });
  near(h.fs, 222.222222, 'fs', 1e-05); near(h.s, 328.8, 's', 1e-05); near(h.M0, 179.55, 'M0', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { Ms: u(80, 260), As: u(1000, 2000), d: u(400, 700), cc: u(30, 75), s0: u(120, 300) }; let r; try { r = crackSpacing(v); } catch { continue; }
    near(crackSpacing({ ...v, Ms: r.M0 }).s, v.s0, 'the spacing in place is the limit');
  }
  for (const bad of [{ Ms: 0, As: 1500, d: 500, cc: 60, s0: 250 }]) { let threw = false; try { crackSpacing(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
