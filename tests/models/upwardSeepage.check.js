// Stage 3 checks for js/models/upwardSeepage.js.
import { upwardSeepage } from '../../js/models/upwardSeepage.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 3 m, 1.2 m, 2.65, 0.65: sub 9.81; i 0.4; eff 1.5(9.81)(0.6) = 8.829; boil 3 m
  const h = upwardSeepage({ z: 3, h: 1.2, Gs: 2.65, e: 0.65 });
  near(h.sub, 9.81, 'sub', 1e-05); near(h.eff, 8.829, 'eff', 1e-05); near(h.boil, 3, 'boil', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { z: u(1, 6), h: u(0.2, 3), Gs: u(2.6, 2.75), e: u(0.45, 0.95) }; let r; try { r = upwardSeepage(v); } catch { continue; }
    // Total stress less pore pressure, with water 1 m deep over the sand.
    const sat = (9.81 * (v.Gs + v.e)) / (1 + v.e); near(9.81 + (sat * v.z) / 2 - 9.81 * (1 + v.z / 2 + v.h / 2), r.eff, 'total less pore'); near((sat * v.z) - 9.81 * (v.z + r.boil), 0, 'boiling', 1e-6);
  }
  for (const bad of [{ z: 3, h: 4, Gs: 2.65, e: 0.65 }]) { let threw = false; try { upwardSeepage(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
