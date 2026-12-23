// Stage 3 checks for js/models/damStands.js.
import { damStands } from '../../js/models/damStands.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: H 10, t 2, B 7, water 9, no uplift: W = 480 + 600 = 1080; F = 397.305; RM = 480(6) + 600(3.3333) = 4880; OM = 1191.915; x = 3.4149; slide with 0.7 = 1.9028
  const h = damStands({ H: 10, t: 2, B: 7, h: 9, mu: 0.7, u: 0 });
  near(h.W, 1080, 'W'); near(h.RM, 4880, 'RM'); near(h.OM, 1191.915, 'OM'); near(h.x, 3.41489, 'x', 1e-5); near(h.slide, 1.902820, 'slide', 1e-5);
  for (let i = 0; i < runs; i++) {
    const v = { H: u(6, 20), t: u(1, 4), B: 0, h: 0, mu: u(0.5, 0.8), u: u(0, 100) }; v.B = u(v.t, 18); v.h = u(0, v.H); const r = damStands(v);
    // Water and uplift in thin strips, and the base pressure back to the resultant
    let F = 0; let OM = 0; const N = 2000; for (let j = 0; j < N; j++) { const z = ((j + 0.5) * v.h) / N; const f = (9.81 * z * v.h) / N; F += f; OM += f * (v.h - z); const s = ((j + 0.5) * v.B) / N; const p = (9.81 * v.h * v.u * (1 - s / v.B) * v.B) / N / 100; OM += p * (v.B - s); } near(F, r.F, 'F', 1e-4); near(OM, r.OM, 'OM', 1e-4);
    if (r.x > 0 && r.x < v.B) { let S = 0; let T = 0; for (let j = 0; j < N; j++) { const s = ((j + 0.5) * v.B) / N; const q = r.bearing >= v.B ? r.qToe + ((r.qHeel - r.qToe) * s) / v.B : r.e > 0 ? Math.max(0, r.qToe * (1 - s / r.bearing)) : Math.max(0, r.qHeel * (1 - (v.B - s) / r.bearing)); S += (q * v.B) / N; T += (q * s * v.B) / N; } if (r.bearing > 0.2) { near(S, r.N, 'pressure', 5e-3); near(T / S, r.x, 'place', 5e-3); } }
  }
  for (const bad of [{ H: 10, t: 2, B: 7, h: 11, mu: 0.7, u: 0 }]) { let threw = false; try { damStands(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
