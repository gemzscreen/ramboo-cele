// Stage 3 checks for js/models/slenderColumn.js.
import { slenderColumn } from '../../js/models/slenderColumn.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 350 mm, 5 m, 60 and 100 kN.m, 900 kN: 5000/105 = 47.6190; Ec = 24870.06; Ig = 1.25052083e9; EI = 7.7751e12; Pc = 3069.5; delta = 0.84/(1 - 900/2302.1) = 1.3792.
  const h = slenderColumn({ h: 350, lu: 5, M1: 60, M2: 100, Pu: 900 });
  near(h.ratio, 47.6190476, 'ratio'); near(h.Pc, 3069.5, 'Pc', 1e-4); near(h.delta, 1.3792, 'delta', 1e-4);
  for (let i = 0; i < runs; i++) {
    const v = { h: u(300, 500), lu: u(3, 7), M1: u(20, 60), M2: u(61, 200), Pu: u(300, 1200), fc: u(21, 42), creep: u(0, 1) }; let r; try { r = slenderColumn(v); } catch { continue; }
    // Buckling load again from the stress form, with the radius h / sqrt(12) of the gross section.
    const slender = (1000 * v.lu * Math.sqrt(12)) / v.h; near((Math.PI ** 2 * 0.4 * r.Ec * v.h ** 2) / (1 + v.creep) / slender ** 2 / 1000, r.Pc, 'Pc from stress');
    if (r.delta > 1) near(r.Mc * (1 - v.Pu / (0.75 * r.Pc)), 0.6 * v.M2 + 0.4 * v.M1, 'magnifier');
  }
  for (const bad of [{ h: 350, lu: 5, M1: 120, M2: 100, Pu: 900 }, { h: 300, lu: 8, M1: 60, M2: 100, Pu: 3000 }]) { let threw = false; try { slenderColumn(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
