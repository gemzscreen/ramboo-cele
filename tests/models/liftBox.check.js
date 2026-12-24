// Stage 3 checks for js/models/liftBox.js.
import { liftBox } from '../../js/models/liftBox.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 25, 75 and 45 cm: 23(0.92) = 21.16
  const h = liftBox({ H: 25, V: 75, D: 45 });
  near(h.c, 0.92, 'c', 1e-05); near(h.R, 21.16, 'R', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { H: u(25, 60), V: u(10, 150), D: u(30, 150) }; let r; try { r = liftBox(v); } catch { continue; }
    near((r.R * v.H) / (r.b * r.c), 575, 'constant of 23 kg at 25 cm');
  }
  for (const bad of [{ H: 10, V: 75, D: 45 }]) { let threw = false; try { liftBox(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
