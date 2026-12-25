// Stage 3 checks for js/models/sandShaking.js.
import { sandShaking } from '../../js/models/sandShaking.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 98; 58.76; rd 0.96175; 0.26(98)(0.96175)/58.76
  const h = sandShaking({ z: 5, w: 1, g1: 18, g2: 20, a: 0.4, R: 0.3, F: 1.25 });
  near(h.C, 0.41704203539823015, 'C', 1e-05); near(h.FS, 0.7193519466533688, 'FS', 1e-05); near(h.A, 0.230192622929078, 'A', 1e-05);
  let used = 0;
  for (let i = 0; i < runs; i++) {
    const v = { z: u(4, 9), w: u(0.5, 3), g1: u(16, 18), g2: u(18, 21), a: u(0.1, 0.6), R: u(0.1, 0.5), F: u(1, 1.5) }; let r; try { r = sandShaking(v); } catch { continue; }
    used++;
    near(sandShaking({ ...v, a: r.A }).FS, v.F, 'acceleration');
    near(r.C * r.se, 0.65 * v.a * r.st * (1 - 0.00765 * v.z), 'stress');
  }
  if (used < runs / 4) failures.push(`only ${used} of ${runs} random inputs were accepted`);
  for (const bad of [{ z: 2, w: 3, g1: 18, g2: 20, a: 0.4, R: 0.3, F: 1.2 }]) { let threw = false; try { sandShaking(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
