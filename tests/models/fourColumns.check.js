// Stage 3 checks for js/models/fourColumns.js.
import { fourColumns } from '../../js/models/fourColumns.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 4 m, 1000 kN, 4 m: 1000(0.477465)/16 = 29.8416; factors 1, 2^-2.5 = 0.176777, 3^-2.5 = 0.0641500; sum 1.417703: 42.3065; center 4(1.5^-2.5) = 1.451548: 43.3165
  const h = fourColumns({ a: 4, P: 1000, z: 4 });
  near(h.o, 29.841551829730378, 'o', 1e-05); near(h.A, 42.30647010213324, 'A', 1e-05); near(h.M, 43.31648895742645, 'M', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { a: u(2, 8), P: u(200, 3000), z: u(1, 8) }; let r; try { r = fourColumns(v); } catch { continue; }
    let F = 0; const n = 4000; for (let i = 0; i < n; i++) { const e = ((i + 0.5) * 60 * v.z) / n; F += (r.o / (1 + (e / v.z) ** 2) ** 2.5) * 2 * Math.PI * e * ((60 * v.z) / n); } near(F, v.P, 'stress over a wide plane', 1e-3); if (r.A <= r.o || r.s <= r.d) failures.push('order of the stresses');
  }
  for (const bad of [{ a: 4, P: 1000, z: 0 }]) { let threw = false; try { fourColumns(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
