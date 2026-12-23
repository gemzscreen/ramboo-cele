// Stage 3 checks for js/models/charpyTest.js.
import { charpyTest } from '../../js/models/charpyTest.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 20 kg, 0.8 m, 120 and 60 degrees: 156.96(1.5) = 235.44; v = sqrt(23.544) = 4.8522160; 156.96; 78.48 J: cos = 0, 90 degrees
  const h = charpyTest({ m: 20, R: 0.8, a: 120, b: 60, E2: 78.48 });
  near(h.v, 4.852216, 'v', 1e-6); near(h.E, 156.96, 'E', 1e-6); near(h.b2, 90, 'b2', 1e-6);
  for (let i = 0; i < runs; i++) {
    const v = { m: u(18, 32), R: u(0.7, 0.9), a: u(120, 155), b: u(30, 110), E2: u(20, 150) }; let r; try { r = charpyTest(v); } catch { continue; }
    const h = (x) => v.R * (1 - Math.cos((x * Math.PI) / 180)); near(9.81 * v.m * (h(v.a) - h(v.b)), r.E, 'heights'); near(charpyTest({ ...v, b: r.b2 }).E, v.E2, 'other bar');
  }
  for (const bad of [{ m: 20, R: 0.8, a: 120, b: 130, E2: 50 }]) { let threw = false; try { charpyTest(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
