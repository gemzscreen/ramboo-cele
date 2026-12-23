// Stage 3 checks for js/models/cohesiveBackfill.js.
import { cohesiveBackfill } from '../../js/models/cohesiveBackfill.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: H = 6, c = 10, φ = 30°, γ = 18: Ka = 1/3; zc = 20/(18 × 0.5773503) = 1.924501 m; base = 36 - 11.547005 = 24.452995 kPa; P = 24.452995(4.075499)/2 = 49.82908 kN/m.
  const h = cohesiveBackfill({ H: 6, c: 10, phi: 30, gamma: 18 });
  near(h.zc, 1.924501, 'zc'); near(h.base, 24.452995, 'base'); near(h.P, 49.82908, 'P', 1e-6);
  for (let i = 0; i < runs; i++) {
    const v = { H: u(4, 9), c: u(2, 14), phi: u(10, 34), gamma: u(16, 20) }; const s = Math.sin((v.phi * Math.PI) / 180); const cos = Math.cos((v.phi * Math.PI) / 180);
    const at = (z) => (v.gamma * z * (1 - s) - 2 * v.c * cos) / (1 + s); // from the Mohr circle that touches the strength line
    if (at(v.H) <= 0) continue; const r = cohesiveBackfill(v); near(at(r.zc), 0, 'zero at zc'); near(r.base, at(v.H), 'base');
    let sum = 0; const n = 2000; for (let k = 0; k < n; k++) sum += (Math.max(0, at(((k + 0.5) * v.H) / n)) * v.H) / n; near(r.P, sum, 'P', 1e-4);
  }
  for (const bad of [{ H: 1, c: 40, phi: 20, gamma: 18 }, { H: 6, c: 10, phi: 0, gamma: 18 }]) { let threw = false; try { cohesiveBackfill(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
