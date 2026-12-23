// Stage 3 checks for js/models/sandCone.js.
import { sandCone } from '../../js/models/sandCone.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 4.2 - 1.2 = 3 kg at 1.5: 2 L; 3.9 kg at 12%: 19.1295/1.12 = 17.0799107; /18
  const h = sandCone({ M: 4.2, Mc: 1.2, p: 1.5, W: 3.9, w: 12, dm: 18 });
  near(h.V, 2, 'V', 1e-05); near(h.dry, 17.0799107, 'dry', 1e-05); near(h.RC, 94.888393, 'RC', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { M: u(3.5, 6), Mc: u(1, 1.6), p: u(1.35, 1.6), W: u(2.5, 6), w: u(6, 18), dm: u(16, 21) }; let r; try { r = sandCone(v); } catch { continue; }
    const solid = v.W / (1 + v.w / 100); near((solid * 9.81) / r.V, r.dry, 'dry mass over volume'); near(solid * (v.w / 100) + solid, v.W, 'water and solids');
  }
  for (const bad of [{ M: 1, Mc: 1.2, p: 1.5, W: 3.9, w: 12, dm: 18 }]) { let threw = false; try { sandCone(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
