// Stage 3 checks for js/models/barMass.js.
import { barMass } from '../../js/models/barMass.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 16 mm: 1.57833615 kg/m; 50 bars of 9 m: 710.251267 kg; with 5%: 745.763831.
  const h = barMass({ db: 16, n: 50, L: 9, waste: 5 }); near(h.unit, 1.57833615, 'unit'); near(h.mass, 745.763831, 'mass');
  for (let i = 0; i < runs; i++) { const v = { db: u(10, 36), n: 10 + Math.floor(90 * rng()), L: u(6, 12), waste: u(1, 10) }; const r = barMass(v); near(r.unit, (v.db * v.db) / 162.2, 'rule of thumb', 1e-3); near(r.mass / (1 + v.waste / 100) / 7850, v.n * v.L * Math.PI * (v.db / 2000) ** 2, 'volume of steel'); }
  for (const bad of [{ db: 0, n: 50, L: 9, waste: 5 }]) { let threw = false; try { barMass(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
