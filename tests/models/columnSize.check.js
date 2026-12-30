// Stage 3 checks for js/models/columnSize.js.
import { columnSize } from '../../js/models/columnSize.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 1000 and 600 kN, 2%, 350 mm: 2160; 31.624 MPa: 131 351 mm2: 362.42; (4 153 846 - 2 915 500)/391.2 = 3165.51
  const h = columnSize({ D: 1000, L: 600, g: 2, h: 350 });
  near(h.P, 2160, 'P', 1e-05); near(h.s, 362.42387800618707, 's', 1e-05); near(h.A, 3165.506528236589, 'A', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { D: u(500, 2500), L: u(300, 1800), g: u(1, 4), h: u(250, 700) }; let r; try { r = columnSize(v); } catch { continue; }
    const w = columnSize({ ...v, h: r.s }); near(w.gh, v.g, 'ratio at the least side'); near(0.52 * (0.85 * 28 * (v.h * v.h - r.A) + 415 * r.A), 1000 * r.P, 'strength with the steel found');
  }
  for (const bad of [{ D: 1000, L: 600, g: 0, h: 350 }]) { let threw = false; try { columnSize(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
