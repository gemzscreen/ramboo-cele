// Stage 3 checks for js/models/clayCut.js.
import { clayCut } from '../../js/models/clayCut.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 8 m, 25 kPa, 17.5, 3 m: 140/25 = 5.6; 140 - 100 = 40 against 42, so 42; 0.875(42)(8)(3) = 882
  const h = clayCut({ H: 8, c: 25, g: 17.5, s: 3 });
  near(h.N, 5.6, 'N', 1e-05); near(h.p, 42, 'p', 1e-05); near(h.P, 882, 'P', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { H: u(6, 12), c: u(12, 30), g: u(16, 19), s: u(2, 4) }; let r; try { r = clayCut(v); } catch { continue; }
    // Diagram slice by slice.
    let P = 0; const M = 4000; for (let j = 0; j < M; j++) { const z = ((j + 0.5) * v.H) / M; P += (r.p * Math.min(1, z / (v.H / 4)) * v.H * v.s) / M; } near(P, r.P, 'diagram by slices', 1e-5); if (r.p < 0.3 * v.g * v.H - 1e-9 || r.p < v.g * v.H - 4 * v.c - 1e-9) failures.push('smaller of the two pressures taken');
  }
  for (const bad of [{ H: 8, c: 50, g: 17.5, s: 3 }]) { let threw = false; try { clayCut(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
