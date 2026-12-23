// Stage 3 checks for js/models/doorCloser.js.
import { doorCloser } from '../../js/models/doorCloser.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 80 degrees, 1.5, 2 s: 80(4 e^-3) = 15.9318618
  const h = doorCloser({ x0: 80, w: 1.5, t: 2 });
  near(h.x, 15.9318619, 'x', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { x0: u(20, 100), w: u(0.5, 3), t: u(0.3, 4) }; let r; try { r = doorCloser(v); } catch { continue; }
    let x = v.x0; let s = 0; const N = 6000; const dt = v.t / N; const a = (p, q) => -2 * v.w * q - v.w * v.w * p; for (let j = 0; j < N; j++) { const a1 = a(x, s); const s2 = s + (a1 * dt) / 2; const x2 = x + (s * dt) / 2; x += s2 * dt; s += a(x2, s2) * dt; } near(x, r.x, 'small steps', 1e-5);
  }
  for (const bad of [{ x0: 80, w: 0, t: 2 }]) { let threw = false; try { doorCloser(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
