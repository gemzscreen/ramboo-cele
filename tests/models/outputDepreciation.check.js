// Stage 3 checks for js/models/outputDepreciation.js.
import { outputDepreciation } from '../../js/models/outputDepreciation.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 2400, 400, 16000 h, 5000 h: 0.125 an hour; 2400 - 625 = 1775
  const h = outputDepreciation({ C: 2400, S: 400, H: 16000, h: 5000 });
  near(h.D, 625, 'D', 1e-05); near(h.BV, 1775, 'BV', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { C: u(1000, 5000), S: u(100, 900), H: u(8000, 20000), h: u(1000, 7000) }; let r; try { r = outputDepreciation(v); } catch { continue; }
    near(outputDepreciation({ ...v, h: v.H }).BV, v.S, 'salvage value at the end');
  }
  for (const bad of [{ C: 2400, S: 400, H: 16000, h: 17000 }]) { let threw = false; try { outputDepreciation(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
