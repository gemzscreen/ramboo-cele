// Stage 3 checks for js/models/quickFall.js.
import { quickFall } from '../../js/models/quickFall.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: m = 80, c = 0.3139200: vt = 50 m/s; 60%: atanh 0.6 = ln 2 = 0.6931472: t = 3.532861 s; fall 254.8420 ln 1.25 = 56.86621
  const h = quickFall({ m: 80, c: 0.31392, p: 60 });
  near(h.vt, 50, 'vt', 1e-05); near(h.t, 3.5328602475022697, 't', 1e-05); near(h.y, 56.86634844908506, 'y', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { m: u(50, 120), c: u(0.2, 30), p: u(50, 99) }; let r; try { r = quickFall(v); } catch { continue; }
    let w = 0; let y = 0; const n = 20000; const dt = r.t / n; for (let i = 0; i < n; i++) { const a = 9.81 - (v.c * w * w) / v.m; const b = 9.81 - (v.c * (w + (a * dt) / 2) ** 2) / v.m; y += (w + (a * dt) / 2) * dt; w += b * dt; } near(w, (r.vt * v.p) / 100, 'step by step', 1e-4); near(y, r.y, 'fall', 1e-3);
  }
  for (const bad of [{ m: 80, c: 0, p: 60 }]) { let threw = false; try { quickFall(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
