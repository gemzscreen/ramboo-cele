// Stage 3 checks for js/models/ringUnderDome.js.
import { ringUnderDome } from '../../js/models/ringUnderDome.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 4 m, 5 and 1 m: pi(4)(576)/50 = 144.764589
  const h = ringUnderDome({ H: 4, R: 5, a: 1 });
  near(h.V, 144.764589, 'V', 1e-6); near(h.all, 157.079633, 'all', 1e-6);
  for (let i = 0; i < runs; i++) {
    const v = { H: u(1, 6), R: u(4, 12), a: u(0.5, 3.5) }; let r; try { r = ringUnderDome(v); } catch { continue; }
    let V = 0; const N = 2000; const h = (v.R - v.a) / N; for (let i = 0; i < N; i += 1) { const x = v.a + (i + 0.5) * h; V += 2 * Math.PI * x * v.H * (1 - (x * x) / (v.R * v.R)) * h; } if (Math.abs(V / r.V - 1) > 1e-5) failures.push('rings');
  }
  for (const bad of [{ H: 4, R: 5, a: 6 }]) { let threw = false; try { ringUnderDome(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
