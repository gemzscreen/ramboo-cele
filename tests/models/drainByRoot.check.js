// Stage 3 checks for js/models/drainByRoot.js.
import { drainByRoot } from '../../js/models/drainByRoot.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 4 to 2.25 m in 10 min: k 0.1; 40; 30
  const h = drainByRoot({ H: 4, h: 2.25, t: 10 });
  near(h.k, 0.1, 'k', 1e-05); near(h.T, 40, 'T', 1e-05); near(h.left, 30, 'left', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { H: u(2, 6), h: u(0.5, 1.9), t: u(5, 40) }; let r; try { r = drainByRoot(v); } catch { continue; }
    let z = v.H; let s = 0; while (z > 1e-4) { const f = (x) => -r.k * Math.sqrt(Math.max(x, 0)); const dt = 0.002; const a = f(z); z += ((a + f(z + a * dt)) / 2) * dt; s += dt; } if (Math.abs(s + (2 * Math.sqrt(Math.max(z, 0))) / r.k - r.T) > 0.05) failures.push('step by step');
  }
  for (const bad of [{ H: 4, h: 5, t: 10 }]) { let threw = false; try { drainByRoot(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
