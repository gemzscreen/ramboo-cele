// Stage 3 checks for js/models/submergedBlock.js.
import { submergedBlock } from '../../js/models/submergedBlock.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 40 kN in air, 25 kN in water: V = 15/9.81 = 1.529052 m³; SG = 40/15 = 2.666667; s = 1.1: 40 - 16.5 = 23.5 kN.
  const h = submergedBlock({ Wa: 40, Ww: 25, s: 1.1 });
  near(h.V, 1.529052, 'V'); near(h.SG, 2.6666667, 'SG'); near(h.Wl, 23.5, 'Wl');
  for (let i = 0; i < runs; i++) {
    const V = u(0.2, 5); const SG = u(1.5, 7); const s = u(0.7, 1.4); // build the readings from a known block
    const r = submergedBlock({ Wa: SG * 9.81 * V, Ww: (SG - 1) * 9.81 * V, s });
    near(r.V, V, 'V'); near(r.SG, SG, 'SG'); near(r.Wl, (SG - s) * 9.81 * V, 'Wl', 1e-6);
  }
  for (const bad of [{ Wa: 10, Ww: 10, s: 1 }, { Wa: 10, Ww: 0, s: 1 }, { Wa: NaN, Ww: 1, s: 1 }]) { let threw = false; try { submergedBlock(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
