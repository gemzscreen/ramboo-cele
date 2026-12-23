// Stage 3 checks for js/models/pontoonStability.js.
import { pontoonStability } from '../../js/models/pontoonStability.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 6 x 15 m, draft 1.5, KG 2, 6°: BM = 36/18 = 2; GM = 0.75 + 2 - 2 = 0.75; W = 1324.35; RM = 1324.35(0.75)(0.104528463) = 103.8242
  const h = pontoonStability({ b: 6, L: 15, d: 1.5, KG: 2, tilt: 6 });
  near(h.BM, 2, 'BM', 1e-05); near(h.GM, 0.75, 'GM', 1e-05); near(h.RM, 103.8242, 'RM', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { b: u(5, 10), L: u(10, 25), d: u(0.8, 3), KG: u(1, 3), tilt: u(1, 9) }; let r; try { r = pontoonStability(v); } catch { continue; }
    near(((v.L * v.b ** 3) / 12) / (v.b * v.L * v.d), r.BM, 'BM = I / V');
    // Wedges of water: the shift of the buoyancy for a very small heel gives the same righting moment.
    const t = 1e-5; const shift = ((v.b / 2) ** 3 * t * 2 * v.L) / 3 / (v.b * v.L * v.d); near(shift / t, r.BM, 'wedges');
  }
  for (const bad of [{ b: 6, L: 15, d: 1.5, KG: 5, tilt: 6 }]) { let threw = false; try { pontoonStability(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
