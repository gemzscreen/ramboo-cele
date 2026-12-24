// Stage 3 checks for js/models/gableSheets.js.
import { gableSheets } from '../../js/models/gableSheets.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 18 m, 8 m, 0.5 m, 0.8 m, 60 deg: 4.5/0.5 = 9 m; 22.5 so 23; 414 m
  const h = gableSheets({ L: 18, B: 8, e: 0.5, c: 0.8, a: 60 });
  near(h.s, 9, 's', 1e-05); near(h.N, 23, 'N', 1e-05); near(h.T, 414, 'T', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { L: u(10, 50), B: u(5, 16), e: u(0.2, 1), c: u(0.5, 1), a: u(5, 40) }; let r; try { r = gableSheets(v); } catch { continue; }
    if (r.N * v.c < v.L - 1e-6 || (r.N - 1) * v.c >= v.L) failures.push('least number of sheets'); near(r.s ** 2, (v.B / 2 + v.e) ** 2 + ((v.B / 2 + v.e) * Math.tan((v.a * Math.PI) / 180)) ** 2, 'level and rise');
  }
  for (const bad of [{ L: 18, B: 8, e: 0.5, c: 0.8, a: 90 }]) { let threw = false; try { gableSheets(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
