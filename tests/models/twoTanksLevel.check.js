// Stage 3 checks for js/models/twoTanksLevel.js.
import { twoTanksLevel } from '../../js/models/twoTanksLevel.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 12 and 6 m2, 4 m, 100 mm, 0.6: 0.6(0.00785398)(8.8588939) = 41.746643; 24/18; 288/(18(0.0208733))/60 = 12.775401
  const h = twoTanksLevel({ A1: 12, A2: 6, H: 4, d: 100, C: 0.6 });
  near(h.Q, 41.746643, 'Q', 1e-5); near(h.drop, 1.33333333, 'drop', 1e-5); near(h.t, 12.775401, 't', 1e-5);
  for (let i = 0; i < runs; i++) {
    const v = { A1: u(4, 30), A2: u(4, 30), H: u(1, 5), d: u(50, 200), C: u(0.6, 0.65) }; let r; try { r = twoTanksLevel(v); } catch { continue; }
    let h = v.H; const N = 4000; const dt = (60 * r.half) / N; let x = 0; for (let j = 0; j < N; j++) { const q = (z) => v.C * r.a * Math.sqrt(19.62 * z); const k = q(h - (q(h) * (1 / v.A1 + 1 / v.A2) * dt) / 2); h -= k * (1 / v.A1 + 1 / v.A2) * dt; x += k * dt; } near(h, v.H / 2, 'half the difference', 1e-4); near(x / v.A1, r.drop / 2, 'half the drop', 1e-4);
  }
  for (const bad of [{ A1: 12, A2: 6, H: 0, d: 100, C: 0.6 }]) { let threw = false; try { twoTanksLevel(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
