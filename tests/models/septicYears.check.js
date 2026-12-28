// Stage 3 checks for js/models/septicYears.js.
import { septicYears } from '../../js/models/septicYears.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // By hand: 8 persons, 3 years: 0.96 m³ of 3 m³; 2.04 m³ clear, 8(120) = 0.96 m³ a day: 51 h; half full after 3/0.64 = 4.6875 years.
  const h = septicYears({ yr: 3, n: 8, V: 3, q: 120 }); near(h.S, 0.96, 'S'); near(h.hours, 51, 'hours'); near(h.half, 4.6875, 'half');
  for (let i = 0; i < runs; i++) { const v = { yr: u(0, 10), n: u(4, 30), V: u(1.5, 10), q: u(50, 200) }; const r = septicYears(v); near(r.S + (r.hours / 24) * r.day, v.V, 'whole tank'); near(septicYears({ ...v, yr: r.half }).S, v.V / 2, 'half'); }
  for (const bad of [{ yr: 3, n: 0, V: 3, q: 120 }]) { let threw = false; try { septicYears(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
