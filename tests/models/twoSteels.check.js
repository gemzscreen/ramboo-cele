// Stage 3 checks for js/models/twoSteels.js.
import { twoSteels } from '../../js/models/twoSteels.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 300 x 560, 60 mm, 700 kN m: c = 210, a = 178.5; 1274.49 kN; 0.9(1274.49)(0.47075) = 539.970; M2 = 177.811; 415(0.5) = 207.5: 856.92; 3071.06 + 856.92
  const h = twoSteels({ b: 300, d: 560, dp: 60, Mu: 700 });
  near(h.M1, 539.9695507500002, 'M1', 1e-05); near(h.Ap, 856.9234230254349, 'Ap', 1e-05); near(h.A, 3927.98366398929, 'A', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { b: u(250, 450), d: u(400, 650), dp: u(55, 75), Mu: u(300, 1500) }; let r; try { r = twoSteels(v); } catch { continue; }
    near((r.Ap * r.fs * (v.d - v.dp) + 1000 * r.C * (v.d - r.a / 2)) / 1e6, v.Mu / 0.9, 'moment about the tension steel'); near((r.A * 415) / 1000, r.C + (r.Ap * r.fs) / 1000, 'level forces'); near((0.003 * (v.d - r.c)) / r.c, 0.005, 'strain of the tension steel');
  }
  for (const bad of [{ b: 300, d: 560, dp: 580, Mu: 700 }]) { let threw = false; try { twoSteels(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
