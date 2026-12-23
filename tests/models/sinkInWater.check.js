// Stage 3 checks for js/models/sinkInWater.js.
import { sinkInWater } from '../../js/models/sinkInWater.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 120 N, 20 kg, 40, 0.8 s: 3; 3(1 - e^-1.6) = 2.3943105
  const h = sinkInWater({ W: 120, m: 20, k: 40, t: 0.8 });
  near(h.vt, 3, 'vt', 1e-6); near(h.v, 2.3943104, 'v', 1e-6);
  for (let i = 0; i < runs; i++) {
    const v = { W: u(50, 400), m: u(10, 80), k: u(10, 80), t: u(0.3, 4) }; let r; try { r = sinkInWater(v); } catch { continue; }
    let s = 0; const N = 40000; const dt = v.t / N; for (let j = 0; j < N; j++) { const a = (v.W - v.k * s) / v.m; const b = (v.W - v.k * (s + a * dt)) / v.m; s += ((a + b) / 2) * dt; } near(s, r.v, 'step by step', 1e-6);
  }
  for (const bad of [{ W: 120, m: 20, k: 0, t: 0.8 }]) { let threw = false; try { sinkInWater(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
