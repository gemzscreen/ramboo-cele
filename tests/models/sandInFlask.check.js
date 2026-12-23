// Stage 3 checks for js/models/sandInFlask.js.
import { sandInFlask } from '../../js/models/sandInFlask.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 490, 660, 970 g: out 190; 2.6315789; 2.5789474; 490/180 = 2.7222222; 2.0408163 percent
  const h = sandInFlask({ A: 490, B: 660, C: 970 });
  near(h.ssd, 2.63157895, 'ssd', 1e-05); near(h.app, 2.72222222, 'app', 1e-05); near(h.ab, 2.04081633, 'ab', 1e-05); near(h.od, 2.57894737, 'od', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { A: u(480, 499), B: u(640, 680), C: u(945, 980) }; let r; try { r = sandInFlask(v); } catch { continue; }
    near(r.od * (1 + r.ab / 100), r.ssd, 'dry and surface-dry'); near(1 / r.app, 1 / r.od - r.ab / 100, 'solid part alone');
  }
  for (const bad of [{ A: 510, B: 660, C: 970 }]) { let threw = false; try { sandInFlask(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
