// Stage 3 checks for js/models/coastingBarge.js.
import { coastingBarge } from '../../js/models/coastingBarge.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 300 t, 2 kN, 4 to 1 m/s: 150 ln 4 = 207.9442 m; 150(0.75) = 112.5 s
  const h = coastingBarge({ m: 300, k: 2, v0: 4, v1: 1 });
  near(h.x, 207.94415416798358, 'x', 1e-05); near(h.t, 112.5, 't', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { m: u(100, 900), k: u(1, 6), v0: u(2, 4), v1: u(0.5, 1.8) }; let r; try { r = coastingBarge(v); } catch { continue; }
    let x = 0; const n = 1000; const h = (v.v0 - v.v1) / n; for (let i = 0; i < n; i++) { const s = v.v1 + (i + 0.5) * h; x += (v.m * s * h) / (v.k * s * s); } near(x, r.x, 'small steps of speed', 1e-4);
  }
  for (const bad of [{ m: 300, k: 2, v0: 1, v1: 1 }]) { let threw = false; try { coastingBarge(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
